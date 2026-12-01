import { STORAGE_KEYS } from '@/lib/storage-keys';

export function stripProjectBlobs<T extends object>(projects: T[]): T[] {
  return projects.map((project) => {
    const copy = { ...project } as Record<string, unknown>;
    delete copy.architectureImage;
    delete copy.docs;
    return copy as T;
  });
}

export function saveProjectsCache(projects: object[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.PROJECTS_DATA, JSON.stringify(projects));
  } catch {
    try {
      localStorage.setItem(
        STORAGE_KEYS.PROJECTS_DATA,
        JSON.stringify(stripProjectBlobs(projects)),
      );
    } catch {
      // Cache is best-effort; MongoDB is the source of truth.
    }
  }
}
