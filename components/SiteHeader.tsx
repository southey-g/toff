"use client";

import { useState } from "react";

const navItems = [
  { href: "#philosophy", label: "Philosophy" },
  { href: "#ventures", label: "Ventures" },
  { href: "#purpose", label: "Purpose" },
  { href: "#contact", label: "Contact" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="site-header">
      <nav className="nav container">
        <a href="#hero" className="brand" aria-label="Toff home">
          <img
            src="/assets/logo-navbar.png"
            alt=""
            className="brand-mark"
            aria-hidden="true"
          />
          <span className="sr-only">Toff home</span>
        </a>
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
              <a href={item.href} onClick={closeMenu}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
