"use client"
import { Body, Strong } from "@/components/Typography/Typography";
import { CalendarDays } from "lucide-react";
import styles from './ScheduleCallButton.module.css';
import useOpenCalendly from "@/hooks/useOpenCalendly";
import { FC, PropsWithChildren } from "react";
import { useI18n } from "@/i18n/I18nProvider";

const ScheduleCall: FC<PropsWithChildren> = ({ children }) => {
    const openCalendly = useOpenCalendly();
    const { t } = useI18n();
    return (
        <button type="button" onClick={openCalendly} className={styles.scheduleCall}>
            <Body><Strong>{children ?? t("buttons.scheduleCall")}</Strong></Body>
            <CalendarDays size={20} aria-hidden="true" />
        </button>
    );
}

export default ScheduleCall;
