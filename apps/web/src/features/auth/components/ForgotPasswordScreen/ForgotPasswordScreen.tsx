import { useMutation } from '@tanstack/react-query'
import { useNavigate } from '@tanstack/react-router'
import { useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { Button, Heading, Notice, TextInput } from '@anacrusis/ui-kit'
import { authClient } from '@/features/auth/api/auth-client'
import { errorMessageKeyOf } from '@/features/auth/utils/error-message-key-of'
import classes from '../auth-screen.module.css'

export const ForgotPasswordScreen = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')

  // Answers the same whether or not the email has an account, so the form cannot be used to probe.
  const requestLink = useMutation({
    mutationFn: () =>
      authClient.requestPasswordReset({
        email,
        redirectTo: '/reset-password',
      }),
  })

  const submit = (event: FormEvent) => {
    event.preventDefault()
    requestLink.mutate()
  }

  return (
    <div className={classes.root}>
      <Heading order={1}>{t('auth.forgotPassword.title')}</Heading>
      {requestLink.isSuccess ? (
        <Notice>{t('auth.forgotPassword.sent', { email })}</Notice>
      ) : (
        <form className={classes.form} onSubmit={submit}>
          <TextInput
            label={t('auth.email')}
            type="email"
            autoComplete="email"
            value={email}
            onChange={setEmail}
          />
          {requestLink.error ? (
            <Notice tone="danger">{t(errorMessageKeyOf(requestLink.error))}</Notice>
          ) : null}
          <Button type="submit">{t('auth.forgotPassword.submit')}</Button>
        </form>
      )}
      <Button onClick={() => void navigate({ to: '/sign-in' })}>{t('auth.backToSignIn')}</Button>
    </div>
  )
}
