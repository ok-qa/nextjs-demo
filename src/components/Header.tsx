import Link from "next/link";

import { getCurrentSession } from "@/lib/auth-session";

import styles from "./Header.module.css";
import HeaderAccountActions from "./HeaderAccountActions";
import HeaderNavigation from "./HeaderNavigation";

export default async function Header() {
  const session = await getCurrentSession();

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link className={styles.logo} href="/subscriptions">
          SubTracker Demo
        </Link>

        <nav className={styles.nav} aria-label="Main navigation">
          <HeaderNavigation />
          {session && <HeaderAccountActions />}
        </nav>
      </div>
    </header>
  );
}
