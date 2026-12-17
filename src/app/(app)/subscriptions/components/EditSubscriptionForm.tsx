"use client";

import { useRouter } from "next/navigation";
import { useActionState, useEffect, useState } from "react";

import { SUBSCRIPTION_CATEGORIES } from "@/constants/subscription-categories";
import type { Subscription } from "@/types/subscription";
import type { BillingCycle } from "@/types/subscription";

import { updateSubscription } from "../actions";
import styles from "../subscriptions.module.css";
type EditSubscriptionFormProps = {
  subscription: Subscription;
};

export default function EditSubscriptionForm({
  subscription,
}: EditSubscriptionFormProps) {
  const router = useRouter();

  const updateSubscriptionWithId = updateSubscription.bind(
    null,
    subscription.id,
  );

  const [billingCycle, setBillingCycle] = useState(subscription.billingCycle);
  const [state, formAction, isPending] = useActionState(
    updateSubscriptionWithId,
    {
      error: "",
      success: false,
    },
  );

  useEffect(() => {
    if (state.success) {
      router.refresh();
    }
  }, [state.success, router]);

  return (
    <form className={styles.form} action={formAction}>
      <h2 className={styles.formTitle}>Edit subscription</h2>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="name">
          Name
        </label>
        <input
          className={styles.input}
          id="name"
          name="name"
          type="text"
          defaultValue={subscription.name}
          required
        />
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="price">
          Price
        </label>
        <input
          className={styles.input}
          id="price"
          name="price"
          type="number"
          min="0"
          step="0.01"
          defaultValue={subscription.price}
          required
        />
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="billingCycle">
          Billing cycle
        </label>
        <select
          className={styles.select}
          id="billingCycle"
          name="billingCycle"
          value={billingCycle}
          onChange={(event) =>
            setBillingCycle(event.target.value as BillingCycle)
          }
        >
          <option value="monthly">Monthly</option>
          <option value="yearly">Yearly</option>
          <option value="trial">Trial</option>
        </select>
      </div>

      {billingCycle === "trial" && (
        <>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="postTrialPrice">
              Expected price after trial ends ($)
            </label>

            <input
              className={styles.input}
              id="postTrialPrice"
              name="postTrialPrice"
              type="number"
              min="0"
              step="0.01"
              required
              defaultValue={subscription.postTrialPrice ?? ""}
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="postTrialBillingCycle">
              Billing frequency after trial
            </label>

            <select
              className={styles.select}
              id="postTrialBillingCycle"
              name="postTrialBillingCycle"
              defaultValue={subscription.postTrialBillingCycle ?? "monthly"}
              required
            >
              <option value="monthly">Monthly</option>
              <option value="yearly">Yearly</option>
            </select>
          </div>
        </>
      )}

      <div className={styles.field}>
        <label className={styles.label} htmlFor="category">
          Category
        </label>

        <select
          key={subscription.category}
          className={styles.select}
          id="category"
          name="category"
          defaultValue={subscription.category}
          required
        >
          {SUBSCRIPTION_CATEGORIES.map((category) => (
            <option key={category.value} value={category.value}>
              {category.label}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="nextBillingDate">
          Next billing date
        </label>
        <input
          className={styles.input}
          id="nextBillingDate"
          name="nextBillingDate"
          type="date"
          defaultValue={subscription.nextBillingDate}
          required
        />
      </div>

      {state.error && (
        <p className={styles.error} role="alert">
          {state.error}
        </p>
      )}

      {state.success && (
        <p className={styles.success} role="status">
          Subscription updated successfully!
        </p>
      )}

      <button className={styles.button} type="submit" disabled={isPending}>
        {isPending ? "Saving..." : "Save changes"}
      </button>
    </form>
  );
}
