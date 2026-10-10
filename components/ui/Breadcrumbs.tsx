import Link from "next/link";
import Icon from "./Icon";

export interface Crumb {
  label: string;
  href?: string;
  onClick?: () => void;
}

export default function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="breadcrumbs">
        {items.map((crumb, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={crumb.label}>
              {isLast ? (
                <span aria-current="page">{crumb.label}</span>
              ) : crumb.href ? (
                <Link href={crumb.href}>{crumb.label}</Link>
              ) : crumb.onClick ? (
                <button type="button" onClick={crumb.onClick}>
                  {crumb.label}
                </button>
              ) : (
                <span>{crumb.label}</span>
              )}
              {!isLast ? <Icon name="chevronRight" size={14} /> : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
