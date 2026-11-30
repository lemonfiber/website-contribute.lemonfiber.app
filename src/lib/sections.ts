import type { StarlightUserConfig } from "@astrojs/starlight/types";

import * as m from "../paraglide/messages.js";

type Sidebar = NonNullable<StarlightUserConfig["sidebar"]>;
type Item = Exclude<Sidebar[number], string>;

const page = (label: string, link: string): Item => ({ label, link });

const group = (label: string, directory: string, collapsed = true): Item => ({
  label,
  collapsed,
  items: [{ autogenerate: { directory } }],
});

/** The sidebar, in reading order. */
export const sections: Sidebar = [
  page(m.nav_start(), "/"),
  group(m.nav_community(), "community", false),
  group(m.nav_repos(), "repos"),
  group(m.nav_architecture(), "architecture"),
  group(m.nav_brand(), "brand"),
];
