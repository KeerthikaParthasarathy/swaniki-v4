import Image from "next/image";
import Link from "next/link";
import styles from "./SiteChrome.module.css";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/websites", label: "Websites" },
  { href: "/automation", label: "Automation" },
  { href: "/others", label: "Others" },
  { href: "/careers", label: "Careers" },
  { href: "/about", label: "About" },
];

export function SiteHeader() {
  return (
    <header className={`site-header ${styles.header}`}>
      <div className={styles.inner}>
        <Link className={styles.brand} href="/" aria-label="Swaniki home">
          <Image
            src="/media/logos/swaniki-logo.png"
            alt="Swaniki"
            width={160}
            height={44}
            priority
            className={styles.brandLogo}
          />
        </Link>
        <nav className={styles.nav} aria-label="Primary">
          {navItems.map((item) => (
            <Link key={item.href} className={styles.navLink} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <div className={styles.footerBrandBlock}>
          <Image
            src="/media/logos/swaniki-logo.png"
            alt="Swaniki"
            width={150}
            height={42}
            className={styles.footerLogo}
          />
          <p className={styles.footerTagline}>
            Practical digital products, websites, and automation for growing
            businesses.
          </p>
        </div>
        <div className={styles.footerLinks} aria-label="Footer links">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </div>
        <p className={styles.footerMeta}>
          © 2026 Swaniki. Built for clarity, speed, and
          growth.
        </p>
      </div>
    </footer>
  );
}
