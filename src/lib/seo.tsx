import type { Metadata } from 'next';

export const SITE_URL = "https://simonerosso.com";
export const SITE_NAME = "Simone Rosso";
export const DEFAULT_TITLE = "Simone Rosso - SWE";
export const DEFAULT_DESCRIPTION = "Simone Rosso, Computer Engineering student at the University of Padua.";

export const absoluteUrl = (pathname: string) => new URL(pathname, SITE_URL).toString();

interface PageMetadataInput {
    title: string;
    description: string;
    pathname: string;
    type?: "website" | "article";
    keywords?: string[];
    /** Skip the root layout title template (e.g. for the home page). */
    absoluteTitle?: boolean;
}

export function createPageMetadata({
    title,
    description,
    pathname,
    type = "website",
    keywords,
    absoluteTitle = false }: PageMetadataInput): Metadata {
    const url = absoluteUrl(pathname);

    return {
        title: absoluteTitle ? { absolute: title } : title,
        description,
        keywords,
        alternates: { canonical: url },
        openGraph: {
            title,
            description,
            url,
            siteName: SITE_NAME,
            locale: 'en_US',
            type,
        },
        twitter: {
            card: 'summary_large_image',
            title,
            description,
        },
    };
}