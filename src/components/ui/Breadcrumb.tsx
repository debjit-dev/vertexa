import Link from "next/link";
import { Fragment } from "react";
import { getBreadcrumbSchema, type BreadcrumbItem } from "@/lib/seo";
import { JsonLd } from "./JsonLd";

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <>
      <JsonLd data={getBreadcrumbSchema(items)} />
      <nav className="breadcrumb" aria-label="Breadcrumb">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <Fragment key={item.label}>
              {idx > 0 && <span aria-hidden="true">/</span>}
              {item.href && !isLast ? (
                <Link href={item.href}>{item.label}</Link>
              ) : (
                <span aria-current={isLast ? "page" : undefined}>{item.label}</span>
              )}
            </Fragment>
          );
        })}
      </nav>
    </>
  );
}
