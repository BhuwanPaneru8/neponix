import { useEffect } from "react";
import { useLocation } from "react-router";
import { useT } from "./i18n.js";

/** Personal or temporary pages: kept out of search results (mirrors the API's robots.txt, D-068). */
const PRIVATE_PREFIXES = ["/me", "/account", "/progress", "/practice/", "/mocks/", "/search", "/welcome"];

export function isPrivatePath(pathname: string): boolean {
  return PRIVATE_PREFIXES.some((p) => pathname === p.replace(/\/$/, "") || pathname.startsWith(p));
}

function setMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.append(el);
  }
  el.content = content;
}

function setCanonical(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.rel = "canonical";
    document.head.append(el);
  }
  el.href = href;
}

/** The one address a page is known by: path only, except the class choice on Subjects. */
export function canonicalUrl(pathname: string, search: string): string {
  const cls = pathname === "/subjects" ? new URLSearchParams(search).get("class") : null;
  return `${window.location.origin}${pathname}${cls ? `?class=${encodeURIComponent(cls)}` : ""}`;
}

/**
 * The address the server already wrote this page's head for (D-084, D-137), or null. Until the
 * learner moves to another page, the app leaves that head alone: search engines index the page
 * after its JavaScript runs, so the server's fuller title, description, canonical link and
 * structured data must survive the app starting.
 */
let serverPath: string | null =
  typeof document === "undefined"
    ? null
    : (document.head.querySelector<HTMLMetaElement>('meta[name="neponix:rendered"]')?.content ?? null);

/** True while the current page is the one the server rendered; false for good after the first move. */
export function keepsServerHead(pathname: string): boolean {
  if (serverPath === null) return false;
  if (decodeURIComponent(serverPath) === decodeURIComponent(pathname)) return true;
  serverPath = null;
  return false;
}

/** Test hook: pretend the server rendered `path` (or nothing). */
export function setServerRenderedPath(path: string | null) {
  serverPath = path;
}

/**
 * Title, description, canonical link, share tags and indexing for the current page (D-068).
 * Search engines that run JavaScript (Google, Bing) read these; personal pages say "noindex".
 */
export function usePageMeta({
  title,
  description,
  noindex = false,
}: {
  title: string | null | undefined;
  description?: string | null | undefined;
  noindex?: boolean;
}) {
  const { t } = useT();
  const { pathname, search } = useLocation();
  const fullTitle = title ? `${title} · Neponix` : t("siteTitle");
  const text = description?.trim() || t("siteDescription");
  const hidden = noindex || isPrivatePath(pathname);
  useEffect(() => {
    // Private pages (sign-in, profile, search) get only the site's generic head from the server,
    // so the app still names them in the tab.
    if (keepsServerHead(pathname) && !hidden) return;
    document.title = fullTitle;
    const url = canonicalUrl(pathname, search);
    setMeta("name", "description", text);
    setMeta("name", "robots", hidden ? "noindex, follow" : "index, follow");
    setMeta("property", "og:title", fullTitle);
    setMeta("property", "og:description", text);
    setMeta("property", "og:url", url);
    setCanonical(url);
  }, [fullTitle, text, hidden, pathname, search]);
}

/** Shorthand for pages that only need a title; description falls back to the site's. */
export function useDocumentTitle(title: string | null | undefined) {
  usePageMeta({ title });
}

/** Adds one JSON-LD block to the page head while the component is shown (structured data). */
export function useJsonLd(id: string, data: Record<string, unknown> | null) {
  const json = data ? JSON.stringify(data) : null;
  const { pathname } = useLocation();
  useEffect(() => {
    // The server's structured data for this page is already in the head (D-137).
    if (!json || keepsServerHead(pathname)) return;
    const el = document.createElement("script");
    el.type = "application/ld+json";
    el.id = `ld-${id}`;
    // JSON.stringify never emits "</script>" from our own data, but escape "<" to be certain.
    el.textContent = json.replace(/</g, "\\u003c");
    document.head.append(el);
    return () => el.remove();
  }, [id, json, pathname]);
}
