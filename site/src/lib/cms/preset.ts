// The course's content model, for @mvarble/mesearch-cms.
//
// The markdown files stay exactly where they are in the repository, and the
// site's URLs mirror their paths: `unit-1-thermodynamics/hours/hour-03-the-first-law.md`
// is the page `/unit-1-thermodynamics/hours/hour-03-the-first-law/`, a folder's
// README.md is the folder's page, and the top README.md is the home page.
//
// - The README and `course-plan.md` at the top are the course's own pages.
// - A unit is a `unit-*/` folder; its README.md is the unit's page.
// - An hour is `unit-*/hours/*.md`, in the order the file names sort, which is
//   the order of their numbers: `hour-03-the-first-law.md` is one reading hour,
//   `hour-01-to-04-charges-and-fields.md` is four that aren't split yet, and
//   `hour-07-review-of-part-1.md` is the review hour that closes a part.
// - A classroom section is `unit-*/classroom/*.md`: the running narrative of
//   the unit, revised after each discussion. A section named like a review
//   hour belongs to that hour, and each page links to the other.
// - Any other `unit-*/*.md`, such as the noise lecture, is a page of the unit.
//
// `work/` (notes, answers, office-hour records) and `site/` are not content.
// A link into `work/` is rewritten to the file on GitHub.
import path from 'node:path';
import {
    docRecord,
    fileLinks,
    firstHeading,
    numberDocument,
    pageLinks,
    equations,
    parseHeadings,
    type Doctype,
    type Preset,
    type Resolver,
    type Store,
} from '@mvarble/mesearch-cms';

import type { CourseSnapshot, Page, PageKind, Unit } from './types.ts';

export interface CoursePresetOptions {
    // The repository's own directory, absolute.
    repoDir: string;
    // Where the repository lives on GitHub, for links into `work/`.
    repoUrl: string;
    // SvelteKit's `paths.base`: empty, or a path starting with a slash.
    base?: string;
    // The runtime module that turns the snapshot into queries, absolute.
    runtime: string;
}

// The cms only reads content from a subdirectory of its root, and this
// course's content is the repository itself. So the root is the folder the
// repository sits in, and the content directory is the repository's own name.
export function cmsRoot(repoDir: string) {
    return path.dirname(path.resolve(repoDir));
}

export function coursePreset(options: CoursePresetOptions): Preset {
    const contentDir = path.basename(path.resolve(options.repoDir));
    const prefix = `${contentDir}/`;
    const rel = (id: string) => (id.startsWith(prefix) ? id.slice(prefix.length) : id);
    const links = fileLinks({
        contentDir,
        base: options.base ?? '',
        folderNames: ['README', 'index'],
        homeNames: ['README'],
    });

    // What kind of page a file is, from its path within the repository.
    function classify(id: string): { kind: PageKind; unit?: string } | undefined {
        const r = rel(id);
        if (r == 'README.md') return { kind: 'home' };
        if (r == 'course-plan.md') return { kind: 'plan' };
        let m = /^(unit-[^/]+)\/README\.md$/.exec(r);
        if (m) return { kind: 'unit', unit: m[1] };
        m = /^(unit-[^/]+)\/hours\/[^/]+\.md$/.exec(r);
        if (m) return { kind: 'hour', unit: m[1] };
        m = /^(unit-[^/]+)\/classroom\/[^/]+\.md$/.exec(r);
        if (m) return { kind: 'classroom', unit: m[1] };
        m = /^(unit-[^/]+)\/[^/]+\.md$/.exec(r);
        if (m) return { kind: 'extra', unit: m[1] };
        return undefined;
    }

    const pathnameOf = (id: string) =>
        rel(id)
            .replace(/(^|\/)README\.md$/, '')
            .replace(/\.md$/, '');

    const page: Doctype = {
        name: 'course-page',
        claims: (file) => classify(file.id) !== undefined,
        initialize(store, file) {
            const { kind, unit } = classify(file.id)!;
            const pathname = pathnameOf(file.id);
            const title = firstHeading(file) ?? path.posix.basename(pathname);
            const headings = parseHeadings(file, { depth: 3 });
            // A page's own `katex_macros` frontmatter layers over the site's macros.
            const fm = file.frontmatter.katex_macros;
            const macros = fm && typeof fm == 'object' ? (fm as Record<string, string>) : {};
            store.addDoc(docRecord(file.id, kind, { headings, macros }));
            store.addPage({ pathname, doc: file.id, formats: { title, full: title } });
            // Numbered display equations, `$$ ... @tag(x) $$`, cited as `[](eq:x)`.
            numberDocument(store, file, { page: pathname, isComponent: () => false });
            const record: Page = {
                pathname,
                file: file.id,
                source: rel(file.id),
                kind,
                unit,
                title,
                shortTitle: title.replace(/^Unit \d+, /, '').replace(/^Classroom: /, ''),
                summary: summaryOf(store, file.id),
            };
            store.collection<Page>('pages').set(pathname, record);
        },
        finalize(store) {
            const pages = [...store.collection<Page>('pages').values()].sort((a, b) =>
                a.pathname.localeCompare(b.pathname),
            );
            const units = store.collection<Unit>('units');
            for (const unitPage of pages.filter((p) => p.kind == 'unit')) {
                const slug = unitPage.unit!;
                const of = (kind: PageKind) =>
                    pages.filter((p) => p.unit == slug && p.kind == kind).map((p) => p.pathname);
                units.set(slug, {
                    slug,
                    pathname: unitPage.pathname,
                    title: unitPage.title,
                    number: Number(/^unit-(\d+)/.exec(slug)?.[1] ?? 0),
                    hours: of('hour'),
                    classroom: of('classroom'),
                    extras: of('extra'),
                });
                // Folder links such as `hours/` and `classroom/` land on the
                // unit's lists. The page is backed by the folder, not a file.
                for (const folder of ['hours', 'classroom']) {
                    const folderPath = `${unitPage.pathname}/${folder}`;
                    if (!store.pages.has(folderPath)) {
                        store.addPage({
                            pathname: folderPath,
                            doc: `${prefix}${folderPath}/`,
                            formats: { title: folder, full: folder },
                        });
                    }
                }
            }
        },
    };

    // A link into `work/`, or to any other file of the repository that is not
    // on the site, goes to that file on GitHub.
    const repoFiles: Resolver<string> = {
        name: 'repository',
        matchLink(url, _store, doc) {
            if (/^[a-z][a-z0-9+.-]*:/i.test(url) || url.startsWith('#') || url.startsWith('/'))
                return undefined;
            const target = path.posix.normalize(
                path.posix.join(path.posix.dirname(rel(doc.id)), url.replace(/[?#].*$/, '')),
            );
            if (target.startsWith('..')) return undefined;
            const onSite = /\.md$/.test(target) && classify(prefix + target) !== undefined;
            const isWork = target == 'work' || target.startsWith('work/');
            const isFolderPage = /^unit-[^/]+\/(hours|classroom)\/?$/.test(target);
            const isUnit = /^unit-[^/]+\/?$/.test(target) || target == '.';
            return isWork || (!onSite && !isFolderPage && !isUnit && !/\.md$/.test(target))
                ? url
                : undefined;
        },
        resolve(_store, doc, written) {
            const target = path.posix.normalize(
                path.posix.join(path.posix.dirname(rel(doc.id)), written),
            );
            const kind = written.endsWith('/') ? 'tree' : 'blob';
            return `${options.repoUrl}/${kind}/main/${target.replace(/\/$/, '')}`;
        },
        rewriteLink(node, url) {
            node.url = url;
        },
    };

    return {
        name: 'course',
        contentDir,
        include: (id) => {
            const r = rel(id);
            return (
                id.startsWith(prefix) &&
                r.endsWith('.md') &&
                !r.startsWith('work/') &&
                !r.startsWith('site/')
            );
        },
        doctypes: [page],
        resolvers: [
            repoFiles,
            equations({ url: (pathname, slug) => links.url(pathname, `#eq:${slug}`) }),
            pageLinks(links),
        ],
        headingDepth: 3,
        runtime: options.runtime,
        snapshot: (store): CourseSnapshot => ({
            repoUrl: options.repoUrl,
            pages: Object.fromEntries(store.collection<Page>('pages')),
            units: [...store.collection<Unit>('units').values()].sort((a, b) => a.number - b.number),
            headings: Object.fromEntries([...store.docs].map(([id, doc]) => [id, doc.headings])),
        }),
    };
}

// What a listing shows for a page: the first paragraph under its first
// "The reading" or "The question" heading, which for a reading hour is what to
// read and for any other hour is its part's question; otherwise its first
// paragraph. Plain text, with math
// left as `$...$`, cut at a sentence boundary when it runs long.
function summaryOf(store: Store, id: string): string {
    type Node = { type: string; value?: string; children?: Node[] };
    const children = store.file(id).mdast.children as unknown as Node[];
    const textOf = (n: Node): string =>
        n.type == 'text' || n.type == 'inlineCode'
            ? (n.value ?? '')
            : n.type == 'inlineMath'
              ? `$${n.value}$`
              : (n.children ?? []).map(textOf).join('');
    const lead = ['The reading', 'The question']
        .map((title) => children.findIndex((n) => n.type == 'heading' && textOf(n).trim() == title))
        .find((index) => index >= 0);
    const question = lead ?? -1;
    const after = question >= 0 ? children.slice(question + 1) : children;
    const node = after.find((child) => child.type == 'paragraph');
    if (!node) return '';
    const text = textOf(node).replace(/\s+/g, ' ').trim();
    if (text.length <= 280) return text;
    const sentences = text.match(/[^.?!]+[.?!]+(\s|$)/g) ?? [text];
    let out = '';
    for (const sentence of sentences) {
        if (out && (out + sentence).length > 280) break;
        out += sentence;
    }
    return out.trim();
}
