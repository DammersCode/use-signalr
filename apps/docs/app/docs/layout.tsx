import { DocsLayout } from "fumadocs-ui/layouts/docs";
import type { ReactNode } from "react";
import { baseOptions } from "@/lib/layout.shared";
import { source } from "@/lib/source";
import { slimPageTree } from "@/lib/slim-page-tree";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <DocsLayout
      tree={slimPageTree(source.getPageTree())}
      {...baseOptions()}
      sidebar={{
        // each prefetched link reads one prerendered page, and the sidebar shows dozens of links
        prefetch: false,
        footer: (
          <a key="llms" href="/llms.txt" className="text-xs text-fd-muted-foreground hover:text-fd-foreground">
            llms.txt
          </a>
        ),
      }}
    >
      {children}
    </DocsLayout>
  );
}
