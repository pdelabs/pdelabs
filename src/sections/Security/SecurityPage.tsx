"use client";
import { BigTitle, Body, LargeBody, Subtitle, Title } from "@/components/Typography/Typography";
import SectionTitle from "@/components/SectionTitle";
import ScheduleCallButton from "@/components/ScheduleCallButton/ScheduleCallButton";
import Container from "../SectionContainer";
import { useI18n, Rich } from "@/i18n/I18nProvider";
import NightScene from "./NightScene";
import styles from "./SecurityPage.module.css";

export const SecurityHero = () => {
    const { t } = useI18n();
    return (
        <section id="security-hero">
            <NightScene sky="night">
                <Container>
                    <div className={styles.hero}>
                        <BigTitle className={styles.heroTitle}>
                            {t("securityPage.heroTitle")} <span>{t("securityPage.heroEmphasis")}</span>
                        </BigTitle>
                        <LargeBody className={styles.heroSubtitle}>{t("securityPage.heroSubtitle")}</LargeBody>
                        <ScheduleCallButton />
                    </div>
                </Container>
            </NightScene>
        </section>
    );
};

const SecurityBody = () => {
    const { t } = useI18n();
    const items = t("security.items") as { title: string; desc: string; bullets: string[] }[];
    const process = t("securityPage.process") as { title: string; desc: string }[];
    const faq = t("securityPage.faq") as { q: string; a: string }[];
    const get = t("securityPage.get") as { title: string; desc: string }[];
    return (
        <div className={styles.body}>
            <Container>
                <SectionTitle>{t("securityPage.scopeTitle")}</SectionTitle>
                <LargeBody>{t("securityPage.scopeLead")}</LargeBody>
                <div className={styles.scope}>
                    {items.map(({ title, desc, bullets }) => (
                        <article key={title} className={styles.card}>
                            <Subtitle className={styles.cardTitle}>{title}</Subtitle>
                            <Body>{desc}</Body>
                            <ul className={styles.bullets}>
                                {bullets.map((b) => <li key={b}><Body>{b}</Body></li>)}
                            </ul>
                        </article>
                    ))}
                </div>
            </Container>
            <Container>
                <SectionTitle>{t("securityPage.processTitle")}</SectionTitle>
                <ol className={styles.process}>
                    {process.map(({ title, desc }, i) => (
                        <li key={title}>
                            <span className={styles.number} aria-hidden="true">{i + 1}</span>
                            <Subtitle className={styles.cardTitle}>{title}</Subtitle>
                            <Body>{desc}</Body>
                        </li>
                    ))}
                </ol>
            </Container>
            <Container>
                <SectionTitle>{t("securityPage.getTitle")}</SectionTitle>
                <dl className={styles.get}>
                    {get.map(({ title, desc }) => (
                        <div key={title}>
                            <dt><Subtitle className={styles.cardTitle}>{title}</Subtitle></dt>
                            <dd><Body>{desc}</Body></dd>
                        </div>
                    ))}
                </dl>
                <div className={styles.rules}>
                    <Subtitle className={styles.cardTitle}>{t("securityPage.rulesTitle")}</Subtitle>
                    <Body><Rich text={t("securityPage.rules")} /></Body>
                </div>
            </Container>
            <Container>
                <SectionTitle>{t("securityPage.orbitTitle")}</SectionTitle>
                <LargeBody className={styles.orbit}><Rich text={t("securityPage.orbitBody")} /></LargeBody>
                <p className={styles.links}>
                    <a href="https://orbit.me" target="_blank" rel="noopener"><Body>{t("securityPage.orbitLink")}</Body></a>
                    <a href="https://appdefensealliance.dev/casa" target="_blank" rel="noopener"><Body>{t("securityPage.casaLink")}</Body></a>
                </p>
            </Container>
            <Container>
                <SectionTitle>{t("securityPage.faqTitle")}</SectionTitle>
                <dl className={styles.faq}>
                    {faq.map(({ q, a }) => (
                        <div key={q}>
                            <dt><Subtitle className={styles.cardTitle}>{q}</Subtitle></dt>
                            <dd><Body>{a}</Body></dd>
                        </div>
                    ))}
                </dl>
                <div className={styles.cta}>
                    <Title className={styles.ctaText}>{t("securityPage.cta")}</Title>
                    <ScheduleCallButton />
                </div>
            </Container>
        </div>
    );
};

export default SecurityBody;
