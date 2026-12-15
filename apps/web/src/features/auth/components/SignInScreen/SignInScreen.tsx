import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from '@tanstack/react-router'
import { useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { Button, Heading, Notice, PasswordInput, TextInput } from '@anacrusis/ui-kit'
import { authClient } from '@/features/auth/api/auth-client'
import { sessionQuery } from '@/features/auth/api/session-query'
import { errorMessageKeyOf } from '@/features/auth/utils/error-message-key-of'
import classes from '../auth-screen.module.css'

type Props = {
  googleFailed: boolean
}

export const SignInScreen = ({ googleFailed }: Props) => {
  const { t } = useTranslation()
  const queryClient = useQueryClient()
  const navigate = useNavigate()
  const [signingUp, setSigningUp] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const mode = signingUp ? 'signUp' : 'signIn'

  // A new account has no session until its email is confirmed, so signing up ends at the notice.
  const signUp = useMutation({
    mutationFn: () => authClient.signUp.email({ name, email, password, callbackURL: '/' }),
  })
  const signIn = useMutation({
    mutationFn: () => authClient.signIn.email({ email, password }),
    onSuccess: async () => {
      await queryClient.invalidateQueries(sessionQuery)
      await navigate({ to: '/' })
    },
  })
  // Leaves the page for Google, which sends the browser back to callbackURL.
  const withGoogle = useMutation({
    mutationFn: () =>
      authClient.signIn.social({
        provider: 'google',
        callbackURL: '/',
        errorCallbackURL: '/sign-in',
      }),
  })
  const withEmail = signingUp ? signUp : signIn

  const submit = (event: FormEvent) => {
    event.preventDefault()
    withEmail.mutate()
  }

  const switchMode = () => {
    signUp.reset()
    signIn.reset()
    setSigningUp(!signingUp)
  }

  const errorKey = withEmail.error
    ? errorMessageKeyOf(withEmail.error)
    : googleFailed || withGoogle.isError
      ? 'auth.errors.google'
      : undefined

  return (
    <div className={classes.root}>
      <Heading order={1}>{t(`auth.${mode}.title`)}</Heading>
      {signingUp && signUp.isSuccess ? (
        <Notice>{t('auth.signUp.sent', { email })}</Notice>
      ) : (
        <form className={classes.form} onSubmit={submit}>
          {signingUp ? (
            <TextInput label={t('auth.name')} autoComplete="name" value={name} onChange={setName} />
          ) : null}
          <TextInput
            label={t('auth.email')}
            type="email"
            autoComplete="email"
            value={email}
            onChange={setEmail}
          />
          <PasswordInput
            label={t('auth.password')}
            autoComplete={signingUp ? 'new-password' : 'current-password'}
            value={password}
            onChange={setPassword}
          />
          {errorKey === undefined ? null : <Notice tone="danger">{t(errorKey)}</Notice>}
          <Button type="submit">{t(`auth.${mode}.submit`)}</Button>
        </form>
      )}
      <Button onClick={() => withGoogle.mutate()}>{t('auth.google')}</Button>
      <Button onClick={switchMode}>{t(`auth.${mode}.switch`)}</Button>
      {signingUp ? null : (
        <Button onClick={() => void navigate({ to: '/forgot-password' })}>
          {t('auth.forgotPassword.open')}
        </Button>
      )}
    </div>
  )
}
