import type { Heading } from '@mvarble/mesearch-cms/runtime';

export type PageKind = 'home' | 'plan' | 'unit' | 'hour' | 'classroom' | 'extra';

// One markdown file of the course, as a page of the site.
export interface Page {
    // The page's path on the site, without slashes at either end; '' is home.
    pathname: string;
    // The cms's id for the file, and the file's path within the repository.
    file: string;
    source: string;
    kind: PageKind;
    // The unit folder it belongs to, such as `unit-1-thermodynamics`.
    unit?: string;
    // The file's first heading, and the same without "Unit N, " in front.
    title: string;
    shortTitle: string;
    // The first paragraph, as plain text with its math left as `$...$`.
    summary: string;
}

export interface Unit {
    slug: string;
    pathname: string;
    title: string;
    number: number;
    // Pathnames, in the order their file names sort.
    hours: string[];
    classroom: string[];
    extras: string[];
}

export interface CourseSnapshot {
    repoUrl: string;
    pages: Record<string, Page>;
    units: Unit[];
    headings: Record<string, Heading[]>;
}
