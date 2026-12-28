import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { classNames } from "../util/lang"
import { FullSlug, resolveRelative } from "../util/path"

// Links to the wiki's top-level sections, in the order given.
export default ((opts?: { sections: string[] }) => {
  const SectionNav: QuartzComponent = ({ fileData, displayClass }: QuartzComponentProps) => {
    const current = fileData.slug!.split("/")[0]
    return (
      <nav class={classNames(displayClass, "section-nav")} aria-label="Sections">
        {(opts?.sections ?? []).map((name) => {
          const folder = name.replace(/\s/g, "-")
          return (
            <a
              href={resolveRelative(fileData.slug!, `${folder}/index` as FullSlug)}
              aria-current={folder === current ? "true" : undefined}
            >
              {name}
            </a>
          )
        })}
      </nav>
    )
  }
  return SectionNav
}) satisfies QuartzComponentConstructor
