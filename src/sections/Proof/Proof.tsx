"use client";
import Image from "next/image";
import Link from "next/link";
import { Body, LargeBody, Strong, Subtitle } from "@/components/Typography/Typography";
import SectionTitle from "@/components/SectionTitle";
import Container from "../SectionContainer";
import { useI18n } from "@/i18n/I18nProvider";
import styles from "./Proof.module.css";

const PROJECTS = [
    { key: "demoda", name: "demoda", href: "/work/demoda", image: "/assets/demoda/app_preview.png", color: "#69539B" },
    { key: "vamos", name: "Vamos Juntos", href: "/work/vamos-juntos", image: "/assets/vamosjuntos/app_preview_3.png", color: "#2F6FD6" },
];

const Proof = () => {
    const { t } = useI18n();
    return (
        <section id="work" className={styles.section}>
            <Container>
                <SectionTitle>{t("proof.title")}</SectionTitle>
                <LargeBody className={styles.lead}>{t("proof.lead")}</LargeBody>
                <div className={styles.projects}>
                    {PROJECTS.map(({ key, name, href, image, color }) => (
                        <article key={key} className={styles.project} style={{ backgroundColor: color }}>
                            <div className={styles.text}>
                                <Subtitle className={styles.name}>{name}</Subtitle>
                                <Body>{t(`proof.${key}.line`)}</Body>
                                <blockquote className={styles.quote}>
                                    <Body>“{t(`proof.${key}.quote`)}”</Body>
                                    <footer><Body><Strong>{t(`proof.${key}.author`)}</Strong></Body></footer>
                                </blockquote>
                                <Link href={href} className={styles.link} prefetch={false} aria-label={`${t("proof.read")}: ${name}`}>
                                    <Body><Strong>{t("proof.read")}</Strong></Body>
                                </Link>
                            </div>
                            <div className={styles.phone}>
                                <Image src={image} alt="" width={375} height={765} sizes="220px" />
                            </div>
                        </article>
                    ))}
                </div>
            </Container>
        </section>
    );
};

export default Proof;
