import { LOCALES, Locale, isLocale } from "./config";

/**
 * The audit page has one URL per language, because Google can only index one
 * language per URL. Every other page keeps a single URL and switches language in
 * the browser, so only its English version is indexed.
 */
export const SECURITY_PATHS: Record<Locale, string> = {
    en: "/security",
    es: "/es/auditoria-de-seguridad",
    pt: "/pt/auditoria-de-seguranca",
};

/** The language a URL is pinned to (/es/…, /pt/…), if any. */
export function localeFromPath(pathname: string | null): Locale | undefined {
    const first = pathname?.split("/")[1];
    return isLocale(first) ? first : undefined;
}

export function isSecurityPath(pathname: string | null): boolean {
    return LOCALES.some((l) => SECURITY_PATHS[l] === pathname);
}
