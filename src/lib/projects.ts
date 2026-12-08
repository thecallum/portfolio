import { getCollection } from 'astro:content';

/** All projects, newest first. */
export async function getProjects() {
  return (await getCollection('projects')).sort((a, b) => b.data.year - a.data.year);
}

export const pad = (i: number) => String(i + 1).padStart(2, '0');
