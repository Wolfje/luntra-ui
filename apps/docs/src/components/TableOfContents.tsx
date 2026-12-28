import { AnchorProvider, type TOCItemType, useActiveAnchor } from 'fumadocs-core/toc'

/** The headings on this page. It marks the one that is in view. */
export const TableOfContents = ({ items }: { items: TOCItemType[] }) => {
  if (items.length === 0) return null
  return (
    <AnchorProvider toc={items} single>
      <nav aria-labelledby="on-this-page" className="text-ui">
        <h2 id="on-this-page" className="font-semibold text-ink text-ui">
          On this page
        </h2>
        <Headings items={items} />
      </nav>
    </AnchorProvider>
  )
}

const Headings = ({ items }: { items: TOCItemType[] }) => {
  const active = useActiveAnchor()
  return (
    <ul className="mt-3 grid gap-1 border-line border-l">
      {items.map((item) => (
        <li key={item.url}>
          <a
            href={item.url}
            aria-current={item.url === `#${active}` ? 'location' : undefined}
            className={`-ml-px block rounded-r-tag border-transparent border-l py-1 pr-2 text-ink-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-focus aria-[current=location]:border-primary-edge aria-[current=location]:text-primary-ink ${item.depth > 2 ? 'pl-7' : 'pl-4'}`}
          >
            {item.title}
          </a>
        </li>
      ))}
    </ul>
  )
}
