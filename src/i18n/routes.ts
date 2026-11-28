// Shared by the Astro pages and the Worker (no Astro imports here).
// Spanish is the default language at the site root; English lives under /en/.

export const langs = ['es', 'en'] as const;
export type Lang = (typeof langs)[number];
export const defaultLang: Lang = 'es';

export const routes = {
  home: { es: '/', en: '/en/' },
  beats: { es: '/beats/', en: '/en/beats/' },
  beat: { es: '/beats/{slug}/', en: '/en/beats/{slug}/' },
  services: { es: '/servicios/', en: '/en/services/' },
  community: { es: '/comunidad/', en: '/en/community/' },
  confirm: { es: '/confirmar/', en: '/en/confirm/' },
  download: { es: '/descarga/', en: '/en/download/' },
  freeLicense: { es: '/licencia-gratis/', en: '/en/free-license/' },
  privacy: { es: '/aviso-de-privacidad/', en: '/en/privacy/' },
  unsubscribed: { es: '/baja/', en: '/en/unsubscribed/' },
} as const;

export type RouteKey = keyof typeof routes;

export function isLang(value: unknown): value is Lang {
  return value === 'es' || value === 'en';
}

/** Path of a page in a language, e.g. path('en', 'beat', 'my-beat') → /en/beats/my-beat/ */
export function path(lang: Lang, key: RouteKey, slug?: string): string {
  const p: string = routes[key][lang];
  return slug ? p.replace('{slug}', encodeURIComponent(slug)) : p;
}
