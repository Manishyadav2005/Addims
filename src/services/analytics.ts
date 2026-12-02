const CONSENT_STORAGE_KEY = 'addims_analytics_consent';

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export type ConsentStatus = 'granted' | 'denied' | null;

let initialized = false;

export function getMeasurementId(): string | null {
  const raw = import.meta.env.VITE_GA_MEASUREMENT_ID;
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!/^G-[A-Z0-9]+$/i.test(trimmed)) return null;
  return trimmed;
}

export function getStoredConsent(): ConsentStatus {
  if (typeof window === 'undefined') return null;
  try {
    const val = localStorage.getItem(CONSENT_STORAGE_KEY);
    if (val === 'granted' || val === 'denied') return val;
    return null;
  } catch {
    return null;
  }
}

export function initAnalytics(): void {
  if (typeof window === 'undefined' || initialized) return;
  const measurementId = getMeasurementId();
  if (!measurementId) return;

  // Prevent duplicate script injection if already present in DOM
  if (document.querySelector(`script[src*="googletagmanager.com/gtag/js?id=${measurementId}"]`)) {
    initialized = true;
    return;
  }

  const storedConsent = getStoredConsent();
  const analyticsStorage = storedConsent === 'granted' ? 'granted' : 'denied';

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer.push(args);
  };

  window.gtag('consent', 'default', {
    analytics_storage: analyticsStorage,
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    wait_for_update: 500,
  });

  window.gtag('js', new Date());
  window.gtag('config', measurementId, {
    send_page_view: false,
    anonymize_ip: true,
  });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
  document.head.appendChild(script);

  initialized = true;
}

export function setAnalyticsConsent(granted: boolean): void {
  if (typeof window === 'undefined') return;
  const status: 'granted' | 'denied' = granted ? 'granted' : 'denied';
  try {
    localStorage.setItem(CONSENT_STORAGE_KEY, status);
  } catch {
    // Ignore storage errors
  }

  initAnalytics();

  if (typeof window.gtag === 'function') {
    window.gtag('consent', 'update', {
      analytics_storage: status,
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    });
  }
}

export function trackPageView(path: string, title?: string): void {
  const measurementId = getMeasurementId();
  if (!measurementId || typeof window === 'undefined' || typeof window.gtag !== 'function') {
    return;
  }
  window.gtag('event', 'page_view', {
    page_path: path,
    page_title: title || document.title,
    page_location: window.location.href,
  });
}

export function trackEvent(eventName: string, params?: Record<string, string | number | boolean>): void {
  const measurementId = getMeasurementId();
  if (!measurementId || typeof window === 'undefined' || typeof window.gtag !== 'function') {
    return;
  }
  window.gtag('event', eventName, params || {});
}

export function trackContactSubmission(solutionType: string): void {
  trackEvent('generate_lead', {
    event_category: 'engagement',
    event_label: solutionType,
    lead_source: 'contact_form',
  });
}

export function trackProjectInquiry(service: string): void {
  trackEvent('generate_lead', {
    event_category: 'engagement',
    event_label: service,
    lead_source: 'launch_project_modal',
  });
}

export function trackWhatsAppClick(source: string): void {
  trackEvent('whatsapp_click', {
    event_category: 'contact',
    event_label: source,
  });
}

export function trackPhoneClick(phone: string, source: string): void {
  trackEvent('phone_click', {
    event_category: 'contact',
    event_label: `${source}:${phone}`,
  });
}
