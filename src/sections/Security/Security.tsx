"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import c from "classnames";
import { Body, LargeBody, Strong, Subtitle } from "@/components/Typography/Typography";
import SectionTitle from "@/components/SectionTitle";
import Container from "../SectionContainer";
import { useI18n } from "@/i18n/I18nProvider";
import { SECURITY_PATHS } from "@/i18n/routes";
import NightScene from "./NightScene";
import styles from "./Security.module.css";

const TURN_MS = 3800;

/** The lighthouse turns to light one service at a time; hovering one calls the beam to it. */
const Security = () => {
    const { t, locale } = useI18n();
    const items = t("security.items") as { title: string; desc: string }[];
    const [lit, setLit] = useState(0);
    const [held, setHeld] = useState(false);
    const [angle, setAngle] = useState(0);
    const lampRef = useRef<HTMLDivElement>(null);
    const itemRefs = useRef<(HTMLLIElement | null)[]>([]);

    const aim = useCallback(() => {
        const lamp = lampRef.current?.getBoundingClientRect();
        const item = itemRefs.current[lit]?.getBoundingClientRect();
        if (!lamp || !item) return;
        const dx = item.left + item.width / 2 - lamp.left;
        const dy = item.top + item.height / 2 - lamp.top;
        setAngle((Math.atan2(-dy, -dx) * 180) / Math.PI);
    }, [lit]);

    useEffect(() => {
        aim();
        window.addEventListener("resize", aim);
        return () => window.removeEventListener("resize", aim);
    }, [aim, items]);

    useEffect(() => {
        if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const timer = setInterval(() => setLit((i) => (i + 1) % items.length), TURN_MS);
        return () => clearInterval(timer);
    }, [held, items.length]);

    return (
        <section id="security">
            <NightScene beamAngle={angle} lampRef={lampRef}>
                <Container>
                    <div className={styles.column}>
                        <SectionTitle>{t("security.title")}</SectionTitle>
                        <LargeBody className={styles.lead}>{t("security.lead")}</LargeBody>
                        <ul className={styles.list} onMouseLeave={() => setHeld(false)}>
                            {items.map(({ title, desc }, i) => (
                                <li
                                    key={i}
                                    ref={(el) => { itemRefs.current[i] = el; }}
                                    className={c(styles.item, i === lit && styles.lit)}
                                    onMouseEnter={() => { setLit(i); setHeld(true); }}
                                >
                                    <Subtitle className={styles.itemTitle}>{title}</Subtitle>
                                    <Body>{desc}</Body>
                                </li>
                            ))}
                        </ul>
                        <Link href={SECURITY_PATHS[locale]} className={styles.more} prefetch={false}>
                            <Body><Strong>{t("security.more")}</Strong></Body>
                        </Link>
                    </div>
                </Container>
            </NightScene>
        </section>
    );
};

export default Security;
