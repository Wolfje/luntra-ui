# One main import path, with separate paths for heavy components

Everyday components are imported from `luntra-ui`. Chart, DataTable, DatePicker, Diff and the Markdown components each have their own path, such as `luntra-ui/chart`, and the libraries behind them are optional peer dependencies. A single path would make every app install chart, table and calendar libraries it may never use, and a path for every component would make daily imports longer. Moving a component between paths later breaks people's imports.
