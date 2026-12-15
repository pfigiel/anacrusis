import { useMutation } from '@tanstack/react-query'
import { useNavigate } from '@tanstack/react-router'
import { useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { Button, Heading, Notice, PasswordInput } from '@anacrusis/ui-kit'
import { authClient } from '@/features/auth/api/auth-client'
import { errorMessageKeyOf } from '@/features/auth/utils/error-message-key-of'
import classes from '../auth-screen.module.css'

type Props = {
  // From the emailed link; missing once the link has expired or been used.
  token: string | undefined
}

export const ResetPasswordScreen = ({ token }: Props) => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [password, setPassword] = useState('')

  const reset = useMutation({
    mutationFn: () => authClient.resetPassword({ newPassword: password, token }),
  })

  const submit = (event: FormEvent) => {
    event.preventDefault()
    reset.mutate()
  }

  const errorKey =
    token === undefined
      ? 'auth.resetPassword.invalid'
      : reset.error
        ? errorMessageKeyOf(reset.error)
        : undefined

  return (
    <div className={classes.root}>
      <Heading order={1}>{t('auth.resetPassword.title')}</Heading>
      {reset.isSuccess ? (
        <Notice>{t('auth.resetPassword.done')}</Notice>
      ) : (
        <form className={classes.form} onSubmit={submit}>
          <PasswordInput
            label={t('auth.newPassword')}
            autoComplete="new-password"
            value={password}
            onChange={setPassword}
          />
          {errorKey === undefined ? null : <Notice tone="danger">{t(errorKey)}</Notice>}
          <Button type="submit">{t('auth.resetPassword.submit')}</Button>
        </form>
      )}
      <Button onClick={() => void navigate({ to: '/sign-in' })}>{t('auth.backToSignIn')}</Button>
    </div>
  )
}
