"use client";

import Link from "next/link";
import Image from "next/image";
import styles from "./header-nav.module.css";

export function HeaderNav() {
  return (
    <header className={styles.header}>
      <div className={styles.navContainer}>
        <Link href="/" className={styles.brandLink}>
          <Image
            src="/logo.png"
            alt="Soundgoose"
            width={150}
            height={50}
            style={{ width: "auto" }}
            className={styles.logo}
            priority
          />
        </Link>

        <nav aria-label="Main Navigation">
          <ul className={styles.links}>
            <li>
              <Link href="/" className={styles.ctaLink}>
                Early Access
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
