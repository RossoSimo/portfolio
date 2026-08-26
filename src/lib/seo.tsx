import type { Metadata } from 'next';

export const SITE_URL = "https://my-site.com";
export const SITE_NAME = "My Site";
export const DEFAULT_TITLE = "My Site - Welcome";
export const DEFAULT_DESCRIPTION = "Welcome to my personal website.";

export const absoluteUrl = (pathname: string) => new URL(pathname, SITE_URL).toString();

interface PageMetadataInput {
    title: string;
    description: string;
    pathname: string;
    type?: "website" | "article";
    keywords?: string[];
}

export function createPageMetadata({
    title,
    description,
    pathname,
    type = "website",
    keywords }: PageMetadataInput): Metadata {
    const url = absoluteUrl(pathname);

    return {
        title,
        description,
        keywords,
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