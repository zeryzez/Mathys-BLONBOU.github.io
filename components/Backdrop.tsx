import styles from "./Backdrop.module.css";

// Fond du site : un halo chaud très doux en haut de page et un grain fin.
export default function Backdrop() {
  return (
    <div className={styles.backdrop} aria-hidden="true">
      <div className={styles.grain} />
    </div>
  );
}
