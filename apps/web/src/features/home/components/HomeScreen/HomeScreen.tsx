import { useQuery } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import { Badge, Heading } from '@anacrusis/ui-kit'
import { healthQuery } from '@/features/home/api/health-query'
import { TodoList } from '@/features/todos/components/TodoList'
import classes from './HomeScreen.module.css'

export const HomeScreen = () => {
  const { t } = useTranslation()
  const { isPending, isError } = useQuery(healthQuery)

  const apiStatus = isPending ? (
    <Badge tone="pending">{t('home.api.checking')}</Badge>
  ) : isError ? (
    <Badge tone="danger">{t('home.api.down')}</Badge>
  ) : (
    <Badge tone="accent">{t('home.api.up')}</Badge>
  )

  return (
    <div className={classes.root}>
      <header className={classes.intro}>
        <Heading order={1}>{t('home.title')}</Heading>
        {apiStatus}
      </header>
      <TodoList />
    </div>
  )
}
