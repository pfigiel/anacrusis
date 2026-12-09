import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'
import { Button } from '@anacrusis/ui-kit'
import { authClient } from '@/auth/api/auth-client'
import { forgetSession } from '@/auth/utils/forget-session'

export const SignOutButton = () => {
  const { t } = useTranslation()
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  const signOut = useMutation({
    mutationFn: () => authClient.signOut(),
    onSuccess: async () => {
      forgetSession(queryClient)
      await navigate({ to: '/sign-in' })
    },
  })

  return <Button onClick={() => signOut.mutate()}>{t('auth.signOut')}</Button>
}
