import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from '@wolfje/luntra-ui'
import {
  Copy,
  FileText,
  Folder,
  FolderInput,
  Image,
  Pencil,
  Pin,
  Table2,
  Trash2,
} from 'lucide-react'

const files = [
  { name: 'Launch plan', icon: FileText, date: 'Today' },
  { name: 'Homepage', icon: Image, date: 'Yesterday' },
  { name: 'Budget 2027', icon: Table2, date: '12 Dec' },
]

const ContextMenuBasic = () => (
  <ul className="w-full divide-y divide-line overflow-hidden rounded-card border border-line">
    {files.map(({ name, icon: Icon, date }) => (
      <li key={name}>
        <ContextMenu>
          <ContextMenuTrigger
            render={<button type="button" />}
            className="flex h-12 w-full items-center gap-3 px-4 text-left text-ui hover:bg-hover focus-visible:outline-2 focus-visible:outline-focus focus-visible:-outline-offset-2 max-md:h-14 max-md:text-base"
          >
            <Icon aria-hidden className="size-4 text-ink-muted" />
            <span className="flex-1 truncate">{name}</span>
            <span className="text-caption text-ink-muted">{date}</span>
          </ContextMenuTrigger>
          <ContextMenuContent title={name}>
            <ContextMenuItem>
              <Pencil aria-hidden />
              Rename
              <ContextMenuShortcut>F2</ContextMenuShortcut>
            </ContextMenuItem>
            <ContextMenuItem>
              <Copy aria-hidden />
              Duplicate
              <ContextMenuShortcut>Ctrl D</ContextMenuShortcut>
            </ContextMenuItem>
            <ContextMenuSub>
              <ContextMenuSubTrigger>
                <FolderInput aria-hidden />
                Move to
              </ContextMenuSubTrigger>
              <ContextMenuSubContent>
                <ContextMenuItem>
                  <Folder aria-hidden />
                  Drafts
                </ContextMenuItem>
                <ContextMenuItem>
                  <Folder aria-hidden />
                  Shared with me
                </ContextMenuItem>
              </ContextMenuSubContent>
            </ContextMenuSub>
            <ContextMenuSeparator />
            <ContextMenuCheckboxItem defaultChecked={name === 'Launch plan'}>
              <Pin aria-hidden />
              Pinned
            </ContextMenuCheckboxItem>
            <ContextMenuSeparator />
            <ContextMenuItem variant="destructive">
              <Trash2 aria-hidden />
              Delete
              <ContextMenuShortcut>Del</ContextMenuShortcut>
            </ContextMenuItem>
          </ContextMenuContent>
        </ContextMenu>
      </li>
    ))}
  </ul>
)

export default ContextMenuBasic
