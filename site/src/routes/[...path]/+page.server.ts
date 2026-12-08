import { error } from '@sveltejs/kit';
import { cms } from '$cms';

import { href, inlineHtml, toLink, toToc, type Link } from '$lib/server/refs';
import type { Page } from '$lib/cms/types';

// Every page of the course, and each unit's lists of weeks and of classroom
// sections, which links to `weeks/` and `classroom/` land on.
export const entries = () => [
    ...cms.pages().map((page) => ({ path: page.pathname })),
    ...cms.units().flatMap((unit) => [
        { path: `${unit.pathname}/weeks` },
        { path: `${unit.pathname}/classroom` },
    ]),
];

const pagesOf = (pathnames: string[]) =>
    pathnames.map((pathname) => cms.page(pathname)).filter((page): page is Page => !!page);

const weekLabel = (page: Page) => /week-(\d+)$/.exec(page.pathname)?.[1] ?? '0';

export const load = ({ params }) => {
    const pathname = params.path.replace(/\/+$/, '');
    const page = cms.page(pathname);

    // A unit's folder of weeks or of classroom sections.
    const folder = /^(unit-[^/]+)\/(weeks|classroom)$/.exec(pathname);
    if (!page && folder) {
        const unit = cms.unit(folder[1]);
        if (!unit) error(404, `There is no unit at ${folder[1]}.`);
        const which = folder[2] as 'weeks' | 'classroom';
        const unitPage = cms.page(unit.pathname)!;
        return {
            folder: true as const,
            title: which == 'weeks' ? 'Weeks' : 'Classroom sections',
            titleHtml: which == 'weeks' ? 'Weeks' : 'Classroom sections',
            crumbs: [
                { label: 'Course', url: href('') },
                { label: unitPage.shortTitle, url: href(unit.pathname) },
            ],
            parts: pagesOf(unit[which]).map((p) =>
                toLink(p, { short: true, label: which == 'weeks' ? weekLabel(p) : undefined }),
            ),
            empty:
                which == 'classroom'
                    ? 'No classroom sections yet. One is written after each office hour, from what we worked out.'
                    : 'No weeks are planned yet.',
        };
    }
    if (!page) error(404, `There is no page at /${pathname}/.`);

    const unit = cms.unit(page.unit);
    const unitPage = unit ? cms.page(unit.pathname) : undefined;

    // The track down the left: a unit's weeks, or its classroom sections.
    const trackOf = (kind: 'weeks' | 'classroom') =>
        unit
            ? pagesOf(unit[kind]).map((p) => ({
                  key: p.pathname,
                  url: href(p.pathname),
                  titleHtml: inlineHtml(p.shortTitle),
                  label: kind == 'weeks' ? weekLabel(p) : undefined,
              }))
            : [];
    const trackKind = page.kind == 'classroom' ? 'classroom' : 'weeks';
    const track = page.kind == 'week' || page.kind == 'classroom' || page.kind == 'unit'
        ? trackOf(trackKind)
        : [];
    const index = track.findIndex((stop) => stop.key == page.pathname);

    // The matching page on the other side: a week's classroom section, or the
    // week a section is about.
    const partner =
        page.kind == 'week' ? cms.classroomFor(page) : page.kind == 'classroom' ? cms.weekFor(page) : undefined;

    const crumbs: Array<{ label: string; url?: string; note?: string }> = [];
    if (page.kind != 'home') crumbs.push({ label: 'Course', url: href('') });
    if (unitPage && page.kind != 'unit') crumbs.push({ label: unitPage.shortTitle, url: href(unitPage.pathname) });
    if (page.kind == 'week' && index >= 0) crumbs.push({ label: 'Weeks', url: href(`${unit!.pathname}/weeks`), note: `${index + 1} of ${track.length}` });
    if (page.kind == 'classroom') crumbs.push({ label: 'Classroom', url: href(`${unit!.pathname}/classroom`) });

    // What a page lists after its body: the units on the home page, and a
    // unit's weeks, classroom sections and other pages on the unit's.
    const lists: Array<{ heading: string; parts: Link[] }> = [];
    if (page.kind == 'home') {
        lists.push({
            heading: 'Units',
            parts: cms.units().map((u) => toLink(cms.page(u.pathname)!, { label: String(u.number) })),
        });
    }
    if (page.kind == 'unit' && unit) {
        lists.push({ heading: 'Weeks', parts: pagesOf(unit.weeks).map((p) => toLink(p, { short: true, label: weekLabel(p) })) });
        if (unit.classroom.length)
            lists.push({ heading: 'Classroom sections', parts: pagesOf(unit.classroom).map((p) => toLink(p, { short: true })) });
        if (unit.extras.length)
            lists.push({ heading: 'Also in this unit', parts: pagesOf(unit.extras).map((p) => toLink(p)) });
    }

    return {
        folder: false as const,
        filename: page.file,
        kind: page.kind,
        title: page.title,
        titleHtml: inlineHtml(page.title),
        summary: page.summary,
        crumbs,
        toc: cms.outline(page.file).map(toToc),
        track: track.length
            ? { title: inlineHtml(unitPage!.shortTitle), url: href(unit!.pathname + (trackKind == 'classroom' ? '/classroom' : '/weeks')), items: track, current: page.pathname, label: trackKind == 'classroom' ? 'Classroom' : 'Weeks' }
            : undefined,
        previous: index > 0 ? { url: track[index - 1]!.url, titleHtml: track[index - 1]!.titleHtml } : undefined,
        next: index >= 0 && index < track.length - 1 ? { url: track[index + 1]!.url, titleHtml: track[index + 1]!.titleHtml } : undefined,
        partner: partner ? toLink(partner, { short: true }) : undefined,
        partnerKind: page.kind == 'week' ? 'classroom' : page.kind == 'classroom' ? 'week' : undefined,
        lists,
        source: `${cms.repoUrl}/blob/main/${page.source}`,
    };
};
