import { useMutation, useQuery } from '@tanstack/react-query'
import { useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { Button, Heading, Notice, Textarea, TextInput } from '@anacrusis/ui-kit'
import { sessionQuery } from '@/features/auth/api/session-query'
import { sendEmail } from '@/features/mailer/api/send-email'
import classes from './MailerScreen.module.css'

// Mailpit from apps/backend/compose.yaml, which catches email only in development.
const mailpitUrl = 'http://localhost:8025'

export const MailerScreen = () => {
  const { t } = useTranslation()
  const { data: session } = useQuery(sessionQuery)
  const [subject, setSubject] = useState('')
  const [text, setText] = useState('')
  const email = session?.user.email ?? ''

  const send = useMutation({
    mutationFn: sendEmail,
    onSuccess: () => {
      setSubject('')
      setText('')
    },
  })

  const submit = (event: FormEvent) => {
    event.preventDefault()
    send.mutate({ subject, text })
  }

  return (
    <div className={classes.root}>
      <header className={classes.intro}>
        <Heading order={1}>{t('mailer.title')}</Heading>
        {import.meta.env.DEV ? (
          <Button onClick={() => window.open(mailpitUrl, '_blank', 'noopener')}>
            {t('mailer.openMailpit')}
          </Button>
        ) : null}
      </header>
      <p className={classes.lead}>{t('mailer.intro')}</p>
      <form className={classes.form} onSubmit={submit}>
        <TextInput label={t('mailer.to')} type="email" readOnly value={email} />
        <TextInput label={t('mailer.subject')} value={subject} onChange={setSubject} />
        <Textarea label={t('mailer.text')} value={text} onChange={setText} />
        {send.isSuccess ? <Notice>{t('mailer.sent', { email })}</Notice> : null}
        {send.isError ? <Notice tone="danger">{t('mailer.failed')}</Notice> : null}
        <Button type="submit">{t('mailer.send')}</Button>
      </form>
    </div>
  )
}
