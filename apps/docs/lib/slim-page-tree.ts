import { flattenTree, getPageTreeRoots, type Item, type Node, type Root } from "fumadocs-core/page-tree";

type FooterItem = Pick<Item, "name" | "url" | "description">;

function slimPage({ description: _description, ...page }: Item): Item {
  return page;
}

function slimNode(node: Node): Node {
  if (node.type === "page") return slimPage(node);
  if (node.type !== "folder") return node;
  return { ...node, ...(node.index && { index: slimPage(node.index) }), children: node.children.map(slimNode) };
}

/** The page tree without page descriptions: every docs page embeds this tree, and only the footer shows them. */
export function slimPageTree(tree: Root): Root {
  return { ...tree, ...(tree.fallback && { fallback: slimPageTree(tree.fallback) }), children: tree.children.map(slimNode) };
}

function footerItem(page: Item | undefined): FooterItem | undefined {
  return page && { name: page.name, url: page.url, description: page.description };
}

/** Previous and next page with their descriptions, the list the stock footer builds from the innermost root of the full tree. */
export function footerItems(tree: Root, url: string): { previous?: FooterItem; next?: FooterItem } {
  for (const root of getPageTreeRoots(tree)) {
    const pages = flattenTree(root.children).filter((page) => !page.external);
    const index = pages.findIndex((page) => page.url === url);
    if (index !== -1) return { previous: footerItem(pages[index - 1]), next: footerItem(pages[index + 1]) };
    // a root folder"s own index page is outside its children, so the stock footer shows nothing
    if (root.type === "folder" && root.index?.url === url) return {};
  }
  return {};
}
