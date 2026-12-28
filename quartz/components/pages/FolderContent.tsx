import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "../types"

import style from "../styles/listPage.scss"
import { Root } from "hast"
import { htmlToJsx } from "../../util/jsx"
import { resolveRelative } from "../../util/path"
import { QuartzPluginData } from "../../plugins/vfile"
import { ComponentChildren } from "preact"
import { trieFromAllFiles } from "../../util/ctx"

const title = (page: QuartzPluginData) => page.frontmatter?.title ?? ""

// A folder's page: its own text, then links to what's directly inside it.
export default (() => {
  const FolderContent: QuartzComponent = (props: QuartzComponentProps) => {
    const { tree, fileData, allFiles } = props

    const trie = (props.ctx.trie ??= trieFromAllFiles(allFiles))
    const folder = trie.findNode(fileData.slug!.split("/"))
    if (!folder) {
      return null
    }

    const inside: QuartzPluginData[] = folder.children
      // a folder without a page of its own has no data, only a name
      .map((node) => node.data ?? { slug: node.slug, frontmatter: { title: node.displayName, tags: [] } })
      .sort((a, b) => title(a).localeCompare(title(b), undefined, { numeric: true }))
    // `listing: false`: the page's text already links to everything in the folder
    const showListing = fileData.frontmatter?.listing !== false && inside.length > 0

    const content = (
      (tree as Root).children.length === 0
        ? fileData.description
        : htmlToJsx(fileData.filePath!, tree)
    ) as ComponentChildren

    return (
      <div class="popover-hint">
        <article>{content}</article>
        {showListing && (
          <ul class="page-listing">
            {inside.map((page) => (
              <li>
                <a href={resolveRelative(fileData.slug!, page.slug!)} class="internal">
                  {title(page)}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    )
  }

  FolderContent.css = style
  return FolderContent
}) satisfies QuartzComponentConstructor
