import { FC, PropsWithChildren } from "react";
import styles from "./Water.module.css";

/** The sea every page sits on. Starts at the wave colour so there is no seam under a <Waves />. */
const Water: FC<PropsWithChildren> = ({ children }) => <div className={styles.water}>{children}</div>;

export default Water;
