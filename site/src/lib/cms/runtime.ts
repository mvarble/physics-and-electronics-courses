// The queries the routes call, over the snapshot the preset takes. This module
// is bundled into the server build, so it imports only from the cms runtime.
import { buildOutline } from '@mvarble/mesearch-cms/runtime';

import type { CourseSnapshot, Page, Unit } from './types.ts';

export function bind(snapshot: CourseSnapshot) {
    const pages = snapshot.pages;
    const byFile = new Map(Object.values(pages).map((page) => [page.file, page]));
    const units = new Map(snapshot.units.map((unit) => [unit.slug, unit]));
    const basename = (pathname: string) => pathname.split('/').at(-1)!;

    return {
        repoUrl: snapshot.repoUrl,
        page: (pathname: string): Page | undefined => pages[pathname],
        pages: (): Page[] => Object.values(pages),
        units: (): Unit[] => snapshot.units,
        unit: (slug: string | undefined): Unit | undefined => (slug ? units.get(slug) : undefined),
        byFile: (file: string) => byFile.get(file),
        // The headings below the page's title, nested.
        outline: (file: string) =>
            buildOutline((snapshot.headings[file] ?? []).filter((heading) => heading.depth > 1)),
        headings: (file: string) =>
            (snapshot.headings[file] ?? []).filter((heading) => heading.depth > 1),
        // The classroom section written after a review hour, and the review
        // hour a section follows: the two share a file name.
        classroomFor: (hour: Page): Page | undefined =>
            pages[`${hour.unit}/classroom/${basename(hour.pathname)}`],
        hourFor: (section: Page): Page | undefined =>
            pages[`${section.unit}/hours/${basename(section.pathname)}`],
    };
}

export type CourseCms = ReturnType<typeof bind>;
