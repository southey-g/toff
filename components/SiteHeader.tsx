"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navItems = [
  { href: "/#philosophy", label: "Philosophy", id: "philosophy" },
  { href: "/#ventures", label: "Ventures", id: "ventures" },
  { href: "/#purpose", label: "Purpose", id: "purpose" },
  { href: "/#contact", label: "Contact", id: "contact" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    closeMenu();
    if (pathname === "/") {
      event.preventDefault();
      document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="site-header">
      <nav className="nav container">
        <Link href="/" className="brand" aria-label="Toff home" onClick={closeMenu}>
          <img
            src="/assets/logo-navbar.png"
            alt=""
            className="brand-mark"
            aria-hidden="true"
          />
          <span className="sr-only">Toff home</span>
        </Link>
        <button
          type="button"
          className="nav-toggle"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span></span>
          <span></span>
        </button>
        <ul className={`nav-links${menuOpen ? " open" : ""}`}>
          {navItems.map((item) => (
            <li key={item.href}>
              <Link href={item.href} onClick={(event) => handleNavClick(event, item.id)}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
