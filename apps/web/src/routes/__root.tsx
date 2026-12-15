import type { QueryClient } from '@tanstack/react-query'
import { createRootRouteWithContext, Outlet } from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'
import { Shell } from '@/features/shell/components/Shell'

type RouterContext = { queryClient: QueryClient }

const RootRoute = () => (
  <Shell>
    <Outlet />
    {import.meta.env.DEV ? <TanStackRouterDevtools position="bottom-right" /> : null}
  </Shell>
)

export const Route = createRootRouteWithContext<RouterContext>()({
  component: RootRoute,
})
