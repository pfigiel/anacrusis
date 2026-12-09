import { createFileRoute } from '@tanstack/react-router'
import { HomeScreen } from '@/home/components/HomeScreen'

export const Route = createFileRoute('/_signed-in/')({
  component: HomeScreen,
})
