'use client'

import { Minus, Plus } from 'lucide-react'
import {
  type ComponentProps,
  createContext,
  type PointerEvent,
  type ReactNode,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'
import { cn } from '../../lib/cn.js'
import { useSmallScreen } from '../../lib/use-small-screen.js'
import { Button } from '../Button/Button.js'
import { ButtonGroup } from '../ButtonGroup/ButtonGroup.js'
import { Checkbox, type CheckboxProps } from '../Checkbox/Checkbox.js'

export interface OrgChartLabels {
  /** The button that opens and closes a branch. */
  below: (count: number, name: string) => string
  complete: (name: string) => string
  completed: (done: number, total: number) => string
  expandAll: string
  collapseAll: string
  zoom: string
  zoomIn: string
  zoomOut: string
  fit: string
}

const englishLabels: OrgChartLabels = {
  below: (count, name) => `${count} below ${name}`,
  complete: (name) => `${name} complete`,
  completed: (done, total) => `${done} of ${total} complete`,
  expandAll: 'Expand all',
  collapseAll: 'Collapse all',
  zoom: 'Zoom',
  zoomIn: 'Zoom in',
  zoomOut: 'Zoom out',
  fit: 'Fit to the width',
}

export interface OrgChartProps<Node>
  extends Omit<ComponentProps<'div'>, 'children' | 'aria-label'> {
  /** Names the chart for screen readers. */
  'aria-label': string
  /** The node at the top. */
  data: Node
  /** The nodes below a node, any number of them. */
  getChildren: (node: Node) => Node[] | undefined
  /** What sets a node apart from all the others in the chart. */
  getId: (node: Node) => string
  /** What a node is called, for its buttons. */
  getName: (node: Node) => string
  /** What a node shows. Add an OrgChartCheck for nodes that people can complete. */
  renderNode: (node: Node, state: { completed: boolean }) => ReactNode
  /** Classes for a node, or a function that gives them. */
  nodeClassName?: string | ((node: Node) => string | undefined)
  /** How many levels are open at the start, the top one included. */
  defaultDepth?: number
  /** The ids of the nodes that people completed themselves, without those below them. */
  completed?: string[]
  defaultCompleted?: string[]
  onCompletedChange?: (completed: string[]) => void
  /** The bar with the buttons to open, close and zoom. */
  toolbar?: boolean
  /** Shows how many nodes are complete, in the toolbar. */
  showProgress?: boolean
  /** Its words in another language. */
  labels?: Partial<OrgChartLabels>
}

interface CheckContext {
  label: string
  checked: boolean
  disabled: boolean
  onCheckedChange: (checked: boolean) => void
}

const OrgChartNodeContext = createContext<CheckContext | null>(null)

export type OrgChartCheckProps = Omit<
  CheckboxProps,
  'checked' | 'defaultChecked' | 'onCheckedChange' | 'disabled'
>

/** Completes its node, and everything below it. Goes in `renderNode`. */
export const OrgChartCheck = ({ className, ...props }: OrgChartCheckProps) => {
  const node = useContext(OrgChartNodeContext)
  if (!node) throw new Error('OrgChartCheck must be inside the renderNode of an OrgChart')
  const { label, ...state } = node
  return (
    <Checkbox
      aria-label={label}
      {...props}
      {...state}
      // The box is small, so the area around it works too.
      className={cn('relative after:absolute after:-inset-2', className)}
    />
  )
}

// Between a node and those below it run lines. On small screens they run down the left side.
const branchClasses =
  'relative flex justify-center pt-9 before:absolute before:top-0 before:left-1/2 before:h-6 before:border-line-strong before:border-l max-md:block max-md:pt-0 max-md:pl-5 max-md:before:hidden'
const itemClasses =
  'relative flex flex-col items-center px-1 before:absolute before:-top-3 before:left-1/2 before:h-3 before:border-line-strong before:border-l after:absolute after:inset-x-0 after:-top-3 after:border-line-strong after:border-t first:after:left-1/2 last:after:right-1/2 max-md:block max-md:px-0 max-md:pt-2 max-md:before:top-0 max-md:before:-left-2.75 max-md:before:h-full max-md:last:before:h-9 max-md:after:top-9 max-md:after:right-auto! max-md:after:-left-2.75! max-md:after:w-2.75'
const nodeClasses =
  'relative w-36 cursor-default rounded-control border border-line-strong bg-surface p-2.5 text-ink text-ui data-completed:border-line data-completed:bg-sunken data-expandable:pb-4.5 data-completed:text-ink-muted max-md:flex max-md:min-h-14 max-md:w-full max-md:items-center max-md:p-3 max-md:font-medium max-md:text-base max-md:data-expandable:pr-18 max-md:data-expandable:pb-3 max-md:*:first:flex-1'
const toggleClasses =
  'absolute -bottom-3 left-1/2 z-10 inline-flex h-6 min-w-6 -translate-x-1/2 cursor-pointer items-center justify-center gap-0.5 rounded-full border border-line-strong bg-overlay px-1 font-medium text-caption text-ink tabular-nums hover:bg-hover focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-2 max-md:top-1/2 max-md:right-1.5 max-md:bottom-auto max-md:left-auto max-md:h-11 max-md:min-w-11 max-md:translate-x-0 max-md:-translate-y-1/2 max-md:rounded-control max-md:border-transparent max-md:bg-transparent [&_svg]:size-3.5'

const clamp = (zoom: number) => Math.min(1.5, Math.max(0.25, zoom))

/** A tree of anything, such as people, parts or steps. */
export const OrgChart = <Node,>({
  'aria-label': label,
  data,
  getChildren,
  getId,
  getName,
  renderNode,
  nodeClassName,
  defaultDepth = 3,
  completed: ownCompleted,
  defaultCompleted = [],
  onCompletedChange,
  toolbar = true,
  showProgress = false,
  labels: ownLabels,
  className,
  ...props
}: OrgChartProps<Node>) => {
  const labels = { ...englishLabels, ...ownLabels }
  const isSmall = useSmallScreen()
  const canvasRef = useRef<HTMLDivElement>(null)
  const treeRef = useRef<HTMLUListElement>(null)
  const dragRef = useRef<{ x: number; y: number; left: number; top: number }>(null)
  const steadyRef = useRef<{ element: Element; left: number; top: number }>(null)

  const [keptCompleted, setKeptCompleted] = useState(defaultCompleted)
  const completed = ownCompleted ?? keptCompleted
  const setCompleted = (next: string[]) => {
    setKeptCompleted(next)
    onCompletedChange?.(next)
  }

  /** The nodes with something below them, down to a level. Completed branches stay closed. */
  const branches = (depth: number, node = data): string[] => {
    const children = getChildren(node) ?? []
    if (depth <= 1 || children.length === 0) return []
    const below = children.flatMap((child) => branches(depth - 1, child))
    return completed.includes(getId(node)) ? below : [getId(node), ...below]
  }
  const [open, setOpen] = useState(() => branches(defaultDepth))
  // What was open before someone completed it, to open it again when they undo that.
  const [openBefore, setOpenBefore] = useState<string[]>([])
  const [zoom, setZoom] = useState(1)

  const count = (node: Node): number =>
    (getChildren(node) ?? []).reduce((sum, child) => sum + 1 + count(child), 0)
  const countCompleted = (node: Node): number =>
    completed.includes(getId(node))
      ? 1 + count(node)
      : (getChildren(node) ?? []).reduce((sum, child) => sum + countCompleted(child), 0)
  const total = 1 + count(data)
  const done = countCompleted(data)

  const changeZoom = (next: number) => {
    const [canvas, tree] = [canvasRef.current, treeRef.current]
    if (!canvas || !tree) return
    const middle = (canvas.scrollLeft + canvas.clientWidth / 2) / canvas.scrollWidth
    // At once, because the place to scroll to depends on it.
    tree.style.zoom = String(clamp(next))
    canvas.scrollLeft = middle * canvas.scrollWidth - canvas.clientWidth / 2
    setZoom(clamp(next))
  }

  /** By itself the chart gets no smaller than 70%, so that the text stays readable. */
  const fitTo = (smallest = 0.7) => {
    const [canvas, tree] = [canvasRef.current, treeRef.current]
    if (!canvas || !tree || !canvas.clientWidth) return
    const { paddingLeft, paddingRight } = getComputedStyle(canvas)
    const room =
      canvas.clientWidth - Number.parseFloat(paddingLeft) - Number.parseFloat(paddingRight)
    tree.style.zoom = '1'
    const fitting = Math.floor((room / tree.offsetWidth) * 100) / 100
    changeZoom(isSmall ? 1 : Math.min(1, Math.max(smallest, fitting)))
    canvas.scrollLeft = (canvas.scrollWidth - canvas.clientWidth) / 2
  }

  const fitRef = useRef(fitTo)
  useLayoutEffect(() => {
    fitRef.current = fitTo
  })
  // At the start and when there is more or less room, but not each time a branch opens.
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || typeof ResizeObserver === 'undefined') return
    let width = 0
    const observer = new ResizeObserver(() => {
      if (canvas.clientWidth === width) return
      width = canvas.clientWidth
      fitRef.current()
    })
    observer.observe(canvas)
    return () => observer.disconnect()
  }, [])

  /** Keeps what someone pressed in its place, while the tree changes around it. */
  const holdSteady = (id: string) => {
    const element = treeRef.current?.querySelector(`[data-node="${CSS.escape(id)}"]`)
    if (!element) return
    const { left, top } = element.getBoundingClientRect()
    steadyRef.current = { element, left, top }
  }
  // biome-ignore lint/correctness/useExhaustiveDependencies: it runs when the tree has changed
  useLayoutEffect(() => {
    const [canvas, steady] = [canvasRef.current, steadyRef.current]
    steadyRef.current = null
    if (!canvas || !steady) return
    const { left, top } = steady.element.getBoundingClientRect()
    canvas.scrollLeft += left - steady.left
    canvas.scrollTop += top - steady.top
  }, [open])

  const openAll = (depth: number) => {
    setOpen(branches(depth))
    requestAnimationFrame(() => fitRef.current())
  }

  const toggle = (id: string) => {
    holdSteady(id)
    setOpen(open.includes(id) ? open.filter((one) => one !== id) : [...open, id])
  }

  const complete = (id: string, isDone: boolean) => {
    holdSteady(id)
    setCompleted(isDone ? [...completed, id] : completed.filter((one) => one !== id))
    if (isDone) {
      if (open.includes(id)) setOpenBefore([...openBefore, id])
      setOpen(open.filter((one) => one !== id))
    } else if (openBefore.includes(id)) {
      setOpenBefore(openBefore.filter((one) => one !== id))
      setOpen([...open.filter((one) => one !== id), id])
    }
  }

  const drag = {
    // Fingers scroll by themselves.
    onPointerDown: (event: PointerEvent<HTMLDivElement>) => {
      const canvas = event.currentTarget
      if (event.pointerType !== 'mouse' || event.button !== 0) return
      if ((event.target as Element).closest('[data-node]')) return
      event.preventDefault()
      canvas.focus({ preventScroll: true })
      canvas.setPointerCapture(event.pointerId)
      const { scrollLeft: left, scrollTop: top } = canvas
      dragRef.current = { x: event.clientX, y: event.clientY, left, top }
    },
    onPointerMove: ({ currentTarget: canvas, clientX, clientY }: PointerEvent<HTMLDivElement>) => {
      const from = dragRef.current
      if (!from) return
      canvas.scrollLeft = from.left - (clientX - from.x)
      canvas.scrollTop = from.top - (clientY - from.y)
    },
    onPointerUp: () => {
      dragRef.current = null
    },
    onPointerCancel: () => {
      dragRef.current = null
    },
  }

  const item = (node: Node, isCovered: boolean, isTop: boolean): ReactNode => {
    const id = getId(node)
    const name = getName(node)
    const children = getChildren(node) ?? []
    const isDone = isCovered || completed.includes(id)
    const isOpen = open.includes(id)
    const below = count(node)
    return (
      <li
        key={id}
        className={isTop ? 'mx-auto flex flex-col items-center max-md:block' : itemClasses}
      >
        <div
          data-node={id}
          data-completed={isDone ? '' : undefined}
          data-expandable={children.length > 0 ? '' : undefined}
          className={cn(
            nodeClasses,
            typeof nodeClassName === 'function' ? nodeClassName(node) : nodeClassName,
          )}
        >
          <OrgChartNodeContext
            value={{
              label: labels.complete(name),
              checked: isDone,
              disabled: isCovered,
              onCheckedChange: (isDone) => complete(id, isDone),
            }}
          >
            {renderNode(node, { completed: isDone })}
          </OrgChartNodeContext>
          {children.length > 0 && (
            <button
              type="button"
              aria-expanded={isOpen}
              aria-label={labels.below(below, name)}
              onClick={() => toggle(id)}
              className={toggleClasses}
            >
              {isOpen ? (
                <Minus aria-hidden="true" />
              ) : (
                <>
                  <Plus aria-hidden="true" />
                  <span className="pr-1">{below}</span>
                </>
              )}
            </button>
          )}
        </div>
        {children.length > 0 && isOpen && (
          <ul className={branchClasses}>{children.map((child) => item(child, isDone, false))}</ul>
        )}
      </li>
    )
  }

  return (
    <div
      {...props}
      className={cn(
        'min-w-0 overflow-hidden rounded-card border border-line bg-canvas text-ink',
        className,
      )}
    >
      {toolbar && (
        <div className="flex flex-wrap items-center gap-x-1 gap-y-2 border-line border-b bg-surface p-2 max-md:p-3">
          {showProgress && (
            <span className="flex items-center gap-3 pl-2 max-md:w-full max-md:pl-0">
              <span role="status" className="whitespace-nowrap text-ui tabular-nums">
                {labels.completed(done, total)}
              </span>
              <span
                aria-hidden="true"
                className="h-2 w-28 overflow-hidden rounded-full border border-line bg-sunken max-md:flex-1"
              >
                <span
                  className="block h-full bg-primary-edge"
                  style={{ width: `${(done / total) * 100}%` }}
                />
              </span>
            </span>
          )}
          <span className="flex-1 max-md:hidden" />
          <Button variant="ghost" size="sm" onClick={() => openAll(Number.POSITIVE_INFINITY)}>
            {labels.expandAll}
          </Button>
          <Button variant="ghost" size="sm" onClick={() => openAll(2)}>
            {labels.collapseAll}
          </Button>
          <ButtonGroup aria-label={labels.zoom} className="ml-1 max-md:hidden">
            <Button
              variant="outline"
              size="sm"
              className="px-2"
              aria-label={labels.zoomOut}
              onClick={() => changeZoom(Math.round(zoom * 10 - 1) / 10)}
            >
              <Minus aria-hidden="true" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="px-2"
              aria-label={`${labels.fit}, ${Math.round(zoom * 100)}%`}
              onClick={() => fitTo(0.25)}
            >
              <span className="w-9 tabular-nums">{Math.round(zoom * 100)}%</span>
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="px-2"
              aria-label={labels.zoomIn}
              onClick={() => changeZoom(Math.round(zoom * 10 + 1) / 10)}
            >
              <Plus aria-hidden="true" />
            </Button>
          </ButtonGroup>
        </div>
      )}
      {/* biome-ignore lint/a11y/useSemanticElements: the region scrolls, and has a name */}
      <div
        {...drag}
        ref={canvasRef}
        role="region"
        aria-label={label}
        // biome-ignore lint/a11y/noNoninteractiveTabindex: the arrow keys scroll it
        tabIndex={0}
        className="flex max-h-180 cursor-grab overflow-auto p-5 focus-visible:-outline-offset-2 focus-visible:outline-2 focus-visible:outline-focus active:cursor-grabbing max-md:max-h-none max-md:cursor-auto max-md:p-3"
      >
        <ul
          ref={treeRef}
          className="mx-auto w-max min-w-max pb-4 max-md:mx-0 max-md:w-auto max-md:min-w-0 max-md:flex-1 max-md:pb-0"
        >
          {item(data, false, true)}
        </ul>
      </div>
    </div>
  )
}
