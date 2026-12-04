"use client";

import { useActionState, useEffect } from "react";

import { SUBSCRIPTION_CATEGORIES } from "@/constants/subscription-categories";

import { createSubscription } from "../actions";
import styles from "../subscriptions.module.css";

const initialState = {
  error: "",
  success: false,
};

type SubscriptionFormProps = {
  onSuccess: () => void;
};

export function SubscriptionForm({ onSuccess }: SubscriptionFormProps) {
  const [state, formAction, isPending] = useActionState(
    createSubscription,
    initialState,
  );

  useEffect(() => {
    if (state.success) {
      onSuccess();
    }
  }, [state.success, onSuccess]);

  return (
    <form className={styles.form} action={formAction}>
      <div className={styles.field}>
        <label className={styles.label} htmlFor="name">
          Name
        </label>

        <input
          className={styles.input}
          id="name"
          name="name"
          type="text"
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
          defaultValue="monthly"
        >
          <option value="monthly">Monthly</option>
          <option value="yearly">Yearly</option>
          <option value="trial">Trial</option>
        </select>
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="category">
          Category
        </label>

        <select
          className={styles.select}
          id="category"
          name="category"
          defaultValue=""
          required
        >
          <option value="" disabled>
            Select a category
          </option>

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
          Subscription created successfully!
        </p>
      )}

      <button className={styles.button} type="submit" disabled={isPending}>
        {isPending ? "Creating..." : "Create subscription"}
      </button>
    </form>
  );
}
