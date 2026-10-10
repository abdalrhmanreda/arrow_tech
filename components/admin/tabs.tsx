import type { ReactNode } from "react";
import Link from "next/link";
import Icon, { type IconName } from "@/components/ui/Icon";
import type { DataColumn } from "./DataTable";
import type { AnyDoc, DeleteTarget, TabKey, Timestamp } from "./types";

export interface TabFilter {
  label: string;
  /** Text of the "no filter" option, for example "All statuses". */
  allLabel: string;
  /** Value a row is grouped by. Rows returning undefined are treated as having no value. */
  value: (row: AnyDoc) => string | undefined;
}

export interface TabConfig {
  label: string;
  group: string;
  description: string;
  icon: IconName;
  deleteType: DeleteTarget["type"];
  /** Singular and plural nouns used in toasts and confirmations. */
  noun: [string, string];
  searchFields: Array<keyof AnyDoc>;
  filter: TabFilter;
  columns: DataColumn<AnyDoc>[];
  deleteTitle: (row: AnyDoc) => string;
  details: (row: AnyDoc) => Array<[string, ReactNode]>;
  /** Short summary shown on the overview card, derived from the loaded rows. */
  hint: (rows: AnyDoc[]) => string;
}

export const formatTimestamp = (timestamp?: Timestamp) =>
  timestamp
    ? timestamp.toDate().toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" })
    : "N/A";

const timeValue = (timestamp?: Timestamp) => timestamp?.toDate().getTime();
const text = (value?: string) => value?.toLowerCase() || undefined;

const statusVariant = (status: string) => {
  const value = status.toLowerCase();
  if (value === "new") return "badge--info";
  if (value === "pending") return "badge--warning";
  if (value === "responded" || value === "confirmed" || value === "done") return "badge--success";
  return "";
};

const StatusBadge = ({ status }: { status: string }) => (
  <span className={`badge ${statusVariant(status)}`.trim()}>{status}</span>
);

const Person = ({ row }: { row: AnyDoc }) => (
  <>
    <span className="cell-primary">{row.name || "-"}</span>
    {row.email ? <span className="cell-secondary">{row.email}</span> : null}
  </>
);

const ExternalLink = ({ href, children }: { href: string; children: ReactNode }) => (
  <Link href={href} target="_blank" rel="noreferrer" className="text-link text-link--icon">
    {children}
    <Icon name="arrowUpRight" size={14} />
  </Link>
);

const countBy = (rows: AnyDoc[], predicate: (row: AnyDoc) => boolean) => rows.filter(predicate).length;

export const TABS: Record<TabKey, TabConfig> = {
  messages: {
    label: "Messages",
    group: "Inbox",
    description: "Enquiries sent through the website contact form.",
    icon: "mail",
    deleteType: "message",
    noun: ["Message", "Messages"],
    searchFields: ["name", "email", "service", "message", "status"],
    filter: { label: "Status", allLabel: "All statuses", value: (r) => r.status || "new" },
    columns: [
      {
        id: "received",
        header: "Received",
        cell: (r) => <span className="cell-muted">{formatTimestamp(r.timestamp)}</span>,
        sortValue: (r) => timeValue(r.timestamp),
      },
      { id: "from", header: "From", cell: (r) => <Person row={r} />, sortValue: (r) => text(r.name) },
      { id: "service", header: "Service", cell: (r) => r.service || "-", sortValue: (r) => text(r.service) },
      { id: "message", header: "Message", cell: (r) => <span className="cell-clamp">{r.message || "-"}</span> },
      {
        id: "status",
        header: "Status",
        cell: (r) => <StatusBadge status={r.status || "new"} />,
        sortValue: (r) => r.status || "new",
      },
    ],
    deleteTitle: (r) => (r.name ? `message from "${r.name}"` : "this message"),
    details: (r) => [
      ["Received", formatTimestamp(r.timestamp)],
      ["Name", r.name || "-"],
      ["Email", r.email || "-"],
      ["Service", r.service || "-"],
      ["Status", r.status || "new"],
      ["Message", r.message || "-"],
    ],
    hint: (rows) => {
      const unread = countBy(rows, (r) => (r.status || "new") === "new");
      return unread === 1 ? "1 new" : `${unread} new`;
    },
  },
  schedules: {
    label: "Schedules",
    group: "Inbox",
    description: "Consultation requests booked through the schedule form.",
    icon: "calendar",
    deleteType: "schedule",
    noun: ["Schedule", "Schedules"],
    searchFields: ["name", "email", "date", "time", "videoPlatform", "status"],
    filter: { label: "Status", allLabel: "All statuses", value: (r) => r.status || "pending" },
    columns: [
      {
        id: "requested",
        header: "Requested",
        cell: (r) => <span className="cell-muted">{formatTimestamp(r.timestamp)}</span>,
        sortValue: (r) => timeValue(r.timestamp),
      },
      { id: "contact", header: "Contact", cell: (r) => <Person row={r} />, sortValue: (r) => text(r.name) },
      { id: "slot", header: "Scheduled slot", cell: (r) => (r.date ? `${r.date} (${r.time})` : "-") },
      { id: "platform", header: "Platform", cell: (r) => r.videoPlatform || "-", sortValue: (r) => text(r.videoPlatform) },
      {
        id: "status",
        header: "Status",
        cell: (r) => <StatusBadge status={r.status || "pending"} />,
        sortValue: (r) => r.status || "pending",
      },
    ],
    deleteTitle: (r) => (r.name ? `schedule for "${r.name}"` : "this schedule"),
    details: (r) => [
      ["Requested", formatTimestamp(r.timestamp)],
      ["Name", r.name || "-"],
      ["Email", r.email || "-"],
      ["Date", r.date || "-"],
      ["Time", r.time || "-"],
      ["Platform", r.videoPlatform || "-"],
      ["Status", r.status || "pending"],
    ],
    hint: (rows) => `${countBy(rows, (r) => (r.status || "pending") === "pending")} pending`,
  },
  applications: {
    label: "Job Applications",
    group: "HR Management",
    description: "Candidates who applied through the careers page.",
    icon: "briefcase",
    deleteType: "application",
    noun: ["Application (CV)", "Applications (CVs)"],
    searchFields: ["name", "email", "position", "experience"],
    filter: { label: "Position", allLabel: "All positions", value: (r) => r.position },
    columns: [
      {
        id: "applied",
        header: "Applied",
        cell: (r) => <span className="cell-muted">{formatTimestamp(r.timestamp)}</span>,
        sortValue: (r) => timeValue(r.timestamp),
      },
      { id: "candidate", header: "Candidate", cell: (r) => <Person row={r} />, sortValue: (r) => text(r.name) },
      { id: "position", header: "Position", cell: (r) => r.position || "-", sortValue: (r) => text(r.position) },
      { id: "experience", header: "Experience", cell: (r) => r.experience || "-", sortValue: (r) => text(r.experience) },
      {
        id: "links",
        header: "CV / Links",
        cell: (r) => (
          <>
            {r.cvLink ? <ExternalLink href={r.cvLink}>View CV</ExternalLink> : "-"}
            {r.portfolioLink ? (
              <span className="cell-secondary">
                <ExternalLink href={r.portfolioLink}>Portfolio</ExternalLink>
              </span>
            ) : null}
          </>
        ),
      },
    ],
    deleteTitle: (r) => (r.name ? `CV & application from "${r.name}"` : "this application"),
    details: (r) => [
      ["Applied", formatTimestamp(r.timestamp)],
      ["Name", r.name || "-"],
      ["Email", r.email || "-"],
      ["Phone", r.phone || "-"],
      ["Position", r.position || "-"],
      ["Experience", r.experience || "-"],
      ["CV", r.cvLink ? <ExternalLink href={r.cvLink}>{r.cvLink}</ExternalLink> : "-"],
      ["Portfolio", r.portfolioLink ? <ExternalLink href={r.portfolioLink}>{r.portfolioLink}</ExternalLink> : "-"],
    ],
    hint: (rows) => {
      const positions = new Set(rows.map((r) => r.position).filter(Boolean)).size;
      return positions === 1 ? "1 position" : `${positions} positions`;
    },
  },
};

export const TAB_KEYS = Object.keys(TABS) as TabKey[];
