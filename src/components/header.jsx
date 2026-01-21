import igniteLogo from "../assets/Ignite-logo.svg";
import styles from "./header.module.css";

export function Header() {
  return (
    <header className={styles.header}>
      <img src={igniteLogo} alt="Logo" />
    </header>
  );
}
