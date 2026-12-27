"use client";
import SunsetContainer from "@/components/SunsetContainer/SunsetLinearGradient";
import Link from "next/link";
import { BigTitle, Body, LargeBody, Strong } from "@/components/Typography/Typography";
import styles from "./Home.module.css";
import ScheduleCallButton from "@/components/ScheduleCallButton/ScheduleCallButton";
import { useI18n } from "@/i18n/I18nProvider";
import { SECURITY_PATHS } from "@/i18n/routes";

const Home = () => {
    const { t, locale } = useI18n();
    const entries = [["ai", "/ai"], ["security", SECURITY_PATHS[locale]]];
    return (
        <section id="home">
            <SunsetContainer>
                <div className={styles.hero}>
                    <BigTitle className={styles.bigtitle}>{t("home.titleLead")} <br />{t("home.titleEmphasis")}</BigTitle>
                    <LargeBody className={styles.subtitle}>{t("home.subtitle")}</LargeBody>
                    <div className={styles.entries}>
                        {entries.map(([key, href]) => (
                            <Link key={key} href={href} className={styles.entry} prefetch={false}>
                                <LargeBody><Strong>{t(`home.entries.${key}.title`)}</Strong></LargeBody>
                                <Body>{t(`home.entries.${key}.desc`)}</Body>
                            </Link>
                        ))}
                    </div>
                    <ScheduleCallButton />
                </div>
            </SunsetContainer>
        </section>
    )
}

export default Home;
