import type { Metadata } from "next";
import Header from "@/components/Header/Header";
import Water from "@/components/Water/Water";
import Waves from "@/components/SunsetContainer/Waves/Waves";
import { Toaster } from "@/components/ui/toaster";
import Box from "@/components/Box/Box";
import Contact from "@/sections/Contact/Contact";
import { Locale } from "@/i18n/config";
import { HOME_MESSAGES } from "@/i18n/home";
import { SECURITY_PATHS } from "@/i18n/routes";
import { auditServiceJsonLd } from "@/seo";
import SecurityBody, { SecurityHero } from "./SecurityPage";

const OG_LOCALE: Record<Locale, string> = { en: "en_US", es: "es_UY", pt: "pt_BR" };

export function securityMetadata(locale: Locale): Metadata {
    const { metaTitle: title, metaDescription: description } = HOME_MESSAGES[locale].securityPage;
    const url = SECURITY_PATHS[locale];
    const socialTitle = `${title} | pdelabs`;
    return {
        title,
        description,
        alternates: {
            canonical: url,
            languages: { ...SECURITY_PATHS, "x-default": SECURITY_PATHS.en },
        },
        openGraph: { type: "website", siteName: "pdelabs — Punta del Este Labs", url, title: socialTitle, description, locale: OG_LOCALE[locale] },
        twitter: { title: socialTitle, description },
    };
}

/** The security audit page. Rendered by one route per language. */
const SecurityRoute = ({ locale }: { locale: Locale }) => {
    const { security, securityPage } = HOME_MESSAGES[locale];
    const jsonLd = auditServiceJsonLd({
        path: SECURITY_PATHS[locale],
        locale,
        name: securityPage.metaTitle,
        description: securityPage.metaDescription,
        services: security.items.map(({ title, desc }) => ({ name: title, description: desc })),
    });
    return (
        <main className="flex min-h-screen flex-col" lang={locale === "en" ? undefined : locale}>
            <Toaster />
            <Header onDark />
            <SecurityHero />
            <Water>
                <SecurityBody />
                <Waves />
                <Box pt="5rem">
                    <Contact />
                </Box>
            </Water>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        </main>
    );
};

export default SecurityRoute;
