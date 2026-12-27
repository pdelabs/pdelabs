"use client";
import { FC, PropsWithChildren, RefObject } from "react";
import c from "classnames";
import Waves from "@/components/SunsetContainer/Waves/Waves";
import styles from "./NightScene.module.css";

interface NightSceneProps {
    /** "dusk" fades in from the water above; "night" is dark from the top (page heroes). */
    sky?: "dusk" | "night";
    /** Degrees from pointing straight left. Leave out and the lamp sweeps on its own. */
    beamAngle?: number;
    lampRef?: RefObject<HTMLDivElement>;
}

/** Night over the sea with a lighthouse on Isla de Lobos, sea lions included. */
const NightScene: FC<PropsWithChildren<NightSceneProps>> = ({ sky = "dusk", beamAngle, lampRef, children }) => (
    <div className={c(styles.scene, styles[sky])}>
        <div className={styles.stars} aria-hidden="true" />
        <div className={styles.lighthouse} aria-hidden="true">
            <div className={styles.lamp} ref={lampRef}>
                <div
                    className={c(styles.beams, beamAngle === undefined && styles.sweeping)}
                    style={beamAngle === undefined ? undefined : { transform: `rotate(${beamAngle}deg)` }}
                >
                    <div className={styles.beam} />
                    <div className={styles.beamBack} />
                </div>
            </div>
            <LighthouseSvg />
            <IslandSvg />
        </div>
        <div className={styles.content}>{children}</div>
        <div className={styles.sea} aria-hidden="true">
            <Waves />
            <div className={styles.seaFront}><Waves phased /></div>
        </div>
    </div>
);

export default NightScene;

/* Same two-tone stone as the whale and Los Dedos: light side, shaded side. */
const LighthouseSvg = () => (
    <svg viewBox="0 0 240 560" className={styles.tower}>
        {/* tower */}
        <path d="M88 150 H152 L172 494 H68 Z" fill="#E4E4DE" />
        <path d="M124 150 H152 L172 494 H128 Z" fill="#ADAEA6" />
        <rect x="102" y="214" width="12" height="20" rx="6" fill="#274453" />
        <rect x="98" y="300" width="12" height="20" rx="6" fill="#274453" />
        <rect x="94" y="386" width="12" height="20" rx="6" fill="#274453" />
        <path d="M98 494 V464 a14 14 0 0 1 28 0 V494 Z" fill="#274453" />
        {/* gallery */}
        <path d="M78 138 H162 L154 152 H86 Z" fill="#C7C8C2" />
        <path d="M80 138 V122 M100 138 V122 M140 138 V122 M160 138 V122 M78 122 H162" stroke="#C7C8C2" strokeWidth="3" />
        {/* lamp room */}
        <rect x="98" y="84" width="44" height="54" fill="#F5D372" />
        <path d="M98 84 V138 M120 84 V138 M142 84 V138" stroke="#274453" strokeWidth="3" />
        <path d="M90 86 C92 56 148 56 150 86 Z" fill="#487C99" />
        <path d="M120 64 C140 64 149 72 150 86 H120 Z" fill="#3A657E" />
        <path d="M120 64 V44" stroke="#487C99" strokeWidth="4" strokeLinecap="round" />
    </svg>
);

/** Isla de Lobos: a low rocky island. Drawn at the same scale as the tower (240 units = lighthouse width). */
const IslandSvg = () => (
    <svg viewBox="0 0 720 260" className={styles.island}>
        <path d="M0 260 L22 196 L58 172 L122 166 L150 176 L186 152 L262 146 L292 156 L330 130 L392 122 L470 126 L528 122 L560 146 L640 152 L682 180 L720 260 Z" fill="#6F7B80" />
        <path d="M122 166 L150 176 L168 260 H98 L112 206 Z M262 146 L292 156 L312 260 H226 L244 192 Z M470 126 L528 122 L560 146 L640 152 L682 180 L720 260 H452 L488 178 Z" fill="#5A666C" />
        <path d="M330 130 L392 122 L470 126 L452 142 L372 146 Z M186 152 L262 146 L248 160 L200 164 Z M58 172 L122 166 L112 179 L66 184 Z" fill="#8A959A" />
        <SeaLion x={46} y={113} size={0.95} pose="sitting" />
        <SeaLion x={168} y={76} size={1.3} pose="male" />
        <SeaLion x={306} y={90} size={0.85} pose="asleep" />
        <SeaLion x={652} y={96} size={0.95} pose="sitting" flip />
    </svg>
);

interface SeaLionProps {
    x: number;
    y: number;
    size: number;
    /** The male is the big one with the mane; the other two poses are females. */
    pose: "male" | "sitting" | "asleep";
    flip?: boolean;
}

const SeaLion: FC<SeaLionProps> = ({ x, y, size, pose, flip }) => (
    <g transform={`translate(${x} ${y}) scale(${flip ? -size : size} ${size})`}>
        {pose === "male" && (
            <g className={c(styles.seaLion, styles.seaLionSlow)}>
                {/* body */}
                <path d="M38 16 C62 20 86 34 92 51 L104 49 L98 55 L104 61 H36 Z" fill="#6B4A35" />
                <path d="M62 26 C80 33 89 42 92 51 L104 49 L98 55 L104 61 H54 C72 54 72 40 62 26 Z" fill="#543827" />
                {/* head and mane */}
                <path d="M4 12 C5 7 10 5 14 4 C20 -6 38 -6 47 6 C55 16 60 30 56 42 C53 52 46 58 38 61 H24 C26 54 14 44 14 32 C14 27 15 24 13 20 C8 20 3 17 4 12 Z" fill="#8A6242" />
                <path d="M26 -2 C38 -4 48 6 53 18 C59 32 56 48 38 61 H34 C46 48 40 34 36 24 C32 14 32 6 26 -2 Z" fill="#75502F" />
                <path d="M30 38 C36 48 30 56 16 61 H40 C50 54 48 44 42 38 Z" fill="#4A3122" />
                <circle cx="17" cy="8" r="1.8" fill="#14242F" />
                <circle cx="5" cy="11" r="2" fill="#14242F" />
                <path d="M6 16 C9 17 12 17 14 15" fill="none" stroke="#14242F" strokeWidth="1.4" strokeLinecap="round" />
            </g>
        )}
        {pose === "sitting" && (
            <g className={styles.seaLion}>
                <path d="M6 10 C8 4 16 0 24 2 C33 4 36 13 39 21 C46 30 70 36 86 51 L99 50 L93 56 L99 61 L84 60 H30 C32 53 25 44 22 34 C20 26 20 21 17 17 C11 17 5 15 6 10 Z" fill="#C09A6B" />
                <path d="M46 27 C62 33 77 40 86 51 L99 50 L93 56 L99 61 H48 C64 54 60 40 46 27 Z" fill="#A07C52" />
                <path d="M32 38 C38 48 31 56 18 61 H40 C50 54 49 44 44 38 Z" fill="#7F5F3E" />
                <circle cx="17" cy="8" r="1.8" fill="#14242F" />
                <circle cx="7" cy="10" r="1.8" fill="#14242F" />
            </g>
        )}
        {pose === "asleep" && (
            <g>
                <path d="M2 52 C3 44 13 41 22 44 C38 31 66 35 84 51 L99 49 L93 55 L99 61 L88 60 H12 C5 60 1 57 2 52 Z" fill="#C09A6B" />
                <path d="M52 37 C66 38 76 44 84 51 L99 49 L93 55 L99 61 H50 C64 55 64 45 52 37 Z" fill="#A07C52" />
                <path d="M34 47 C38 53 34 58 24 61 H42 C48 56 47 50 44 46 Z" fill="#7F5F3E" />
                <path d="M11 49 L16 50" stroke="#14242F" strokeWidth="1.6" strokeLinecap="round" />
            </g>
        )}
    </g>
);
