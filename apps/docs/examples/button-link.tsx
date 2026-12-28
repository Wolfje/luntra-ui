import { buttonVariants } from '@wolfje/luntra-ui'

export default function ButtonLink() {
  return (
    <a href="https://base-ui.com" className={buttonVariants({ variant: 'secondary' })}>
      Read about Base UI
    </a>
  )
}
