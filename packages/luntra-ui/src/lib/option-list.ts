/** The look of a list of options. Select, Combobox, Autocomplete and Listbox share it. */
export const optionListClasses = {
  positioner: 'z-50 max-w-(--available-width)',
  popup:
    'overflow-hidden rounded-card bg-overlay text-ink shadow-overlay transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none',
  list: 'max-h-[min(18rem,var(--available-height,18rem))] scroll-py-1.5 overflow-y-auto overscroll-contain p-1.5 empty:p-0',
  label: 'px-2.5 pt-2 pb-1 font-medium text-caption text-ink-muted',
  option:
    "flex min-h-9 cursor-pointer select-none items-center gap-2.5 rounded-tag px-2.5 py-1 font-normal text-ui outline-none data-disabled:cursor-default data-highlighted:bg-hover data-selected:font-semibold data-disabled:opacity-45 max-md:min-h-12 max-md:text-base [&_svg:not([class*='size-'])]:size-4 [&_svg]:shrink-0",
  tick: 'ml-auto shrink-0 text-primary-ink [:not([data-selected])>&]:invisible',
  empty: 'px-4 py-3.5 font-normal text-ink-muted text-ui empty:p-0 max-md:text-base',
  separator: 'mx-1 my-1.5 bg-line',
}
