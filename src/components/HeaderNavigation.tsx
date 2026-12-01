"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import styles from "./Header.module.css";

export default function HeaderNavigation() {
  const pathname = usePathname();

  const isSubscriptionsActive = pathname.startsWith("/subscriptions");
  const isDashboardActive = pathname === "/dashboard";

  return (
    <div className={styles.navBlock}>
      <Link
        className={`${styles.link} ${
          isSubscriptionsActive ? styles.active : ""
        }`}
        href="/subscriptions"
        aria-current={isSubscriptionsActive ? "page" : undefined}
      >
        Subscriptions
      </Link>

      <Link
        className={`${styles.link} ${isDashboardActive ? styles.active : ""}`}
        href="/dashboard"
        aria-current={isDashboardActive ? "page" : undefined}
      >
        Dashboard
      </Link>
    </div>
  );
}
