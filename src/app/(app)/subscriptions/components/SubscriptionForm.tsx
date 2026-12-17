"use client";

import { useActionState, useEffect, useState } from "react";

import { SUBSCRIPTION_CATEGORIES } from "@/constants/subscription-categories";
import type { BillingCycle } from "@/types/subscription";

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
  const [billingCycle, setBillingCycle] = useState<BillingCycle>("monthly");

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
              defaultValue="monthly"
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
