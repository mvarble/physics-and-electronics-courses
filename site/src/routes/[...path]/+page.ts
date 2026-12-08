import { error } from '@sveltejs/kit';
import loaders from '$cms/loaders';

export const load = async ({ data }) => {
    if (data.folder) return { ...data, Content: undefined };
    const loader = loaders[data.filename];
    if (!loader) error(404, `${data.filename} is not a page of the course.`);
    return { ...data, Content: (await loader()).default };
};
