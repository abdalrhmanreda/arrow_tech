"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";
import Brand from "@/components/ui/Brand";
import Breadcrumbs, { type Crumb } from "@/components/ui/Breadcrumbs";
import Icon, { type IconName } from "@/components/ui/Icon";

export interface AdminNavItem {
  key: string;
  label: string;
  icon: IconName;
  count?: number;
}

export interface AdminNavGroup {
  label: string;
  items: AdminNavItem[];
}

interface AdminShellProps {
  groups: AdminNavGroup[];
  activeKey: string;
  onSelect: (key: string) => void;
  onSignOut: () => void;
  breadcrumbs: Crumb[];
  children: ReactNode;
}

const STORAGE_KEY = "arrow-admin-sidebar";
const MOBILE_QUERY = "(max-width: 960px)";

const readCollapsed = () => {
  try {
    return localStorage.getItem(STORAGE_KEY) === "collapsed";
  } catch {
    return false;
  }
};

/**
 * Admin application frame. Desktop gets a collapsible sidebar whose state persists.
 * Below 960px the sidebar becomes a drawer that traps focus and closes on Escape.
 */
export default function AdminShell({ groups, activeKey, onSelect, onSignOut, breadcrumbs, children }: AdminShellProps) {
  const [collapsed, setCollapsed] = useState(readCollapsed);
  const [isMobile, setIsMobile] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [tip, setTip] = useState<{ label: string; top: number; left: number } | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    const query = window.matchMedia(MOBILE_QUERY);
    const sync = () => {
      setIsMobile(query.matches);
      if (!query.matches) setDrawerOpen(false);
    };
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (drawerOpen) {
      wasOpen.current = true;
      closeButtonRef.current?.focus();
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      const onKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") setDrawerOpen(false);
      };
      window.addEventListener("keydown", onKeyDown);
      return () => {
        document.body.style.overflow = previousOverflow;
        window.removeEventListener("keydown", onKeyDown);
      };
    }
    if (wasOpen.current) {
      wasOpen.current = false;
      menuButtonRef.current?.focus();
    }
  }, [drawerOpen]);

  const compact = collapsed && !isMobile;

  const toggleCollapsed = () => {
    const next = !collapsed;
    setCollapsed(next);
    setTip(null);
    try {
      localStorage.setItem(STORAGE_KEY, next ? "collapsed" : "expanded");
    } catch {
      // The preference simply will not persist.
    }
  };

  // Fixed-position tooltip: an absolutely positioned one would be clipped by the scrolling nav.
  const showTip = (label: string) => (e: React.SyntheticEvent<HTMLElement>) => {
    if (!compact) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setTip({ label, top: rect.top + rect.height / 2, left: rect.right + 10 });
  };
  const hideTip = () => setTip(null);

  const select = (key: string) => {
    onSelect(key);
    setDrawerOpen(false);
  };

  return (
    <div className={`admin-shell ${compact ? "is-collapsed" : ""}`}>
      <aside
        id="admin-sidebar"
        className={`admin-sidebar ${drawerOpen ? "is-open" : ""}`}
        aria-label="Admin sidebar"
        inert={isMobile && !drawerOpen}
      >
        <div className="admin-sidebar-head">
          <div className="admin-sidebar-brand">
            <Brand />
            <small>Admin Control Panel</small>
          </div>
          {isMobile ? (
            <button
              type="button"
              ref={closeButtonRef}
              className="icon-btn icon-btn--sm icon-btn--plain"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close menu"
            >
              <Icon name="close" size={18} />
            </button>
          ) : null}
        </div>

        <nav className="admin-nav" aria-label="Admin sections">
          {groups.map((group) => (
            <div key={group.label} className="admin-nav-group">
              <div className="admin-nav-label">{group.label}</div>
              {group.items.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  className="admin-nav-item"
                  aria-current={activeKey === item.key ? "page" : undefined}
                  onClick={() => select(item.key)}
                  onMouseEnter={showTip(item.label)}
                  onMouseLeave={hideTip}
                  onFocus={showTip(item.label)}
                  onBlur={hideTip}
                >
                  <Icon name={item.icon} />
                  <span className="admin-nav-text">{item.label}</span>
                  {item.count !== undefined ? (
                    <span className="admin-nav-count">
                      <span className="sr-only">, </span>
                      {item.count}
                    </span>
                  ) : null}
                </button>
              ))}
            </div>
          ))}
        </nav>

        <div className="admin-sidebar-footer">
          <Link
            href="/"
            className="admin-nav-item"
            onMouseEnter={showTip("Main site")}
            onMouseLeave={hideTip}
            onFocus={showTip("Main site")}
            onBlur={hideTip}
          >
            <Icon name="arrowLeft" />
            <span className="admin-nav-text">Main site</span>
          </Link>
          <button
            type="button"
            className="admin-nav-item"
            onClick={onSignOut}
            onMouseEnter={showTip("Sign Out")}
            onMouseLeave={hideTip}
            onFocus={showTip("Sign Out")}
            onBlur={hideTip}
          >
            <Icon name="logOut" />
            <span className="admin-nav-text">Sign Out</span>
          </button>
          {!isMobile ? (
            <button
              type="button"
              className="admin-nav-item"
              onClick={toggleCollapsed}
              aria-expanded={!compact}
              aria-controls="admin-sidebar"
              onMouseEnter={showTip("Expand sidebar")}
              onMouseLeave={hideTip}
              onFocus={showTip("Expand sidebar")}
              onBlur={hideTip}
            >
              <Icon name="panelLeft" />
              <span className="admin-nav-text">{compact ? "Expand sidebar" : "Collapse sidebar"}</span>
            </button>
          ) : null}
        </div>
      </aside>

      {drawerOpen ? <div className="admin-scrim" onClick={() => setDrawerOpen(false)} aria-hidden="true" /> : null}

      <div className="admin-body" inert={isMobile && drawerOpen}>
        <header className="admin-header">
          <div className="admin-header-start">
            {isMobile ? (
              <button
                type="button"
                ref={menuButtonRef}
                className="icon-btn"
                onClick={() => setDrawerOpen(true)}
                aria-label="Open menu"
                aria-expanded={drawerOpen}
                aria-controls="admin-sidebar"
              >
                <Icon name="menu" size={20} />
              </button>
            ) : null}
            <Breadcrumbs items={breadcrumbs} />
          </div>
          <ThemeToggle />
        </header>
        <main id="main" className="admin-main">
          {children}
        </main>
      </div>

      {tip ? (
        <div role="presentation" className="admin-tip" style={{ top: tip.top, left: tip.left }}>
          {tip.label}
        </div>
      ) : null}
    </div>
  );
}
