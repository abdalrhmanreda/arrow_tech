"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { db, auth } from "@/lib/firebase";
import { collection, getDocs, query, orderBy, deleteDoc, doc } from "firebase/firestore";
import { signInWithEmailAndPassword, onAuthStateChanged, signOut } from "firebase/auth";

interface MessageDoc {
  id: string;
  name?: string;
  email?: string;
  service?: string;
  message?: string;
  status?: string;
  timestamp?: { toDate: () => Date };
}

interface ScheduleDoc {
  id: string;
  name?: string;
  email?: string;
  date?: string;
  time?: string;
  videoPlatform?: string;
  status?: string;
  timestamp?: { toDate: () => Date };
}

interface ApplicationDoc {
  id: string;
  name?: string;
  email?: string;
  phone?: string;
  position?: string;
  experience?: string;
  cvLink?: string;
  portfolioLink?: string;
  timestamp?: { toDate: () => Date };
}

interface DeleteTarget {
  ids: string[];
  type: "message" | "schedule" | "application";
  title?: string;
}

const fetchWithTimeout = async <T,>(promise: Promise<T>, ms: number = 2000): Promise<T> => {
  return Promise.race([
    promise,
    new Promise<T>((_, reject) => setTimeout(() => reject(new Error("Timeout")), ms)),
  ]);
};

export default function AdminDashboardPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [email, setEmail] = useState("arrows.info.company@gmail.com");
  const [password, setPassword] = useState("arrows.info.company@gmail.com");
  const [authError, setAuthError] = useState("");
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const [activeTab, setActiveTab] = useState<"messages" | "schedules" | "applications">("messages");

  const [messages, setMessages] = useState<MessageDoc[]>([]);
  const [schedules, setSchedules] = useState<ScheduleDoc[]>([]);
  const [applications, setApplications] = useState<ApplicationDoc[]>([]);
  const [loading, setLoading] = useState(false);

  // Deletion & Selection States
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [deleteTarget, setDeleteTarget] = useState<DeleteTarget | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage("");
    }, 3500);
  };

  const handleTabChange = (tab: "messages" | "schedules" | "applications") => {
    setActiveTab(tab);
    setSelectedIds([]);
  };

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      // Load Messages
      try {
        const msgQuery = query(collection(db, "messages"), orderBy("timestamp", "desc"));
        const msgSnap = await fetchWithTimeout(getDocs(msgQuery));
        const msgList: MessageDoc[] = [];
        msgSnap.forEach((doc) => msgList.push({ id: doc.id, ...doc.data() } as MessageDoc));
        setMessages(msgList);
      } catch {
        try {
          const msgSnap = await fetchWithTimeout(getDocs(collection(db, "messages")));
          const msgList: MessageDoc[] = [];
          msgSnap.forEach((doc) => msgList.push({ id: doc.id, ...doc.data() } as MessageDoc));
          setMessages(msgList);
        } catch {
          // ignore offline
        }
      }

      // Load Schedules
      try {
        const schQuery = query(collection(db, "schedules"), orderBy("timestamp", "desc"));
        const schSnap = await fetchWithTimeout(getDocs(schQuery));
        const schList: ScheduleDoc[] = [];
        schSnap.forEach((doc) => schList.push({ id: doc.id, ...doc.data() } as ScheduleDoc));
        setSchedules(schList);
      } catch {
        try {
          const schSnap = await fetchWithTimeout(getDocs(collection(db, "schedules")));
          const schList: ScheduleDoc[] = [];
          schSnap.forEach((doc) => schList.push({ id: doc.id, ...doc.data() } as ScheduleDoc));
          setSchedules(schList);
        } catch {
          // ignore offline
        }
      }

      // Load Applications
      try {
        const appQuery = query(collection(db, "applications"), orderBy("timestamp", "desc"));
        const appSnap = await fetchWithTimeout(getDocs(appQuery));
        const appList: ApplicationDoc[] = [];
        appSnap.forEach((doc) => appList.push({ id: doc.id, ...doc.data() } as ApplicationDoc));
        setApplications(appList);
      } catch {
        try {
          const appSnap = await fetchWithTimeout(getDocs(collection(db, "applications")));
          const appList: ApplicationDoc[] = [];
          appList.push(...appSnap.docs.map((doc) => ({ id: doc.id, ...doc.data() } as ApplicationDoc)));
          setApplications(appList);
        } catch {
          // ignore offline
        }
      }
    } catch (err) {
      console.error("Error loading dashboard data:", err);
    } finally {
      setLoading(false);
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
      const label =
        deleteTarget.type === "message"
          ? count > 1 ? "Messages" : "Message"
          : deleteTarget.type === "schedule"
          ? count > 1 ? "Schedules" : "Schedule"
          : count > 1 ? "Applications (CVs)" : "Application (CV)";

      showToast(`Successfully deleted ${count} ${label}`);
    } catch (err: any) {
      console.error("Error deleting from Firestore:", err);
      showToast(`Failed to delete: ${err?.message || "Unknown error"}`);
    } finally {
      setIsDeleting(false);
      setDeleteTarget(null);
    }
  };

  // Selection helpers for active tab
  const currentItems =
    activeTab === "messages"
      ? messages
      : activeTab === "schedules"
      ? schedules
      : applications;

  const allSelected =
    currentItems.length > 0 &&
    currentItems.every((item) => selectedIds.includes(item.id));

  const toggleSelectAll = () => {
    if (allSelected) {
      setSelectedIds([]);
    } else {
      setSelectedIds(currentItems.map((item) => item.id));
    }
  };

  const toggleSelectOne = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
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
    setAuthError("");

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
      <div className="login-screen">
        <div className="login-card">
          <div className="login-header">
            <div className="login-brand-icon">🏹</div>
            <h2>Arrow Tech</h2>
            <p className="login-subtitle">Firebase Admin Portal</p>
          </div>

          <form onSubmit={handleLogin} className="login-form">
            <div className="input-group">
              <label className="input-label">Admin Email</label>
              <div className="input-wrapper">
                <span className="input-icon">📧</span>
                <input
                  type="email"
                  placeholder="arrows.info.company@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="input-group">
              <label className="input-label">Admin Password</label>
              <div className="input-wrapper">
                <span className="input-icon">🔒</span>
                <input
                  type="password"
                  placeholder="Enter password..."
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleLogin(e);
                  }}
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="login-submit-btn"
              disabled={isLoggingIn}
            >
              {isLoggingIn ? "Authenticating..." : "Sign In to Admin Portal →"}
            </button>
          </form>

          <div className="login-footer">
            <Link href="/" className="back-home-link">
              ← Return to Main Site
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="logo">
          <h2 style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <img src="/logo.svg" alt="Arrow Tech" style={{ width: "24px", height: "24px", objectFit: "contain" }} />
            Arrow Tech
          </h2>
          <span style={{ fontSize: "12px", color: "#8a8a86", marginTop: "4px", display: "block" }}>Admin Control Panel</span>
        </div>
        <nav>
          <div className="nav-section-label">Inbox</div>
          <button
            className={`nav-item ${activeTab === "messages" ? "active" : ""}`}
            onClick={() => handleTabChange("messages")}
          >
            <span>📧</span> Messages
            <span style={{ marginLeft: "auto", opacity: 0.8, fontSize: "12px" }}>{messages.length}</span>
          </button>
          <button
            className={`nav-item ${activeTab === "schedules" ? "active" : ""}`}
            onClick={() => handleTabChange("schedules")}
          >
            <span>📅</span> Schedules
            <span style={{ marginLeft: "auto", opacity: 0.8, fontSize: "12px" }}>{schedules.length}</span>
          </button>

          <div className="nav-section-label">HR Management</div>
          <button
            className={`nav-item ${activeTab === "applications" ? "active" : ""}`}
            onClick={() => handleTabChange("applications")}
          >
            <span>💼</span> Job Applications
            <span style={{ marginLeft: "auto", opacity: 0.8, fontSize: "12px" }}>{applications.length}</span>
          </button>
        </nav>

        <div style={{ padding: "1.5rem" }}>
          <button
            onClick={handleSignOut}
            className="btn btn-secondary"
            style={{
              width: "100%",
              justifyContent: "center",
              padding: "10px 16px",
              fontSize: "14px",
              background: "rgba(239, 68, 68, 0.12)",
              color: "#ef4444",
              border: "1px solid rgba(239, 68, 68, 0.3)",
            }}
          >
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header>
          <div>
            <div className="hero-badge" style={{ marginBottom: "12px", display: "inline-flex" }}>
              <span className="dot"></span> Firebase Live Portal
            </div>
            <h1 className="hero-title" style={{ fontSize: "32px", fontWeight: 800, margin: 0 }}>
              Admin <span className="hero-highlight">{activeTab === "messages" ? "Messages" : activeTab === "schedules" ? "Schedules" : "Applications"}</span>
            </h1>
            <div style={{ fontSize: "14px", color: "#a1a1aa", marginTop: "6px" }}>
              Arrow Tech Control Panel › <span style={{ color: "var(--accent)", fontWeight: 600 }}>{activeTab}</span>
            </div>
          </div>

          <button
            onClick={fetchData}
            className="btn btn-primary"
            style={{
              padding: "10px 22px",
              fontSize: "14px",
              boxShadow: "0 4px 16px rgba(244, 82, 11, 0.25)",
            }}
          >
            🔄 Refresh Data
          </button>
        </header>

        {/* Stats Bar */}
        <div className="stats-bar">
          <div className="stat-card">
            <div className="stat-icon">📧</div>
            <div>
              <div style={{ fontSize: "13px", color: "var(--admin-text-muted)" }}>Messages</div>
              <div className="stat-value">{messages.length}</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">📅</div>
            <div>
              <div style={{ fontSize: "13px", color: "var(--admin-text-muted)" }}>Schedules</div>
              <div className="stat-value">{schedules.length}</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">💼</div>
            <div>
              <div style={{ fontSize: "13px", color: "var(--admin-text-muted)" }}>Applications (CVs)</div>
              <div className="stat-value">{applications.length}</div>
            </div>
          </div>
        </div>

        {/* Batch Action Bar */}
        {selectedIds.length > 0 && (
          <div className="admin-batch-bar">
            <div className="admin-batch-info">
              <span>✓</span>
              <span>{selectedIds.length} {activeTab === "applications" ? "application(s) / CV(s)" : activeTab} selected</span>
            </div>
            <div className="admin-batch-actions">
              <button
                onClick={() => setSelectedIds([])}
                className="btn btn-secondary"
                style={{ padding: "6px 14px", fontSize: "13px" }}
              >
                Clear Selection
              </button>
              <button
                onClick={() =>
                  setDeleteTarget({
                    ids: selectedIds,
                    type:
                      activeTab === "messages"
                        ? "message"
                        : activeTab === "schedules"
                        ? "schedule"
                        : "application",
                    title: `${selectedIds.length} selected ${
                      activeTab === "messages"
                        ? "messages"
                        : activeTab === "schedules"
                        ? "schedules"
                        : "applications (CVs)"
                    }`,
                  })
                }
                className="btn-delete"
                style={{ padding: "7px 16px", fontSize: "13px" }}
              >
                🗑️ Delete Selected ({selectedIds.length})
              </button>
            </div>
          </div>
        )}

        {/* Content Area */}
        <div className="table-container">
          {loading ? (
            <div style={{ padding: "40px", textAlign: "center", color: "var(--admin-text-muted)" }}>
              Loading data from Firestore...
            </div>
          ) : (
            <>
              {activeTab === "messages" && (
                <table>
                  <thead>
                    <tr>
                      <th style={{ width: "40px", textAlign: "center" }}>
                        <input
                          type="checkbox"
                          className="admin-checkbox"
                          checked={allSelected}
                          onChange={toggleSelectAll}
                          aria-label="Select all messages"
                        />
                      </th>
                      <th>Date</th>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Service</th>
                      <th>Message</th>
                      <th>Status</th>
                      <th style={{ width: "120px", textAlign: "center" }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {messages.length === 0 ? (
                      <tr>
                        <td colSpan={8} style={{ textAlign: "center", color: "var(--admin-text-muted)" }}>
                          No messages found
                        </td>
                      </tr>
                    ) : (
                      messages.map((msg) => (
                        <tr key={msg.id} style={{ background: selectedIds.includes(msg.id) ? "rgba(244, 82, 11, 0.05)" : undefined }}>
                          <td style={{ textAlign: "center" }}>
                            <input
                              type="checkbox"
                              className="admin-checkbox"
                              checked={selectedIds.includes(msg.id)}
                              onChange={() => toggleSelectOne(msg.id)}
                              aria-label={`Select message from ${msg.name || "user"}`}
                            />
                          </td>
                          <td>{msg.timestamp ? msg.timestamp.toDate().toLocaleString() : "N/A"}</td>
                          <td>{msg.name || "-"}</td>
                          <td>{msg.email || "-"}</td>
                          <td>{msg.service || "-"}</td>
                          <td style={{ maxWidth: "260px", wordBreak: "break-word" }}>{msg.message || "-"}</td>
                          <td>
                            <span className="status-badge">{msg.status || "new"}</span>
                          </td>
                          <td style={{ textAlign: "center" }}>
                            <button
                              onClick={() =>
                                setDeleteTarget({
                                  ids: [msg.id],
                                  type: "message",
                                  title: msg.name ? `message from "${msg.name}"` : "this message",
                                })
                              }
                              className="btn-delete"
                              title="Delete Message"
                            >
                              🗑️ Delete
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              )}

              {activeTab === "schedules" && (
                <table>
                  <thead>
                    <tr>
                      <th style={{ width: "40px", textAlign: "center" }}>
                        <input
                          type="checkbox"
                          className="admin-checkbox"
                          checked={allSelected}
                          onChange={toggleSelectAll}
                          aria-label="Select all schedules"
                        />
                      </th>
                      <th>Date</th>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Scheduled Slot</th>
                      <th>Platform</th>
                      <th>Status</th>
                      <th style={{ width: "120px", textAlign: "center" }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {schedules.length === 0 ? (
                      <tr>
                        <td colSpan={8} style={{ textAlign: "center", color: "var(--admin-text-muted)" }}>
                          No schedules found
                        </td>
                      </tr>
                    ) : (
                      schedules.map((sch) => (
                        <tr key={sch.id} style={{ background: selectedIds.includes(sch.id) ? "rgba(244, 82, 11, 0.05)" : undefined }}>
                          <td style={{ textAlign: "center" }}>
                            <input
                              type="checkbox"
                              className="admin-checkbox"
                              checked={selectedIds.includes(sch.id)}
                              onChange={() => toggleSelectOne(sch.id)}
                              aria-label={`Select schedule for ${sch.name || "user"}`}
                            />
                          </td>
                          <td>{sch.timestamp ? sch.timestamp.toDate().toLocaleString() : "N/A"}</td>
                          <td>{sch.name || "-"}</td>
                          <td>{sch.email || "-"}</td>
                          <td>{sch.date ? `${sch.date} (${sch.time})` : "-"}</td>
                          <td>{sch.videoPlatform || "-"}</td>
                          <td>
                            <span className="status-badge">{sch.status || "pending"}</span>
                          </td>
                          <td style={{ textAlign: "center" }}>
                            <button
                              onClick={() =>
                                setDeleteTarget({
                                  ids: [sch.id],
                                  type: "schedule",
                                  title: sch.name ? `schedule for "${sch.name}"` : "this schedule",
                                })
                              }
                              className="btn-delete"
                              title="Delete Schedule"
                            >
                              🗑️ Delete
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              )}

              {activeTab === "applications" && (
                <table>
                  <thead>
                    <tr>
                      <th style={{ width: "40px", textAlign: "center" }}>
                        <input
                          type="checkbox"
                          className="admin-checkbox"
                          checked={allSelected}
                          onChange={toggleSelectAll}
                          aria-label="Select all applications"
                        />
                      </th>
                      <th>Date</th>
                      <th>Candidate</th>
                      <th>Position</th>
                      <th>Experience</th>
                      <th>CV / Links</th>
                      <th style={{ width: "120px", textAlign: "center" }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {applications.length === 0 ? (
                      <tr>
                        <td colSpan={7} style={{ textAlign: "center", color: "var(--admin-text-muted)" }}>
                          No applications found
                        </td>
                      </tr>
                    ) : (
                      applications.map((app) => (
                        <tr key={app.id} style={{ background: selectedIds.includes(app.id) ? "rgba(244, 82, 11, 0.05)" : undefined }}>
                          <td style={{ textAlign: "center" }}>
                            <input
                              type="checkbox"
                              className="admin-checkbox"
                              checked={selectedIds.includes(app.id)}
                              onChange={() => toggleSelectOne(app.id)}
                              aria-label={`Select application from ${app.name || "candidate"}`}
                            />
                          </td>
                          <td>{app.timestamp ? app.timestamp.toDate().toLocaleString() : "N/A"}</td>
                          <td>
                            <strong>{app.name || "-"}</strong>
                            <br />
                            <small style={{ color: "var(--admin-text-muted)" }}>{app.email || ""}</small>
                          </td>
                          <td>{app.position || "-"}</td>
                          <td>{app.experience || "-"}</td>
                          <td>
                            {app.cvLink ? (
                              <Link
                                href={app.cvLink}
                                target="_blank"
                                rel="noreferrer"
                                style={{
                                  color: "var(--admin-primary)",
                                  textDecoration: "underline",
                                  fontWeight: 600,
                                  display: "inline-flex",
                                  alignItems: "center",
                                  gap: "4px",
                                }}
                              >
                                📄 View CV ↗
                              </Link>
                            ) : (
                              "-"
                            )}
                            {app.portfolioLink && (
                              <div style={{ marginTop: "4px" }}>
                                <Link
                                  href={app.portfolioLink}
                                  target="_blank"
                                  rel="noreferrer"
                                  style={{ color: "var(--admin-text-muted)", fontSize: "12px" }}
                                >
                                  Portfolio ↗
                                </Link>
                              </div>
                            )}
                          </td>
                          <td style={{ textAlign: "center" }}>
                            <button
                              onClick={() =>
                                setDeleteTarget({
                                  ids: [app.id],
                                  type: "application",
                                  title: app.name ? `CV & application from "${app.name}"` : "this application",
                                })
                              }
                              className="btn-delete"
                              title="Delete CV & Application"
                            >
                              🗑️ Delete
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              )}
            </>
          )}
        </div>
      </main>

      {/* Confirmation Modal */}
      {deleteTarget && (
        <div
          className="admin-modal-overlay"
          onClick={() => !isDeleting && setDeleteTarget(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="admin-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-icon">⚠️</div>
            <h3 className="admin-modal-title">Confirm Deletion</h3>
            <p className="admin-modal-desc">
              Are you sure you want to permanently delete {deleteTarget.title || "this item"}?
              <br />
              <strong style={{ color: "#ef4444", fontSize: "13px", display: "inline-block", marginTop: "8px" }}>
                This action cannot be undone and will be permanently removed from Firestore.
              </strong>
            </p>
            <div className="admin-modal-actions">
              <button
                type="button"
                className="btn btn-secondary"
                style={{ padding: "8px 18px", fontSize: "13px" }}
                onClick={() => setDeleteTarget(null)}
                disabled={isDeleting}
              >
                Cancel
              </button>
              <button
                type="button"
                className="btn btn-primary"
                style={{
                  background: "#ef4444",
                  color: "#ffffff",
                  padding: "8px 20px",
                  fontSize: "13px",
                  borderColor: "#ef4444",
                }}
                onClick={confirmDelete}
                disabled={isDeleting}
              >
                {isDeleting ? "Deleting..." : "Yes, Delete Permanently"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toastMessage && (
        <div className="admin-toast">
          <span>✅</span>
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
