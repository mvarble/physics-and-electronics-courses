import { error } from '@sveltejs/kit';
import { cms } from '$cms';

import { href, inlineHtml, toLink, toToc, type Link } from '$lib/server/refs';
import type { Page } from '$lib/cms/types';

// Every page of the course, and each unit's lists of hours and of classroom
// sections, which links to `hours/` and `classroom/` land on.
export const entries = () => [
    ...cms.pages().map((page) => ({ path: page.pathname })),
    ...cms.units().flatMap((unit) => [
        { path: `${unit.pathname}/hours` },
        { path: `${unit.pathname}/classroom` },
    ]),
];

const pagesOf = (pathnames: string[]) =>
    pathnames.map((pathname) => cms.page(pathname)).filter((page): page is Page => !!page);

// An hour's number, or its range of numbers for hours that aren't split yet.
const hourLabel = (page: Page) => {
    const m = /\/hour-(\d+)(?:-to-(\d+))?-/.exec(page.pathname);
    if (!m) return '';
    return m[2] ? `${Number(m[1])}–${Number(m[2])}` : String(Number(m[1]));
};

export const load = ({ params }) => {
    const pathname = params.path.replace(/\/+$/, '');
    const page = cms.page(pathname);

    // A unit's folder of hours or of classroom sections.
    const folder = /^(unit-[^/]+)\/(hours|classroom)$/.exec(pathname);
    if (!page && folder) {
        const unit = cms.unit(folder[1]);
        if (!unit) error(404, `There is no unit at ${folder[1]}.`);
        const which = folder[2] as 'hours' | 'classroom';
        const unitPage = cms.page(unit.pathname)!;
        return {
            folder: true as const,
            title: which == 'hours' ? 'Hours' : 'Classroom sections',
            titleHtml: which == 'hours' ? 'Hours' : 'Classroom sections',
            crumbs: [
                { label: 'Course', url: href('') },
                { label: unitPage.shortTitle, url: href(unit.pathname) },
            ],
            parts: pagesOf(unit[which]).map((p) =>
                toLink(p, { short: true, label: which == 'hours' ? hourLabel(p) : undefined }),
            ),
            empty:
                which == 'classroom'
                    ? 'No classroom sections yet. One is written after each review hour, from what we worked out.'
                    : 'No hours are planned yet.',
        };
    }
    if (!page) error(404, `There is no page at /${pathname}/.`);

    const unit = cms.unit(page.unit);
    const unitPage = unit ? cms.page(unit.pathname) : undefined;

    // The track down the left: a unit's hours, or its classroom sections.
    const trackOf = (kind: 'hours' | 'classroom') =>
        unit
            ? pagesOf(unit[kind]).map((p) => ({
                  key: p.pathname,
                  url: href(p.pathname),
                  titleHtml: inlineHtml(p.shortTitle),
                  label: kind == 'hours' ? hourLabel(p) : undefined,
              }))
            : [];
    const trackKind = page.kind == 'classroom' ? 'classroom' : 'hours';
    const track = page.kind == 'hour' || page.kind == 'classroom' || page.kind == 'unit'
        ? trackOf(trackKind)
        : [];
    const index = track.findIndex((stop) => stop.key == page.pathname);

    // The matching page on the other side: a review hour's classroom section,
    // or the review hour a section follows.
    const partner =
        page.kind == 'hour' ? cms.classroomFor(page) : page.kind == 'classroom' ? cms.hourFor(page) : undefined;

    const crumbs: Array<{ label: string; url?: string; note?: string }> = [];
    if (page.kind != 'home') crumbs.push({ label: 'Course', url: href('') });
    if (unitPage && page.kind != 'unit') crumbs.push({ label: unitPage.shortTitle, url: href(unitPage.pathname) });
    if (page.kind == 'hour' && index >= 0) crumbs.push({ label: 'Hours', url: href(`${unit!.pathname}/hours`), note: `${index + 1} of ${track.length}` });
    if (page.kind == 'classroom') crumbs.push({ label: 'Classroom', url: href(`${unit!.pathname}/classroom`) });

    // What a page lists after its body: the units on the home page, and a
    // unit's hours, classroom sections and other pages on the unit's.
    const lists: Array<{ heading: string; parts: Link[] }> = [];
    if (page.kind == 'home') {
        lists.push({
            heading: 'Units',
            parts: cms.units().map((u) => toLink(cms.page(u.pathname)!, { label: String(u.number) })),
        });
    }
    if (page.kind == 'unit' && unit) {
        lists.push({ heading: 'Hours', parts: pagesOf(unit.hours).map((p) => toLink(p, { short: true, label: hourLabel(p) })) });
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
            ? { title: inlineHtml(unitPage!.shortTitle), url: href(unit!.pathname + (trackKind == 'classroom' ? '/classroom' : '/hours')), items: track, current: page.pathname, label: trackKind == 'classroom' ? 'Classroom' : 'Hours' }
            : undefined,
        previous: index > 0 ? { url: track[index - 1]!.url, titleHtml: track[index - 1]!.titleHtml } : undefined,
        next: index >= 0 && index < track.length - 1 ? { url: track[index + 1]!.url, titleHtml: track[index + 1]!.titleHtml } : undefined,
        partner: partner ? toLink(partner, { short: true }) : undefined,
        partnerKind: page.kind == 'hour' ? 'classroom' : page.kind == 'classroom' ? 'hour' : undefined,
        lists,
        source: `${cms.repoUrl}/blob/main/${page.source}`,
    };
};
