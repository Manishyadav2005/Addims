import type { TeamMember } from '../types/team';

const DB_NAME = 'addims_team_db';
const DB_VERSION = 1;
const STORE_NAME = 'team_members';
const LS_FALLBACK_KEY = 'addims_team_members_data';
export const TEAM_UPDATED_EVENT = 'addims_team_updated';

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !window.indexedDB) {
      reject(new Error('IndexedDB not supported'));
      return;
    }

    const request = window.indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        const store = db.createObjectStore(STORE_NAME, { keyPath: 'id' });
        store.createIndex('status', 'status', { unique: false });
        store.createIndex('featured', 'featured', { unique: false });
        store.createIndex('displayOrder', 'displayOrder', { unique: false });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function getFromLocalStorage(): TeamMember[] {
  try {
    const raw = localStorage.getItem(LS_FALLBACK_KEY);
    if (raw !== null) {
      return JSON.parse(raw) as TeamMember[];
    }
  } catch (err) {
    console.error('LocalStorage team read error:', err);
  }
  return [];
}

function saveToLocalStorage(members: TeamMember[]): void {
  try {
    localStorage.setItem(LS_FALLBACK_KEY, JSON.stringify(members));
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent(TEAM_UPDATED_EVENT));
    }
  } catch (err) {
    console.error('LocalStorage team write error:', err);
  }
}

function sortTeamMembers(list: TeamMember[]): TeamMember[] {
  return [...list].sort((a, b) => {
    const orderDiff = (a.displayOrder ?? 999) - (b.displayOrder ?? 999);
    if (orderDiff !== 0) return orderDiff;
    return new Date(a.createdAt || 0).getTime() - new Date(b.createdAt || 0).getTime();
  });
}

/**
 * Fetches ALL team members (for Admin management).
 */
export async function getAllTeamMembers(): Promise<TeamMember[]> {
  try {
    const db = await openDb();
    return new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.getAll();

      req.onsuccess = () => {
        const results: TeamMember[] = req.result || [];
        if (results.length === 0) {
          const lsData = getFromLocalStorage();
          resolve(sortTeamMembers(lsData));
          return;
        }
        resolve(sortTeamMembers(results));
      };
      req.onerror = () => resolve(sortTeamMembers(getFromLocalStorage()));
    });
  } catch {
    return sortTeamMembers(getFromLocalStorage());
  }
}

/**
 * Fetches all PUBLISHED team members (for public /team page).
 */
export async function getPublishedTeamMembers(): Promise<TeamMember[]> {
  const all = await getAllTeamMembers();
  return all.filter((m) => m.status === 'Published');
}

/**
 * Fetches team members for the Homepage "Our Team" section.
 * Prioritizes members marked as featured for homepage.
 */
export async function getHomepageTeamMembers(limit = 5): Promise<TeamMember[]> {
  const published = await getPublishedTeamMembers();
  const featured = published.filter((m) => m.featured);
  const others = published.filter((m) => !m.featured);
  return [...featured, ...others].slice(0, limit);
}

/**
 * Fetches a single team member by ID (for Admin edit).
 */
export async function getTeamMemberById(id: string): Promise<TeamMember | null> {
  const all = await getAllTeamMembers();
  return all.find((m) => m.id === id) || null;
}

/**
 * Creates a new team member.
 */
export async function createTeamMember(
  data: Omit<TeamMember, 'id' | 'createdAt' | 'updatedAt'>
): Promise<TeamMember> {
  const now = new Date().toISOString();
  const newMember: TeamMember = {
    ...data,
    id: `team_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    featured: data.featured !== undefined ? data.featured : true,
    createdAt: now,
    updatedAt: now,
  };

  try {
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const req = store.add(newMember);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch (err) {
    console.warn('IDB team write fallback to LS:', err);
  }

  const existing = getFromLocalStorage();
  saveToLocalStorage(sortTeamMembers([...existing.filter((m) => m.id !== newMember.id), newMember]));

  return newMember;
}

/**
 * Updates an existing team member.
 */
export async function updateTeamMember(id: string, updates: Partial<TeamMember>): Promise<TeamMember> {
  const all = await getAllTeamMembers();
  const index = all.findIndex((m) => m.id === id);
  if (index === -1) {
    throw new Error(`Team member with ID "${id}" not found`);
  }

  const updated: TeamMember = {
    ...all[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  };

  try {
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const req = store.put(updated);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch (err) {
    console.warn('IDB team update fallback to LS:', err);
  }

  all[index] = updated;
  saveToLocalStorage(sortTeamMembers(all));

  return updated;
}

/**
 * Deletes a team member.
 */
export async function deleteTeamMember(id: string): Promise<boolean> {
  try {
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const req = store.delete(id);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch (err) {
    console.warn('IDB team delete fallback to LS:', err);
  }

  const existing = getFromLocalStorage();
  saveToLocalStorage(existing.filter((m) => m.id !== id));

  return true;
}

/**
 * Toggles Published <-> Draft status.
 */
export async function togglePublishTeamMember(id: string): Promise<TeamMember> {
  const current = await getTeamMemberById(id);
  if (!current) throw new Error('Team member not found');
  return updateTeamMember(id, {
    status: current.status === 'Published' ? 'Draft' : 'Published',
  });
}

/**
 * Toggles Homepage visibility (featured).
 */
export async function toggleFeaturedTeamMember(id: string): Promise<TeamMember> {
  const current = await getTeamMemberById(id);
  if (!current) throw new Error('Team member not found');
  return updateTeamMember(id, {
    featured: !current.featured,
  });
}
