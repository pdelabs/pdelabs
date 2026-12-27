"use client";
import { Body, LargeBody, SmallBody, Subtitle, Title } from "@/components/Typography/Typography";
import Container from "../SectionContainer";
import SectionTitle from "@/components/SectionTitle";
import ScheduleCallButton from "@/components/ScheduleCallButton/ScheduleCallButton";
import c from "classnames";
import styles from "./AI.module.css";
import { Bot, Braces, Check, LucideProps, Radar, ScanSearch, ShieldCheck, Wrench, X } from "lucide-react";
import { useI18n, Rich } from "@/i18n/I18nProvider";

/**
 * Body of the /ai page — everything below the sunset hero. Copy comes from the
 * i18n dictionary (ai.*); structure (icons, ordering, step numbers) is here.
 */

const CAPABILITY_META: { key: string; Icon: React.FC<LucideProps> }[] = [
    { key: "rag", Icon: ScanSearch },
    { key: "customTools", Icon: Wrench },
    { key: "autonomousAgents", Icon: Bot },
    { key: "evals", Icon: Radar },
    { key: "guardrails", Icon: ShieldCheck },
    { key: "infrastructure", Icon: Braces },
];


const AI = () => {
    const { t } = useI18n();
    const vsRows = t("ai.vsDesktop.rows") as { them: string; us: string }[];
    return (
        <>
            <div className={styles.intro}>
                <Container>
                    <LargeBody><Rich text={t("ai.intro")} /></LargeBody>
                </Container>
            </div>

            <section id="what-we-build" className={c(styles.block, styles.anchored)}>
                <Container>
                    <SectionTitle>{t("ai.whatWeBuild.title")}</SectionTitle>
                    <LargeBody>{t("ai.whatWeBuild.lead")}</LargeBody>
                </Container>
                <div className={styles.cards}>
                    {CAPABILITY_META.map(({ key, Icon }) => (
                        <article key={key} className={c("rounded-lg bg-white", styles.card)}>
                            <Icon size={32} />
                            <Subtitle className={styles.cardTitle}>{t(`ai.capabilities.${key}.title`)}</Subtitle>
                            <SmallBody className={styles.pill}>{t(`ai.capabilities.${key}.tagline`)}</SmallBody>
                            <Body className={styles.cardDescription}><Rich text={t(`ai.capabilities.${key}.description`)} /></Body>
                            <ul className={styles.bullets}>
                                {(t(`ai.capabilities.${key}.bullets`) as string[]).map((bullet) => (
                                    <li key={bullet}><SmallBody>{bullet}</SmallBody></li>
                                ))}
                            </ul>
                        </article>
                    ))}
                </div>
            </section>

            <section className={styles.block}>
                <Container>
                    <SectionTitle>{t("ai.vsDesktop.title")}</SectionTitle>
                    <LargeBody><Rich text={t("ai.vsDesktop.lead")} /></LargeBody>
                </Container>
                <Container>
                    <div className={styles.vsGrid}>
                        <div className={c(styles.vsCard, styles.vsCardThem)}>
                            <SmallBody className={styles.vsCardHeadThem}>{t("ai.vsDesktop.themLabel")}</SmallBody>
                            {vsRows.map((row, i) => (
                                <div key={i} className={styles.vsCardItem}>
                                    <X size={18} className={styles.vsX} />
                                    <SmallBody>{row.them}</SmallBody>
                                </div>
                            ))}
                        </div>
                        <div className={c(styles.vsCard, styles.vsCardUs)}>
                            <SmallBody className={styles.vsCardHeadUs}>{t("ai.vsDesktop.usLabel")}</SmallBody>
                            {vsRows.map((row, i) => (
                                <div key={i} className={styles.vsCardItem}>
                                    <Check size={18} className={styles.vsCheck} />
                                    <SmallBody>{row.us}</SmallBody>
                                </div>
                            ))}
                        </div>
                    </div>
                </Container>
            </section>

            <section className={styles.block}>
                <div className={styles.cta}>
                    <Title className={styles.ctaText}>{t("ai.cta.title")}</Title>
                    <ScheduleCallButton>{t("ai.cta.button")}</ScheduleCallButton>
                </div>
            </section>
        </>
    );
};

export default AI;
