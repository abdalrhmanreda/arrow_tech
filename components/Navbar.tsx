"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

interface NavbarProps {
  currentPath?: string;
}

export default function Navbar({ currentPath = "/" }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      const sections = document.querySelectorAll("section[id]");
      let current = "home";
      sections.forEach((section) => {
        const top = (section as HTMLElement).offsetTop;
        if (window.scrollY >= top - 200) {
          current = section.getAttribute("id") || "home";
        }
      });
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`} id="navbar">
      <div className="nav-container">
        <Link href="/" className="logo">
          <img
            src="/logo.svg"
            alt="Arrow Tech"
            className="logo-icon"
            width={34}
            height={34}
          />
          <span>
            Arrow <span style={{ fontWeight: 400 }}>Tech</span>
          </span>
        </Link>

        <ul className={`nav-menu ${mobileMenuOpen ? "active" : ""}`} id="navMenu">
          <li>
            <Link
              href="/#home"
              className={`nav-link ${activeSection === "home" && currentPath === "/" ? "active" : ""}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              href="/#about"
              className={`nav-link ${activeSection === "about" ? "active" : ""}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              Who We Are
            </Link>
          </li>
          <li>
            <Link
              href="/#services"
              className={`nav-link ${activeSection === "services" ? "active" : ""}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              Services
            </Link>
          </li>
          <li>
            <Link
              href="/#process"
              className={`nav-link ${activeSection === "process" ? "active" : ""}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              Process
            </Link>
          </li>
          <li>
            <Link
              href="/#schedule"
              className={`nav-link ${activeSection === "schedule" ? "active" : ""}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              Schedule
            </Link>
          </li>
          <li>
            <Link
              href="/careers"
              className={`nav-link ${currentPath === "/careers" ? "active" : ""}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              Careers
            </Link>
          </li>
        </ul>

        <div className="nav-actions">
          <ThemeToggle />
          <Link href="/#contact" className="btn btn-primary">
            Get Started
          </Link>
          <button
            className={`mobile-toggle ${mobileMenuOpen ? "active" : ""}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </nav>
  );
}
