import { Link } from '@tanstack/react-router'
import { type SearchResultRecord, useStaticSearch } from 'fumadocs-core/search/client'
import { SearchIcon, X } from 'lucide-react'
import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
  DialogTrigger,
  Field,
  FieldLabel,
  Input,
  Kbd,
  KbdGroup,
} from 'luntra-ui'
import { type KeyboardEvent, useEffect, useRef, useState, useSyncExternalStore } from 'react'

type Node =
  SearchResultRecord['hastContent'] | SearchResultRecord['hastContent']['children'][number]

const textOf = (node: Node): string => {
  if (node.type === 'text') return node.value
  return 'children' in node ? node.children.map(textOf).join('') : ''
}

const noChanges = () => () => {}

/** The page is built without knowing the reader's computer, so it starts with Ctrl. */
const useIsMac = () =>
  useSyncExternalStore(
    noChanges,
    () => /Mac|iPhone|iPad/.test(navigator.platform),
    () => false,
  )

/** The search button. Control or Command with K opens it from anywhere. */
export const Search = () => {
  const [open, setOpen] = useState(false)
  const isMac = useIsMac()

  useEffect(() => {
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key.toLowerCase() !== 'k' || !(event.ctrlKey || event.metaKey)) return
      if (event.shiftKey || event.altKey) return
      event.preventDefault()
      setOpen(true)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        aria-keyshortcuts="Control+K Meta+K"
        render={
          <Button
            variant="outline"
            className="max-md:border-transparent max-md:bg-transparent max-md:px-3"
          />
        }
      >
        <SearchIcon aria-hidden="true" />
        <span className="max-md:sr-only">Search docs</span>
        {/* The button's aria-keyshortcuts tells screen readers. */}
        <KbdGroup aria-hidden="true" className="max-md:hidden">
          <Kbd>{isMac ? '⌘' : 'Ctrl'}</Kbd>
          <Kbd>K</Kbd>
        </KbdGroup>
      </DialogTrigger>
      <DialogContent className="relative flex max-w-xl flex-col overflow-hidden md:h-120">
        <DialogTitle>Search docs</DialogTitle>
        <SearchPanel onPick={() => setOpen(false)} />
        <DialogClose
          aria-label="Close search"
          render={<Button variant="ghost" size="icon" className="absolute top-4 right-4" />}
        >
          <X aria-hidden="true" />
        </DialogClose>
      </DialogContent>
    </Dialog>
  )
}

const SearchPanel = ({ onPick }: { onPick: () => void }) => {
  const { search, onSearchChange, data, isLoading, error } = useStaticSearch({
    from: `${import.meta.env.BASE_URL}search.json`,
  })
  const panel = useRef<HTMLDivElement>(null)
  const query = search.trim()
  const results =
    query && data && !error
      ? data.items.flatMap((item) => (item.type === 'table' ? item.rows : [item]))
      : []

  const status = !query
    ? 'Type to search every page.'
    : error
      ? 'Search didn’t load. Reload the page to try again.'
      : isLoading || !data
        ? 'Searching…'
        : results.length === 0
          ? `No results for “${query}”. Try a component’s name.`
          : results.length === 1
            ? '1 result'
            : `${results.length} results`

  /** Arrow keys move between the search field and the results. */
  const onKeyDown = (event: KeyboardEvent) => {
    const step = event.key === 'ArrowDown' ? 1 : event.key === 'ArrowUp' ? -1 : 0
    if (!step) return
    const stops = [...(panel.current?.querySelectorAll<HTMLElement>('input, a') ?? [])]
    const next = stops[stops.indexOf(document.activeElement as HTMLElement) + step]
    if (!next) return
    event.preventDefault()
    next.focus()
  }

  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: the arrow keys are an extra to Tab
    <div ref={panel} onKeyDown={onKeyDown} className="mt-4 flex min-h-0 flex-col">
      <Field>
        <FieldLabel className="sr-only">Search for</FieldLabel>
        <Input type="search" autoComplete="off" value={search} onValueChange={onSearchChange} />
      </Field>
      <p role="status" className="mt-3 text-caption text-ink-muted">
        {status}
      </p>
      <ul className="-mx-2 mt-2 min-h-0 overflow-y-auto px-2 py-1 max-md:max-h-[50dvh]">
        {results.map((result) => (
          <li key={result.id}>
            <Link
              to={result.url.split('#')[0]}
              hash={result.url.split('#')[1]}
              onClick={onPick}
              className={`block rounded-control px-3 py-2 text-ui hover:bg-hover focus-visible:outline-2 focus-visible:outline-focus ${result.type === 'page' ? 'font-semibold' : 'ml-4 font-normal text-ink-muted'}`}
            >
              <span className="line-clamp-2">
                {result.type === 'page'
                  ? textOf(result.hastContent).replace(/ \([a-z]+\)$/, '')
                  : textOf(result.hastContent)}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
