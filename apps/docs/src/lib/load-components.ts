import { createServerFn } from '@tanstack/react-start'
import { staticFunctionMiddleware } from '@tanstack/start-static-server-functions'
import { getComponentGroups } from './components'

/** The components by group, read once when the site is built. */
export const loadComponents = createServerFn({ method: 'GET' })
  .middleware([staticFunctionMiddleware])
  .handler(() => getComponentGroups())
