import { Suspense } from "react";

import AddSubscriptionSection from "./components/AddSubscriptionSection";
import SubscriptionList from "./components/SubscriptionList";
import SubscriptionListFallback from "./components/SubscriptionListFallback";
import SubscriptionSearch from "./components/SubscriptionSearch";
import SubscriptionSummary from "./components/SubscriptionSummary";
import SubscriptionSummaryFallback from "./components/SubscriptionSummaryFallback";
import styles from "./subscriptions.module.css";

type SubscriptionsPageProps = {
  searchParams: Promise<{
    status?: string;
    search?: string;
  }>;
};

export default function SubscriptionsPage({
  searchParams,
}: SubscriptionsPageProps) {
  return (
    <main className={styles.page}>
      <h1 className={styles.title}>Subscriptions</h1>

      <AddSubscriptionSection />

      <SubscriptionSearch />

      <Suspense fallback={<SubscriptionSummaryFallback />}>
        <SubscriptionSummary />
      </Suspense>

      <Suspense fallback={<SubscriptionListFallback />}>
        <SubscriptionList searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
