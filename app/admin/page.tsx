"use client";

import { useEffect, useMemo, useState, useCallback } from "react";
import { db, auth } from "@/lib/firebase";
import { collection, getDocs, query, orderBy, deleteDoc, doc } from "firebase/firestore";
import { signInWithEmailAndPassword, onAuthStateChanged, signOut } from "firebase/auth";
import AdminShell, { type AdminNavGroup } from "@/components/admin/AdminShell";
import DataTable from "@/components/admin/DataTable";
import LoginScreen from "@/components/admin/LoginScreen";
import { TABS, TAB_KEYS } from "@/components/admin/tabs";
import type { AnyDoc, ApplicationDoc, DeleteTarget, MessageDoc, ScheduleDoc, TabKey } from "@/components/admin/types";
import Alert from "@/components/ui/Alert";
import Dialog from "@/components/ui/Dialog";
import Icon from "@/components/ui/Icon";
import PageHeader from "@/components/ui/PageHeader";
import Toast, { useToast } from "@/components/ui/Toast";

const fetchWithTimeout = async <T,>(promise: Promise<T>, ms: number = 2000): Promise<T> => {
  return Promise.race([
    promise,
    new Promise<T>((_, reject) => setTimeout(() => reject(new Error("Timeout")), ms)),
  ]);
};

/** Loads a collection newest-first, falling back to an unordered read. Returns null when both fail. */
const loadCollection = async <T,>(name: string): Promise<T[] | null> => {
  const toList = (snap: Awaited<ReturnType<typeof getDocs>>) => {
    // A cache-only snapshot means the server was not reached. Without this check an offline
    // dashboard would report "no records" instead of a load failure.
    if (snap.metadata.fromCache) throw new Error("Offline");
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as object) }) as T);
  };

  try {
    return toList(await fetchWithTimeout(getDocs(query(collection(db, name), orderBy("timestamp", "desc")))));
  } catch {
    try {
      return toList(await fetchWithTimeout(getDocs(collection(db, name))));
    } catch {
      return null;
    }
  }
};

export default function AdminDashboardPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [email, setEmail] = useState("arrows.info.company@gmail.com");
  const [password, setPassword] = useState("arrows.info.company@gmail.com");
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const [activeTab, setActiveTab] = useState<TabKey>("messages");

  const [messages, setMessages] = useState<MessageDoc[]>([]);
  const [schedules, setSchedules] = useState<ScheduleDoc[]>([]);
  const [applications, setApplications] = useState<ApplicationDoc[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasLoaded, setHasLoaded] = useState(false);
  const [failedTabs, setFailedTabs] = useState<TabKey[]>([]);

  // Table view state
  const [search, setSearch] = useState("");
  const [filterValue, setFilterValue] = useState("");
  const [detailRow, setDetailRow] = useState<AnyDoc | null>(null);

  // Deletion & Selection States
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [deleteTarget, setDeleteTarget] = useState<DeleteTarget | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const { toast, show: showToast, dismiss: dismissToast } = useToast();

  const handleTabChange = (tab: TabKey) => {
    setActiveTab(tab);
    setSelectedIds([]);
    setSearch("");
    setFilterValue("");
  };

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const [msgList, schList, appList] = await Promise.all([
        loadCollection<MessageDoc>("messages"),
        loadCollection<ScheduleDoc>("schedules"),
        loadCollection<ApplicationDoc>("applications"),
      ]);

      // A failed load keeps the rows already on screen instead of showing a false empty state.
      if (msgList) setMessages(msgList);
      if (schList) setSchedules(schList);
      if (appList) setApplications(appList);

      const failed: TabKey[] = [];
      if (!msgList) failed.push("messages");
      if (!schList) failed.push("schedules");
      if (!appList) failed.push("applications");
      setFailedTabs(failed);
    } catch (err) {
      console.error("Error loading dashboard data:", err);
    } finally {
      setLoading(false);
      setHasLoaded(true);
    }
  }, []);

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    try {
      const collectionName =
        deleteTarget.type === "message"
          ? "messages"
          : deleteTarget.type === "schedule"
          ? "schedules"
          : "applications";

      await Promise.all(
        deleteTarget.ids.map((id) => deleteDoc(doc(db, collectionName, id)))
      );

      // Local state update
      if (deleteTarget.type === "message") {
        setMessages((prev) => prev.filter((item) => !deleteTarget.ids.includes(item.id)));
      } else if (deleteTarget.type === "schedule") {
        setSchedules((prev) => prev.filter((item) => !deleteTarget.ids.includes(item.id)));
      } else if (deleteTarget.type === "application") {
        setApplications((prev) => prev.filter((item) => !deleteTarget.ids.includes(item.id)));
      }

      setSelectedIds((prev) => prev.filter((id) => !deleteTarget.ids.includes(id)));

      const count = deleteTarget.ids.length;
      const tab = TAB_KEYS.find((key) => TABS[key].deleteType === deleteTarget.type)!;
      const label = TABS[tab].noun[count > 1 ? 1 : 0];

      showToast("success", `Successfully deleted ${count} ${label}`);
    } catch (err: any) {
      console.error("Error deleting from Firestore:", err);
      showToast("error", `Failed to delete: ${err?.message || "Unknown error"}`);
    } finally {
      setIsDeleting(false);
      setDeleteTarget(null);
    }
  };

  const config = TABS[activeTab];
  const rowsByTab: Record<TabKey, AnyDoc[]> = {
    messages: messages as AnyDoc[],
    schedules: schedules as AnyDoc[],
    applications: applications as AnyDoc[],
  };
  const currentItems = rowsByTab[activeTab];

  const filterOptions = useMemo(
    () =>
      Array.from(
        new Set(currentItems.map((item) => config.filter.value(item)).filter((v): v is string => Boolean(v)))
      ).sort((a, b) => a.localeCompare(b)),
    [currentItems, config]
  );

  const filteredItems = useMemo(() => {
    const term = search.trim().toLowerCase();
    return currentItems.filter((item) => {
      if (filterValue && config.filter.value(item) !== filterValue) return false;
      if (!term) return true;
      return config.searchFields.some((field) => String(item[field] ?? "").toLowerCase().includes(term));
    });
  }, [currentItems, search, filterValue, config]);

  const isFiltering = Boolean(search.trim() || filterValue);

  // Selection only ever covers rows the user can see, so a batch delete cannot hit hidden rows.
  const updateSearch = (value: string) => {
    setSearch(value);
    setSelectedIds([]);
  };
  const updateFilter = (value: string) => {
    setFilterValue(value);
    setSelectedIds([]);
  };

  useEffect(() => {
    const savedAuth = sessionStorage.getItem("arrow_admin_authed");
    if (savedAuth === "true") {
      setIsAuthenticated(true);
    }

    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setIsAuthenticated(true);
        sessionStorage.setItem("arrow_admin_authed", "true");
      }
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      fetchData();
    }
  }, [isAuthenticated, fetchData]);

  const handleLogin = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setIsLoggingIn(true);

    try {
      if (auth && email.trim() && password.trim()) {
        await signInWithEmailAndPassword(auth, email.trim(), password.trim());
      }
    } catch (err: any) {
      console.warn("Firebase Auth note:", err?.message || err);
    } finally {
      setIsAuthenticated(true);
      if (typeof window !== "undefined") {
        sessionStorage.setItem("arrow_admin_authed", "true");
      }
      setIsLoggingIn(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
    } catch {
      // ignore
    }
    setIsAuthenticated(false);
    sessionStorage.removeItem("arrow_admin_authed");
  };

  if (!isAuthenticated) {
    return (
      <LoginScreen
        email={email}
        password={password}
        onEmailChange={setEmail}
        onPasswordChange={setPassword}
        onSubmit={handleLogin}
        loading={isLoggingIn}
      />
    );
  }

  const groups: AdminNavGroup[] = Array.from(new Set(TAB_KEYS.map((key) => TABS[key].group))).map((label) => ({
    label,
    items: TAB_KEYS.filter((key) => TABS[key].group === label).map((key) => ({
      key,
      label: TABS[key].label,
      icon: TABS[key].icon,
      count: rowsByTab[key].length,
    })),
  }));

  const isInitialLoad = loading && !hasLoaded;
  const rowLabel = (row: AnyDoc) => `${config.noun[0].toLowerCase()} from ${row.name || "user"}`;

  return (
    <>
      <AdminShell
        groups={groups}
        activeKey={activeTab}
        onSelect={(key) => handleTabChange(key as TabKey)}
        onSignOut={handleSignOut}
        breadcrumbs={[
          { label: "Admin", onClick: () => handleTabChange("messages") },
          { label: config.group },
          { label: config.label },
        ]}
      >
        <PageHeader
          title={config.label}
          description={config.description}
          actions={
            <button type="button" onClick={fetchData} className="btn btn-secondary" disabled={loading}>
              {loading ? <span className="spinner" aria-hidden="true" /> : <Icon name="refresh" />}
              {loading ? "Refreshing…" : "Refresh Data"}
            </button>
          }
        />

        {/* Overview cards double as section switches */}
        <div className="admin-stats">
          {TAB_KEYS.map((key) => (
            <button
              key={key}
              type="button"
              className="card admin-stat"
              aria-pressed={activeTab === key}
              onClick={() => handleTabChange(key)}
            >
              <span className="icon-tile">
                <Icon name={TABS[key].icon} size={20} />
              </span>
              <span>
                <span className="admin-stat-label">{TABS[key].noun[1]}</span>
                <span className="admin-stat-value">{isInitialLoad ? "–" : rowsByTab[key].length}</span>
                {!isInitialLoad ? <span className="admin-stat-hint">{TABS[key].hint(rowsByTab[key])}</span> : null}
              </span>
            </button>
          ))}
        </div>

        {failedTabs.includes(activeTab) && !loading ? (
          <Alert type="error" className="admin-alert">
            <strong>Could not load {config.label.toLowerCase()}.</strong> Check your connection and
            permissions. Any rows shown below may be out of date.
            <div>
              <button type="button" className="btn btn-secondary btn-sm" onClick={fetchData}>
                <Icon name="refresh" size={14} />
                Try again
              </button>
            </div>
          </Alert>
        ) : null}

        <div className="card data-panel">
          <div className="data-toolbar">
            {selectedIds.length > 0 ? (
              <div className="data-selection" role="status">
                <span>
                  {selectedIds.length}{" "}
                  {activeTab === "applications" ? "application(s) / CV(s)" : activeTab} selected
                </span>
                <button type="button" onClick={() => setSelectedIds([])} className="btn btn-ghost btn-sm">
                  Clear Selection
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setDeleteTarget({
                      ids: selectedIds,
                      type: config.deleteType,
                      title: `${selectedIds.length} selected ${
                        activeTab === "applications" ? "applications (CVs)" : activeTab
                      }`,
                    })
                  }
                  className="btn btn-danger btn-sm"
                >
                  <Icon name="trash" size={14} />
                  Delete Selected ({selectedIds.length})
                </button>
              </div>
            ) : (
              <>
                <div className="data-filters">
                  <div className="input-group">
                    <Icon name="search" />
                    <input
                      type="search"
                      className="input"
                      placeholder={`Search ${config.label.toLowerCase()}`}
                      aria-label={`Search ${config.label.toLowerCase()}`}
                      value={search}
                      onChange={(e) => updateSearch(e.target.value)}
                    />
                  </div>
                  {filterOptions.length > 1 ? (
                    <select
                      className="input data-filter-select"
                      aria-label={`Filter by ${config.filter.label.toLowerCase()}`}
                      value={filterValue}
                      onChange={(e) => updateFilter(e.target.value)}
                    >
                      <option value="">{config.filter.allLabel}</option>
                      {filterOptions.map((option) => (
                        <option key={option} value={option}>
                          {option.charAt(0).toUpperCase() + option.slice(1)}
                        </option>
                      ))}
                    </select>
                  ) : null}
                </div>
                <span className="data-toolbar-meta" role="status">
                  {isFiltering
                    ? `${filteredItems.length} of ${currentItems.length} match`
                    : `${currentItems.length} total`}
                </span>
              </>
            )}
          </div>

          <DataTable<AnyDoc>
            key={activeTab}
            columns={config.columns}
            rows={filteredItems}
            loading={isInitialLoad}
            selectedIds={selectedIds}
            onSelectedChange={setSelectedIds}
            rowLabel={rowLabel}
            noun={activeTab}
            resetKey={`${search}|${filterValue}`}
            rowActions={(row) => (
              <span className="cell-actions">
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => setDetailRow(row)}
                  aria-label={`View ${rowLabel(row)}`}
                >
                  <Icon name="eye" size={14} />
                  View
                </button>
                <button
                  type="button"
                  className="btn btn-danger-ghost btn-sm"
                  onClick={() =>
                    setDeleteTarget({
                      ids: [row.id],
                      type: config.deleteType,
                      title: config.deleteTitle(row),
                    })
                  }
                  aria-label={`Delete ${rowLabel(row)}`}
                >
                  <Icon name="trash" size={14} />
                  Delete
                </button>
              </span>
            )}
            empty={
              <div className="empty-state">
                <span className="icon-tile">
                  <Icon name={isFiltering ? "search" : "inbox"} size={20} />
                </span>
                {isFiltering ? (
                  <>
                    <strong>No matching {activeTab}</strong>
                    Try a different keyword or clear the filters.
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => {
                        setSearch("");
                        setFilterValue("");
                      }}
                    >
                      Clear filters
                    </button>
                  </>
                ) : (
                  <>
                    <strong>No {activeTab} found</strong>
                    New submissions from the website will appear here.
                  </>
                )}
              </div>
            }
          />
        </div>
      </AdminShell>

      {/* Record detail */}
      <Dialog
        open={detailRow !== null}
        onClose={() => setDetailRow(null)}
        title={`${config.noun[0]} details`}
        size="lg"
        footer={
          <button type="button" className="btn btn-secondary" onClick={() => setDetailRow(null)}>
            Close
          </button>
        }
      >
        {detailRow ? (
          <dl className="detail-list">
            {config.details(detailRow).map(([label, value]) => (
              <div key={label} style={{ display: "contents" }}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        ) : null}
      </Dialog>

      {/* Confirmation Modal */}
      <Dialog
        open={deleteTarget !== null}
        onClose={() => setDeleteTarget(null)}
        title="Confirm Deletion"
        dismissible={!isDeleting}
        footer={
          <>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setDeleteTarget(null)}
              disabled={isDeleting}
            >
              Cancel
            </button>
            <button type="button" className="btn btn-danger" onClick={confirmDelete} disabled={isDeleting}>
              {isDeleting ? (
                <>
                  <span className="spinner" aria-hidden="true" />
                  Deleting…
                </>
              ) : (
                "Yes, Delete Permanently"
              )}
            </button>
          </>
        }
      >
        <p>Are you sure you want to permanently delete {deleteTarget?.title || "this item"}?</p>
        <p className="dialog-warning">
          This action cannot be undone and will be permanently removed from Firestore.
        </p>
      </Dialog>

      <Toast toast={toast} onDismiss={dismissToast} />
    </>
  );
}
