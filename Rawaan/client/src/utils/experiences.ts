import { Experience } from '../types';

const experienceCache = new Map<string, Experience>();
let allExperiencesPromise: Promise<Map<string, Experience>> | null = null;

/**
 * Prefetches or gets all experiences and caches them in memory.
 */
export async function getAllExperiences(): Promise<Map<string, Experience>> {
  if (experienceCache.size > 0) {
    return experienceCache;
  }

  if (allExperiencesPromise) {
    return allExperiencesPromise;
  }

  allExperiencesPromise = fetch('/api/experiences')
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    })
    .then((data) => {
      const list: Experience[] = data.data || data.experiences || [];
      list.forEach((exp) => {
        if (exp && exp.id) {
          experienceCache.set(exp.id, exp);
        }
      });
      return experienceCache;
    })
    .catch((err) => {
      console.warn('Failed to prefetch experiences list:', err);
      return experienceCache;
    })
    .finally(() => {
      allExperiencesPromise = null;
    });

  return allExperiencesPromise;
}

/**
 * Gets a single experience by ID, using the memory cache or fetching as needed.
 */
export async function getExperienceById(id: string): Promise<Experience | null> {
  if (!id) return null;

  if (experienceCache.has(id)) {
    return experienceCache.get(id) || null;
  }

  // First try fetching the full catalog if cache is empty
  if (experienceCache.size === 0) {
    await getAllExperiences();
    if (experienceCache.has(id)) {
      return experienceCache.get(id) || null;
    }
  }

  // Direct fallback fetch
  try {
    const res = await fetch(`/api/experiences/${id}`);
    if (!res.ok) return null;
    const exp: Experience = await res.json();
    if (exp && exp.id) {
      experienceCache.set(exp.id, exp);
      return exp;
    }
  } catch (err) {
    console.warn(`Failed to fetch experience ${id}:`, err);
  }

  return null;
}

/**
 * Synchronous lookup from memory cache if already prefetched.
 */
export function getExperienceByIdSync(id: string): Experience | null {
  if (!id) return null;
  return experienceCache.get(id) || null;
}
