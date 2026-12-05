import { readdirSync } from 'node:fs';
import path from 'node:path';
import {
  projectEntries,
  type ProjectEntry,
  type ProjectId,
} from '@/data/projects';

type Entry = ProjectEntry & { id: ProjectId };

export type Project = Omit<Entry, 'dir' | 'cover'> & {
  /** Public URL of the cover photo. */
  cover: string;
  /** Public URLs of every photo, cover first, then by number. */
  images: string[];
};

/** What a project card needs. Small enough to pass to client components. */
export type ProjectSummary = Omit<Project, 'images'>;

const photoNumber = (file: string) => Number(/(\d+)\.\w+$/.exec(file)?.[1]);

function loadProject({ dir, cover, ...entry }: Entry): Project {
  const files = readdirSync(path.join(process.cwd(), 'public/images', dir))
    .filter((file) => /\.(jpe?g|png|webp|avif)$/i.test(file))
    .sort((a, b) => photoNumber(a) - photoNumber(b));
  const coverFile = cover ?? files[0];

  if (!coverFile || !files.includes(coverFile)) {
    throw new Error(
      `Project "${entry.id}": cover "${coverFile}" not found in public/images/${dir}`,
    );
  }

  const images = [coverFile, ...files.filter((file) => file !== coverFile)].map(
    (file) => `/images/${dir}/${file}`,
  );
  return { ...entry, cover: images[0]!, images };
}

const ids = projectEntries.map((entry) => entry.id);
const duplicates = ids.filter((id, i) => ids.indexOf(id) !== i);
if (duplicates.length > 0) {
  throw new Error(`Duplicate project ids: ${duplicates.join(', ')}`);
}

/** Every project, newest first. Same-year projects keep their listed order. */
export const projects = projectEntries
  .map(loadProject)
  .sort((a, b) => b.year - a.year);

/** For ids from a URL, which may not exist. */
export function findProject(id: string) {
  return projects.find((project) => project.id === id);
}

/** For ids written in code. A misspelt id is a type error. */
export function getProject(id: ProjectId) {
  const project = findProject(id);
  if (!project) throw new Error(`Unknown project id: ${id}`);
  return project;
}

export function toSummary({ images: _images, ...summary }: Project) {
  return summary satisfies ProjectSummary;
}
