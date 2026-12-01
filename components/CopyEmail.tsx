"use client";

import { useState } from "react";
import styles from "./CopyEmail.module.css";

export default function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.getSelection()?.selectAllChildren(document.getElementById("email-adresse")!);
    }
  }

  return (
    <div className={styles.wrap}>
      <a id="email-adresse" href={`mailto:${email}`} className={styles.email}>
        {email}
      </a>
      <button type="button" onClick={copy} className={styles.btn}>
        {copied ? "Copié" : "Copier"}
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? "Adresse e-mail copiée" : ""}
      </span>
    </div>
  );
}
