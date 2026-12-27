"use client";
import { FC } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import c from "classnames";
import { LOCALES, LOCALE_LABELS } from "@/i18n/config";
import { useI18n } from "@/i18n/I18nProvider";
import { SECURITY_PATHS, isSecurityPath } from "@/i18n/routes";
import styles from "./LanguageSelector.module.css";

interface LanguageSelectorProps {
    className?: string;
}

const LanguageSelector: FC<LanguageSelectorProps> = ({ className }) => {
    const { locale, setLocale } = useI18n();
    // On pages with a URL per language, the selector is real links.
    const hasOwnUrls = isSecurityPath(usePathname());
    return (
        <div className={c(styles.group, className)} role="group" aria-label="Language">
            {LOCALES.map((l) => hasOwnUrls ? (
                <Link
                    key={l}
                    href={SECURITY_PATHS[l]}
                    hrefLang={l}
                    onClick={() => setLocale(l)}
                    className={c(styles.option, l === locale ? styles.active : null)}
                    aria-current={l === locale ? "true" : undefined}
                    aria-label={LOCALE_LABELS[l].native}
                >
                    {LOCALE_LABELS[l].label}
                </Link>
            ) : (
                <button
                    key={l}
                    type="button"
                    onClick={() => setLocale(l)}
                    className={c(styles.option, l === locale ? styles.active : null)}
                    aria-pressed={l === locale}
                    aria-label={LOCALE_LABELS[l].native}
                >
                    {LOCALE_LABELS[l].label}
                </button>
            ))}
        </div>
    );
};

export default LanguageSelector;
