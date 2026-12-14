import type { ReactNode } from "react";

interface CatalogLayoutProps {
  sidebar: ReactNode;
  children: ReactNode;
}

/** Filters on the left (stacked on top on small screens), results on the right. */
export function CatalogLayout({ sidebar, children }: CatalogLayoutProps) {
  return (
    <div className="grid gap-8 lg:grid-cols-[14rem_1fr]">
      <aside aria-label="Product filters">{sidebar}</aside>
      <section aria-label="Products">{children}</section>
    </div>
  );
}
