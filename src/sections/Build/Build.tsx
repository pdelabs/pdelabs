"use client";
import Link from "next/link";
import { Body, LargeBody, Strong, Subtitle } from "@/components/Typography/Typography";
import SectionTitle from "@/components/SectionTitle";
import Container from "../SectionContainer";
import { useI18n, Rich } from "@/i18n/I18nProvider";
import styles from "./Build.module.css";

const CARDS = ["agents", "knowledge", "product"];

const Build = () => {
    const { t } = useI18n();
    return (
        <section id="ai" className={styles.section}>
            <Container>
                <SectionTitle>{t("build.title")}</SectionTitle>
                <LargeBody className={styles.lead}><Rich text={t("build.lead")} /></LargeBody>
                <div className={styles.cards}>
                    {CARDS.map((key) => (
                        <article key={key} className={styles.card}>
                            <Subtitle className={styles.cardTitle}>{t(`build.cards.${key}.title`)}</Subtitle>
                            <Body><Rich text={t(`build.cards.${key}.desc`)} /></Body>
                        </article>
                    ))}
                </div>
                <Link href="/ai" className={styles.more} prefetch={false}>
                    <Body><Strong>{t("build.more")}</Strong></Body>
                </Link>
            </Container>
        </section>
    );
};

export default Build;
