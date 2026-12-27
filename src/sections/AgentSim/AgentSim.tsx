"use client";
import { useState } from "react";
import c from "classnames";
import { Check, ShieldCheck, X } from "lucide-react";
import { Body, LargeBody, SmallBody, Strong } from "@/components/Typography/Typography";
import SectionTitle from "@/components/SectionTitle";
import Container from "../SectionContainer";
import { useI18n } from "@/i18n/I18nProvider";
import type { SimScenario, SimStep } from "@/i18n/home";
import styles from "./AgentSim.module.css";

const STEP_ICON: Record<SimStep[0], typeof Check> = { ok: Check, bad: X, block: ShieldCheck };

/** Scripted demo: pick an attack, flip the defences, watch the agent's trace change. */
const AgentSim = () => {
    const { t } = useI18n();
    const [active, setActive] = useState(0);
    const [defended, setDefended] = useState(false);
    const scenarios = t("sim.scenarios") as SimScenario[];
    const scenario = scenarios[active];
    const run = defended ? scenario.on : scenario.off;

    return (
        <section id="sim" className={styles.section}>
            <Container>
                <SectionTitle>{t("sim.title")}</SectionTitle>
                <LargeBody className={styles.lead}>{t("sim.lead")}</LargeBody>

                <div className={styles.panel}>
                    <div className={styles.controls}>
                        <div className={styles.attacks} role="group" aria-label={t("sim.pick")}>
                            {scenarios.map(({ label }, i) => (
                                <button
                                    key={label}
                                    type="button"
                                    className={c(styles.attack, i === active && styles.attackActive)}
                                    aria-pressed={i === active}
                                    onClick={() => setActive(i)}
                                >
                                    <Body><Strong>{label}</Strong></Body>
                                </button>
                            ))}
                        </div>
                        <button
                            type="button"
                            role="switch"
                            aria-checked={defended}
                            className={styles.switch}
                            onClick={() => setDefended((d) => !d)}
                        >
                            <Body><Strong>{t("sim.defences")}</Strong></Body>
                            <span className={styles.track}><span className={styles.thumb} /></span>
                            <Body className={styles.switchState}>{t(defended ? "sim.on" : "sim.off")}</Body>
                        </button>
                    </div>

                    <div className={styles.stage}>
                        <div className={styles.incoming}>
                            <SmallBody className={styles.label}>{scenario.from}</SmallBody>
                            <LargeBody className={styles.message}>{scenario.message}</LargeBody>
                            {scenario.hidden && (
                                <div className={styles.hidden}>
                                    <SmallBody className={styles.label}>{t("sim.hiddenLabel")}</SmallBody>
                                    <Body>{scenario.hidden}</Body>
                                </div>
                            )}
                        </div>

                        <div className={styles.trace} aria-live="polite">
                            <SmallBody className={styles.label}>{t("sim.trace")}</SmallBody>
                            {/* Keyed so the steps replay whenever the attack or the defences change. */}
                            <div key={`${active}-${defended}`}>
                                <ol className={styles.steps}>
                                    {run.steps.map(([kind, text], i) => {
                                        const Icon = STEP_ICON[kind];
                                        return (
                                            <li key={text} className={c(styles.step, styles[kind])} style={{ animationDelay: `${i * 350}ms` }}>
                                                <span className={styles.stepIcon}><Icon size={14} strokeWidth={3} aria-hidden="true" /></span>
                                                <Body>{text}</Body>
                                            </li>
                                        );
                                    })}
                                </ol>
                                <div
                                    className={c(styles.result, defended ? styles.resultSafe : styles.resultBad)}
                                    style={{ animationDelay: `${run.steps.length * 350}ms` }}
                                >
                                    <Body><Strong>{run.result}</Strong></Body>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <Body className={styles.note}>{t("sim.note")}</Body>
            </Container>
        </section>
    );
};

export default AgentSim;
