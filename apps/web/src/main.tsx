import '@anacrusis/ui-kit/styles.css'
import { MutationCache, QueryCache, QueryClient } from '@tanstack/react-query'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { forgetSession } from '@/features/auth/utils/forget-session'
import { SignedOutError } from '@/features/auth/utils/signed-out-error'
import { createAppRouter } from '@/routing/router'
import { App } from './App'

const container = document.getElementById('root')
if (!container) throw new Error('Missing #root element')

// Declared here because App.tsx is a Fast Refresh boundary, so a hot update would rebuild these and blank the page.
const queryClient = new QueryClient({
  queryCache: new QueryCache({ onError: (error) => leaveIfSignedOut(error) }),
  mutationCache: new MutationCache({ onError: (error) => leaveIfSignedOut(error) }),
})
const router = createAppRouter(queryClient)

const leaveIfSignedOut = (error: Error) => {
  if (!(error instanceof SignedOutError)) return

  forgetSession(queryClient)
  void router.navigate({ to: '/sign-in' })
}

createRoot(container).render(
  <StrictMode>
    <App queryClient={queryClient} router={router} />
  </StrictMode>,
)
