import { requireUser } from "@/lib/auth-session";
import { getSubscriptionSummary } from "@/lib/subscriptions";

import styles from "../subscriptions.module.css";

export default async function SubscriptionSummary() {
  const user = await requireUser();
  const summary = await getSubscriptionSummary(user.id);

  const monthlyCost = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(summary.monthlyCost);

  return (
    <section className={styles.summary} aria-label="Subscription summary">
      <article className={styles.summaryCard}>
        <p className={styles.summaryLabel}>Total subscriptions</p>
        <p className={styles.value}>{summary.count}</p>
      </article>

      <article className={styles.summaryCard}>
        <p className={styles.summaryLabel}>Estimated monthly cost</p>
        <p className={styles.value}>{monthlyCost}</p>
      </article>
    </section>
  );
}
