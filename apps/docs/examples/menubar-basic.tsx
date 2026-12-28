import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarGroup,
  MenubarItem,
  MenubarLabel,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from '@wolfje/luntra-ui'
import { Copy, Download, Plus, Redo2, Undo2, Upload } from 'lucide-react'

const MenubarBasic = () => (
  <Menubar aria-label="Project" className="max-md:w-full">
    <MenubarMenu>
      <MenubarTrigger>File</MenubarTrigger>
      <MenubarContent>
        <MenubarItem>
          <Plus aria-hidden />
          New project
          <MenubarShortcut>Ctrl N</MenubarShortcut>
        </MenubarItem>
        <MenubarItem>
          <Upload aria-hidden />
          Import
        </MenubarItem>
        <MenubarSub>
          <MenubarSubTrigger>
            <Download aria-hidden />
            Export as
          </MenubarSubTrigger>
          <MenubarSubContent>
            <MenubarItem>PDF</MenubarItem>
            <MenubarItem>CSV</MenubarItem>
          </MenubarSubContent>
        </MenubarSub>
      </MenubarContent>
    </MenubarMenu>
    <MenubarMenu>
      <MenubarTrigger>Edit</MenubarTrigger>
      <MenubarContent>
        <MenubarItem>
          <Undo2 aria-hidden />
          Undo
          <MenubarShortcut>Ctrl Z</MenubarShortcut>
        </MenubarItem>
        <MenubarItem disabled>
          <Redo2 aria-hidden />
          Redo
          <MenubarShortcut>Ctrl Y</MenubarShortcut>
        </MenubarItem>
        <MenubarSeparator />
        <MenubarItem>
          <Copy aria-hidden />
          Copy
          <MenubarShortcut>Ctrl C</MenubarShortcut>
        </MenubarItem>
      </MenubarContent>
    </MenubarMenu>
    <MenubarMenu>
      <MenubarTrigger>View</MenubarTrigger>
      <MenubarContent>
        <MenubarRadioGroup defaultValue="list">
          <MenubarLabel>Layout</MenubarLabel>
          <MenubarRadioItem value="list">List</MenubarRadioItem>
          <MenubarRadioItem value="board">Board</MenubarRadioItem>
        </MenubarRadioGroup>
        <MenubarSeparator />
        <MenubarGroup>
          <MenubarLabel>Show</MenubarLabel>
          <MenubarCheckboxItem>Archived projects</MenubarCheckboxItem>
          <MenubarCheckboxItem defaultChecked>
            Sidebar
            <MenubarShortcut>Ctrl B</MenubarShortcut>
          </MenubarCheckboxItem>
        </MenubarGroup>
      </MenubarContent>
    </MenubarMenu>
  </Menubar>
)

export default MenubarBasic
