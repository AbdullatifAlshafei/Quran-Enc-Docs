/// <reference types="@astrojs/starlight/locals" />
// The hero buttons on the two home pages link from frontmatter
// (`link: /getting-started/`), which the Markdown plugin never sees. Prefix
// the site's base path to them here, as rehype-base-links does for the pages.
import { defineRouteMiddleware } from '@astrojs/starlight/route-data';
import { withBase } from './plugins/rehype-base-links.mjs';

export const onRequest = defineRouteMiddleware((context) => {
  const actions = context.locals.starlightRoute.entry.data.hero?.actions;
  if (!actions) return;
  for (const action of actions) action.link = withBase(import.meta.env.BASE_URL, action.link);
});
