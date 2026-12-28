import { PageLayout, SharedLayout } from "./quartz/cfg"
import * as Component from "./quartz/components"

// components shared across all pages
export const sharedPageComponents: SharedLayout = {
  head: Component.Head(),
  header: [],
  afterBody: [],
  footer: Component.Footer({
    links: {
      Discord: "https://discord.gg/EtvTQUtacV",
    },
  }),
}

// Full-width top bar (rendered in the "left sidebar" slot, which the grid in
// quartz/styles/variables.scss stretches across the top): site title, sections, search, toggles.
const topBar = [
  Component.PageTitle(),
  Component.SectionNav({
    sections: ["Character Creation", "Races", "Classes", "Perks", "Skills", "Feats", "Magic", "Items", "Rules"],
  }),
  Component.Flex({
    components: [
      { Component: Component.PagefindSearch(), grow: true },
      { Component: Component.Darkmode() },
      { Component: Component.ReaderMode() },
    ],
    gap: "0.75rem",
  }),
]

const beforeBody = [
  Component.ConditionalRender({
    component: Component.Breadcrumbs(),
    condition: (page) => page.fileData.slug !== "index",
  }),
  Component.ArticleTitle(),
]
const right = [Component.DesktopOnly(Component.TableOfContents())]

export const defaultContentPageLayout: PageLayout = { beforeBody, left: topBar, right }

// folder pages carry real text here (classes, races, feat lists), so they get the contents too
export const defaultListPageLayout: PageLayout = { beforeBody, left: topBar, right }
