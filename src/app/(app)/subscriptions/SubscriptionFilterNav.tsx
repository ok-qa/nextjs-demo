"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

import styles from "./layout.module.css";

export default function SubscriptionFilterNav() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const status = searchParams.get("status");

  const isAllActive = pathname === "/subscriptions" && !status;
  const isActiveActive = pathname === "/subscriptions" && status === "active";
  const isExpiringActive =
    pathname === "/subscriptions" && status === "expiring";

  return (
    <nav className={styles.nav} aria-label="Subscription filters">
      <Link
        className={`${styles.link} ${isAllActive ? styles.active : ""}`}
        href="/subscriptions"
        aria-current={isAllActive ? "page" : undefined}
      >
        All
      </Link>

      <span className={styles.separator} aria-hidden="true">
        |
      </span>

      <Link
        className={`${styles.link} ${isActiveActive ? styles.active : ""}`}
        href="/subscriptions?status=active"
        aria-current={isActiveActive ? "page" : undefined}
      >
        Active
      </Link>

      <span className={styles.separator} aria-hidden="true">
        |
      </span>

      <Link
        className={`${styles.link} ${isExpiringActive ? styles.active : ""}`}
        href="/subscriptions?status=expiring"
        aria-current={isExpiringActive ? "page" : undefined}
      >
        Expiring Soon
      </Link>
    </nav>
  );
}
