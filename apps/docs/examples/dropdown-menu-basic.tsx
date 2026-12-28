import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from '@wolfje/luntra-ui'
import {
  Archive,
  Code,
  Copy,
  Download,
  Ellipsis,
  FileText,
  Pencil,
  Table2,
  Trash2,
} from 'lucide-react'

const DropdownMenuBasic = () => (
  <DropdownMenu>
    <DropdownMenuTrigger
      render={<Button variant="outline" size="icon" aria-label="Actions for Checkout redesign" />}
    >
      <Ellipsis aria-hidden />
    </DropdownMenuTrigger>
    <DropdownMenuContent title="Checkout redesign">
      <DropdownMenuItem>
        <Pencil aria-hidden />
        Rename
        <DropdownMenuShortcut>F2</DropdownMenuShortcut>
      </DropdownMenuItem>
      <DropdownMenuItem>
        <Copy aria-hidden />
        Duplicate
        <DropdownMenuShortcut>Ctrl D</DropdownMenuShortcut>
      </DropdownMenuItem>
      <DropdownMenuSub>
        <DropdownMenuSubTrigger>
          <Download aria-hidden />
          Export as
        </DropdownMenuSubTrigger>
        <DropdownMenuSubContent>
          <DropdownMenuItem>
            <FileText aria-hidden />
            PDF
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Table2 aria-hidden />
            CSV
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Code aria-hidden />
            Markdown
          </DropdownMenuItem>
        </DropdownMenuSubContent>
      </DropdownMenuSub>
      <DropdownMenuItem>
        <Archive aria-hidden />
        Archive
      </DropdownMenuItem>
      <DropdownMenuSeparator />
      <DropdownMenuItem variant="destructive">
        <Trash2 aria-hidden />
        Delete
        <DropdownMenuShortcut>Del</DropdownMenuShortcut>
      </DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
)

export default DropdownMenuBasic
