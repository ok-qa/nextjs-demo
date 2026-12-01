import { Suspense } from "react";

import styles from "./layout.module.css";
import SubscriptionFilterNav from "./SubscriptionFilterNav";

export default function SubscriptionsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <section>
      <div className={styles.wrapper}>
        <Suspense fallback={<div className={styles.navFallback} />}>
          <SubscriptionFilterNav />
        </Suspense>
      </div>

      {children}
    </section>
  );
}
