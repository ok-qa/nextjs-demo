import styles from "../subscriptions.module.css";

export default function SubscriptionSummaryFallback() {
  return (
    <section
      className={styles.summary}
      aria-label="Loading subscription summary"
      aria-busy="true"
    >
      <article className={styles.summaryCard}>
        <p className={styles.summaryLabel}>Total subscriptions</p>
        <p className={styles.value}>—</p>
      </article>

      <article className={styles.summaryCard}>
        <p className={styles.summaryLabel}>Estimated monthly cost</p>
        <p className={styles.value}>—</p>
      </article>
    </section>
  );
}
