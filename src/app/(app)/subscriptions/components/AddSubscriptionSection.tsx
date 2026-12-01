"use client";

import { useCallback, useState } from "react";

import styles from "../subscriptions.module.css";
import { SubscriptionForm } from "./SubscriptionForm";

export default function AddSubscriptionSection() {
  const [isOpen, setIsOpen] = useState(false);

  const handleSuccess = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <section className={styles.addSubscription}>
      <button
        type="button"
        className={styles.toggleButton}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls="subscription-form"
      >
        <span>Add a subscription</span>

        <svg
          className={`${styles.arrow} ${isOpen ? styles.arrowOpen : ""}`}
          viewBox="0 0 24 24"
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      {isOpen && (
        <div id="subscription-form" className={styles.formContent}>
          <SubscriptionForm onSuccess={handleSuccess} />
        </div>
      )}
    </section>
  );
}
