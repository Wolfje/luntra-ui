/** What a form around the only field sends, as [name, value] pairs. */
export const sent = () => {
  const form = document.querySelector('form')
  return form ? [...new FormData(form).entries()] : []
}

/** What a screen reader adds after the name of a control. */
export const description = (control: HTMLElement) =>
  (control.getAttribute('aria-describedby')?.split(' ') ?? [])
    .map((id) => document.getElementById(id)?.textContent)
    .join(' ')
