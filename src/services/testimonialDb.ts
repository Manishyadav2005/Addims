import type { Testimonial } from '../types/testimonial';

const DB_NAME = 'addims_testimonials_db';
const DB_VERSION = 1;
const STORE_NAME = 'testimonials';
const LS_FALLBACK_KEY = 'addims_testimonials_data';
export const TESTIMONIALS_UPDATED_EVENT = 'addims_testimonials_updated';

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
        store.createIndex('displayOrder', 'displayOrder', { unique: false });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function getFromLocalStorage(): Testimonial[] {
  try {
    const raw = localStorage.getItem(LS_FALLBACK_KEY);
    if (raw !== null) {
      return JSON.parse(raw) as Testimonial[];
    }
  } catch (err) {
    console.error('LocalStorage testimonials read error:', err);
  }
  return [];
}

function saveToLocalStorage(items: Testimonial[]): void {
  try {
    localStorage.setItem(LS_FALLBACK_KEY, JSON.stringify(items));
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent(TESTIMONIALS_UPDATED_EVENT));
    }
  } catch (err) {
    console.error('LocalStorage testimonials write error:', err);
  }
}

function sortTestimonials(list: Testimonial[]): Testimonial[] {
  return [...list].sort((a, b) => {
    const orderDiff = (a.displayOrder ?? 999) - (b.displayOrder ?? 999);
    if (orderDiff !== 0) return orderDiff;
    return new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime();
  });
}

export async function getAllTestimonials(): Promise<Testimonial[]> {
  try {
    const db = await openDb();
    return new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.getAll();

      req.onsuccess = () => {
        const results: Testimonial[] = req.result || [];
        if (results.length === 0) {
          resolve(sortTestimonials(getFromLocalStorage()));
          return;
        }
        resolve(sortTestimonials(results));
      };
      req.onerror = () => resolve(sortTestimonials(getFromLocalStorage()));
    });
  } catch {
    return sortTestimonials(getFromLocalStorage());
  }
}

export async function getPublishedTestimonials(): Promise<Testimonial[]> {
  const all = await getAllTestimonials();
  return all.filter((item) => item.status === 'Published');
}

export async function getTestimonialById(id: string): Promise<Testimonial | null> {
  const all = await getAllTestimonials();
  return all.find((item) => item.id === id) || null;
}

export async function createTestimonial(
  data: Omit<Testimonial, 'id' | 'createdAt' | 'updatedAt'>
): Promise<Testimonial> {
  const now = new Date().toISOString();
  const created: Testimonial = {
    ...data,
    id: `rev_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    createdAt: now,
    updatedAt: now,
  };

  try {
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const req = store.add(created);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch (err) {
    console.warn('IDB testimonial write fallback to LS:', err);
  }

  const existing = getFromLocalStorage();
  saveToLocalStorage(sortTestimonials([...existing.filter((t) => t.id !== created.id), created]));

  return created;
}

export async function updateTestimonial(
  id: string,
  updates: Partial<Testimonial>
): Promise<Testimonial> {
  const all = await getAllTestimonials();
  const index = all.findIndex((t) => t.id === id);
  if (index === -1) {
    throw new Error(`Testimonial with ID "${id}" not found`);
  }

  const updated: Testimonial = {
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
    console.warn('IDB testimonial update fallback to LS:', err);
  }

  all[index] = updated;
  saveToLocalStorage(sortTestimonials(all));

  return updated;
}

export async function deleteTestimonial(id: string): Promise<boolean> {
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
    console.warn('IDB testimonial delete fallback to LS:', err);
  }

  const existing = getFromLocalStorage();
  saveToLocalStorage(existing.filter((t) => t.id !== id));

  return true;
}

export async function togglePublishTestimonial(id: string): Promise<Testimonial> {
  const current = await getTestimonialById(id);
  if (!current) throw new Error('Testimonial not found');
  return updateTestimonial(id, {
    status: current.status === 'Published' ? 'Draft' : 'Published',
  });
}
