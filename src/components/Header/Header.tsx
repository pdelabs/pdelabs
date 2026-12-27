"use client"
import Link from "next/link";
import { FC, useEffect, useRef, useState } from "react";
import styles from "./Header.module.css";
import { Body, Strong, Subtitle } from "../Typography/Typography";
import c from "classnames";
import { MenuIcon } from "lucide-react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { useI18n } from "@/i18n/I18nProvider";
import { SECURITY_PATHS } from "@/i18n/routes";
import LanguageSelector from "@/components/LanguageSelector/LanguageSelector";

interface HeaderProps {
    /** White logo and links, for pages that open on a night sky. */
    onDark?: boolean;
}


const Header: FC<HeaderProps> = ({ onDark = false }) => {
    const [headerBg, setHeaderBg] = useState(false);
    const [hidden, setHidden] = useState(false);
    const [isActive, setIsActive] = useState(false);
    const lastScrollPosition = useRef(0);
    const { t, locale } = useI18n();

    useEffect(() => {
        const handleScroll = () => {
            const isScrollingUp = window.scrollY < lastScrollPosition.current;
            // Every page opens on a full-height sunset hero, but each one names it
            // differently — and a page with no hero at all still has to scroll.
            const heroSection = document.querySelector('#home, [id$="-hero"]');
            const heroHeight = heroSection?.getBoundingClientRect().height ?? window.innerHeight;
            // Past the hero there is no sky behind the nav: hide it on the way
            // down, bring it back on white on the way up.
            const isPastHero = window.scrollY > heroHeight * 0.6;
            setHeaderBg(isPastHero && isScrollingUp);
            setHidden(isPastHero && !isScrollingUp);

            lastScrollPosition.current = window.scrollY;
        };

        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    const handleCloseMenu = () => {
        setIsActive(false);
    }

    const navbarItems = (
        <>
            {/* Root-relative so the nav still works from every page. */}
            <HeaderLink onClick={handleCloseMenu} href="/ai" link={t("nav.ai")} />
            <HeaderLink onClick={handleCloseMenu} href={SECURITY_PATHS[locale]} link={t("nav.security")} />
            <HeaderLink onClick={handleCloseMenu} href="/#work" link={t("nav.work")} />
            <HeaderLink onClick={handleCloseMenu} href="/blog" link={t("nav.blog")} />
            <HeaderLink onClick={handleCloseMenu} href="/#contact" link={t("nav.contact")} />
        </>
    );

    return (
        <header className={c(styles.header, headerBg && styles.headerWhite, hidden && styles.headerHidden, onDark && !headerBg && styles.onDark)}>
            <Link href="/" className="flex items-center">
                <img className={styles.logo} src="/assets/logo-full.svg" width={150} alt="Punta del Este Labs" />
            </Link>
            <nav className={c(styles.navbar)}>
                {navbarItems}
                <LanguageSelector className={styles.langSelector} />
            </nav>

            <button type="button" className={styles.burger} aria-label="Menu" onClick={() => setIsActive(true)}>
                <MenuIcon />
            </button>
            <Dialog open={isActive} onOpenChange={setIsActive}>
                <DialogContent className="max-w-screen h-screen" style={{ height: "100%", width: "100%" }}>
                    <DialogHeader>
                        <DialogTitle className="self-center"><Subtitle>Menu</Subtitle></DialogTitle>
                    </DialogHeader>
                    <nav className={styles.navbarMobile}>
                        {navbarItems}
                        <LanguageSelector className={styles.langSelectorMobile} />
                    </nav>
                </DialogContent>
            </Dialog>
        </header>
    )
}
export default Header;


interface HeaderLinkProps {
    href: string;
    link: string;
    onClick?: () => void;
}

const HeaderLink: FC<HeaderLinkProps> = ({
    href,
    link,
    onClick
}) => {
    return (
        <Link
            href={href}
            className={styles.link}
            prefetch={false}
            onClick={onClick}
        >
            <Body>
                <Strong>
                    {link}
                </Strong>
            </Body>
        </Link>
    );
}