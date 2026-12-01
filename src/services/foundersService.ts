export interface FounderProfile {
  id: 'founder-1' | 'founder-2';
  name: string;
  role: string;
  photo: string;
  instagramUrl?: string;
  linkedinUrl?: string;
  portfolioUrl?: string;
}

const FOUNDERS_LS_KEY = 'addims_founders_profiles_v6';
export const FOUNDERS_UPDATED_EVENT = 'addims_founders_updated';

export const DEFAULT_FOUNDERS: FounderProfile[] = [
  {
    id: 'founder-1',
    name: 'ADITYA JAISWAL',
    role: 'Co-Founder & CEO',
    photo: '/assets/founder_portrait.jpg',
    instagramUrl: 'https://www.instagram.com/adijaiswal01/',
    linkedinUrl: '',
    portfolioUrl: '',
  },
  {
    id: 'founder-2',
    name: 'MANISH YADAV',
    role: 'Co-Founder & CTO',
    photo: '/assets/founder_manish_yadav.jpg',
    instagramUrl: '',
    linkedinUrl: 'https://www.linkedin.com/in/manish-yadav-644062267/',
    portfolioUrl: 'https://manish.page/',
  },
];

export function getFoundersSync(): FounderProfile[] {
  if (typeof window === 'undefined') return DEFAULT_FOUNDERS;
  try {
    const raw = localStorage.getItem(FOUNDERS_LS_KEY);
    if (!raw) {
      return DEFAULT_FOUNDERS;
    }
    const parsed = JSON.parse(raw) as FounderProfile[];
    if (Array.isArray(parsed) && parsed.length === 2) {
      return parsed;
    }
    return DEFAULT_FOUNDERS;
  } catch (err) {
    console.warn('Error reading founders from localStorage:', err);
    return DEFAULT_FOUNDERS;
  }
}

export async function saveFounders(founders: FounderProfile[]): Promise<FounderProfile[]> {
  try {
    localStorage.setItem(FOUNDERS_LS_KEY, JSON.stringify(founders));
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent(FOUNDERS_UPDATED_EVENT, { detail: founders }));
    }
  } catch (err) {
    console.error('Failed to save founders:', err);
  }
  return founders;
}

export async function resetFounders(): Promise<FounderProfile[]> {
  return saveFounders(DEFAULT_FOUNDERS);
}
