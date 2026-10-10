"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import Brand from "./ui/Brand";
import Icon from "./ui/Icon";

interface NavbarProps {
  currentPath?: string;
}

const NAV_ITEMS: Array<{ label: string; href: string; section?: string; path?: string }> = [
  { label: "About", href: "/#about", section: "about" },
  { label: "Services", href: "/#services", section: "services" },
  { label: "Process", href: "/#process", section: "process" },
  { label: "Work", href: "/#portfolio", section: "portfolio" },
  { label: "Schedule", href: "/#schedule", section: "schedule" },
  { label: "Careers", href: "/careers", path: "/careers" },
];

export default function Navbar({ currentPath = "/" }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 32);

      let current = "home";
      document.querySelectorAll<HTMLElement>("section[id]").forEach((section) => {
        if (window.scrollY >= section.offsetTop - 200) {
          current = section.id || "home";
        }
      });
      setActiveSection(current);
    };

    const handleScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header
      className={`site-header ${scrolled ? "is-scrolled" : ""} ${mobileMenuOpen ? "is-open" : ""}`}
      id="navbar"
    >
      <nav className="container nav-container" aria-label="Primary">
        <Brand />

        <ul className={`nav-menu ${mobileMenuOpen ? "is-open" : ""}`} id="navMenu">
          {NAV_ITEMS.map((item) => {
            const isActive = item.path
              ? currentPath === item.path
              : currentPath === "/" && activeSection === item.section;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`nav-link ${isActive ? "active" : ""}`}
                  aria-current={isActive ? (item.path ? "page" : "location") : undefined}
                  onClick={closeMenu}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
          <li className="nav-menu-cta">
            <Link href="/#contact" className="btn btn-primary btn-block" onClick={closeMenu}>
              Get Started
            </Link>
          </li>
        </ul>

        <div className="nav-actions">
          <ThemeToggle />
          <Link href="/#contact" className="btn btn-primary nav-cta">
            Get Started
          </Link>
          <button
            type="button"
            className="icon-btn nav-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="navMenu"
          >
            <Icon name={mobileMenuOpen ? "close" : "menu"} size={20} />
          </button>
        </div>
      </nav>
    </header>
  );
}
