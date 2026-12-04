import Link from "next/link";

import { SUBSCRIPTION_CATEGORIES } from "@/constants/subscription-categories";
import type { Subscription } from "@/types/subscription";

import styles from "../subscriptions.module.css";
import DeleteSubscriptionButton from "./DeleteSubscriptionButton";

type SubscriptionCardProps = {
  subscription: Subscription;
};

export default function SubscriptionCard({
  subscription,
}: SubscriptionCardProps) {
  const category = SUBSCRIPTION_CATEGORIES.find(
    (item) => item.value === subscription.category,
  );

  return (
    <article className={styles.card}>
      <div className={styles.cardHeader}>
        <h2 className={styles.cardTitle}>{subscription.name}</h2>
        <div className={styles.actions}>
          <Link
            className={`${styles.iconButton} ${styles["mt-0"]}`}
            href={`/subscriptions/${subscription.id}`}
            aria-label={`Edit ${subscription.name}`}
            title="Edit subscription"
          >
            ✎
          </Link>
          <DeleteSubscriptionButton id={subscription.id} />
        </div>
      </div>

      <p className={styles.cardPrice}>
        ${subscription.price} / {subscription.billingCycle}
      </p>

      <span className={styles.categoryChip}>{category?.label ?? "Other"}</span>

      <p className={styles.cardText}>
        Next billing: {subscription.nextBillingDate}
      </p>
    </article>
  );
}
