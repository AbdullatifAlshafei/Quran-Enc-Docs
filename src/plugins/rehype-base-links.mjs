// Prefixes the site's base path to root-relative links in the pages.
//
// The pages link to each other as `/reference/hadeeths/`, so they read the
// same wherever the site is served. Starlight adds the base path to its own
// sidebar and favicon, but not to links written in Markdown or passed to
// components (<LinkCard href="/...">). Under GitHub Pages the site lives at
// /<repo>/, so this rewrites `/x` to `/<repo>/x` at build.
// With no base (`/`), it changes nothing.

export function withBase(base, href) {
  const prefix = base.replace(/\/$/, '');
  if (!prefix || typeof href !== 'string') return href;
  // Root-relative only: not `//host`, not already under the base.
  if (!href.startsWith('/') || href.startsWith('//')) return href;
  if (href === prefix || href.startsWith(prefix + '/')) return href;
  return prefix + href;
}

export default function rehypeBaseLinks({ base = '/' } = {}) {
  const visit = (node) => {
    // <a href> from Markdown links.
    if (node.type === 'element' && node.tagName === 'a' && node.properties) {
      node.properties.href = withBase(base, node.properties.href);
    }
    // href="..." on components in MDX pages (LinkCard).
    if ((node.type === 'mdxJsxFlowElement' || node.type === 'mdxJsxTextElement') && node.attributes) {
      for (const attr of node.attributes) {
        if (attr.type === 'mdxJsxAttribute' && attr.name === 'href') attr.value = withBase(base, attr.value);
      }
    }
    if (node.children) node.children.forEach(visit);
  };
  return (tree) => visit(tree);
}
