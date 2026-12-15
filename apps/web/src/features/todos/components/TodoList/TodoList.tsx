import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { Button, Checkbox, Heading, TextInput } from '@anacrusis/ui-kit'
import { addTodo, changeTodo, deleteTodo, todosQuery } from '@/features/todos/api/todos'
import classes from './TodoList.module.css'

export const TodoList = () => {
  const { t } = useTranslation()
  const queryClient = useQueryClient()
  const { data: todos = [] } = useQuery(todosQuery)
  const [title, setTitle] = useState('')

  const refetch = () => queryClient.invalidateQueries(todosQuery)

  const add = useMutation({
    mutationFn: addTodo,
    onSuccess: () => {
      setTitle('')

      return refetch()
    },
  })
  const change = useMutation({ mutationFn: changeTodo, onSuccess: refetch })
  const remove = useMutation({ mutationFn: deleteTodo, onSuccess: refetch })

  const submit = (event: FormEvent) => {
    event.preventDefault()
    add.mutate(title)
  }

  return (
    <section className={classes.root}>
      <Heading order={2}>{t('todos.title')}</Heading>
      <form className={classes.form} onSubmit={submit}>
        <TextInput
          label={t('todos.new')}
          className={classes.input}
          value={title}
          onChange={setTitle}
        />
        <Button type="submit">{t('todos.add')}</Button>
      </form>
      <ul className={classes.list}>
        {todos.map((todo) => (
          <li key={todo.id} className={classes.item}>
            <Checkbox
              label={todo.title}
              checked={todo.done}
              onChange={(done) => change.mutate({ id: todo.id, done })}
            />
            <Button onClick={() => remove.mutate(todo.id)}>{t('todos.delete')}</Button>
          </li>
        ))}
      </ul>
    </section>
  )
}
