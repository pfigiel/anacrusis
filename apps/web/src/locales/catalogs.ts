import homeEn from '@/home/locales/en.json'
import shellEn from '@/shell/locales/en.json'
import todosEn from '@/todos/locales/en.json'

export const defaultLocale = 'en'

const en = {
  home: homeEn,
  shell: shellEn,
  todos: todosEn,
}

export const catalogs = { en }

export type Messages = (typeof catalogs)[typeof defaultLocale]
