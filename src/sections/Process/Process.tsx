"use client";
import { Body, LargeBody, Strong, Subtitle } from "@/components/Typography/Typography";
import SectionTitle from "@/components/SectionTitle";
import Container from "../SectionContainer";
import { useI18n, Rich } from "@/i18n/I18nProvider";
import styles from "./Process.module.css";

const Process = () => {
    const { t } = useI18n();
    const steps = t("process.steps") as { title: string; time: string; desc: string }[];
    return (
        <section id="process" className={styles.section}>
            <Container>
                <SectionTitle>{t("process.title")}</SectionTitle>
                <LargeBody className={styles.lead}>{t("process.lead")}</LargeBody>
                <div className={styles.route}>
                    {/* Same dashed line that leads to the contact form. */}
                    <svg className={styles.path} viewBox="0 0 1000 300" preserveAspectRatio="none" aria-hidden="true">
                        <path d="M 60 70 C 220 -40, 260 230, 420 150 S 560 40, 640 160 S 800 330, 940 230" vectorEffect="non-scaling-stroke" />
                    </svg>
                    <ol className={styles.steps}>
                        {steps.map(({ title, time, desc }, i) => (
                            <li key={i} className={styles.step}>
                                <div className={styles.head}>
                                    <span className={styles.number}><Body><Strong>{i + 1}</Strong></Body></span>
                                    <Subtitle className={styles.title}>{title}</Subtitle>
                                    <Body className={styles.time}>{time}</Body>
                                </div>
                                <Body className={styles.desc}>{desc}</Body>
                            </li>
                        ))}
                    </ol>
                </div>
                <LargeBody><Rich text={t("process.shortcut")} /></LargeBody>
            </Container>
        </section>
    );
};

export default Process;
