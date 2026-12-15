import { createFileRoute } from '@tanstack/react-router'
import { TodosScreen } from '@/features/todos/components/TodosScreen'

export const Route = createFileRoute('/_signed-in/todos')({
  component: TodosScreen,
})
