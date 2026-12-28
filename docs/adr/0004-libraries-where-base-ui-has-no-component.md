# Libraries for components Base UI doesn't have

Base UI is the base for every component it covers. For the gaps we chose:

| Component | Built on | Considered |
| --- | --- | --- |
| DatePicker | React DayPicker, in a Base UI popover | Our own calendar |
| DataTable | TanStack Table | Our own table logic |
| Chart | Recharts | visx |
| Markdown | react-markdown | marked with a sanitiser |
| MarkdownEditor | Our own toolbar on a text area | A rich text editor such as Tiptap |
| OrgChart | Our own | React Flow |
| Diff | jsdiff (`diff`), in our own table | react-diff-viewer, which brings its own styles |

We use a library where keyboard use, sorting or drawing is hard to get right, and build our own where the design is specific to Luntra. Simple components such as Card, Badge, Sidebar and Pagination need no extra library.
