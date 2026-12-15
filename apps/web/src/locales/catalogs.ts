import authEn from '@/features/auth/locales/en.json'
import homeEn from '@/features/home/locales/en.json'
import mailerEn from '@/features/mailer/locales/en.json'
import shellEn from '@/features/shell/locales/en.json'
import todosEn from '@/features/todos/locales/en.json'

export const defaultLocale = 'en'

const en = {
  auth: authEn,
  home: homeEn,
  mailer: mailerEn,
  shell: shellEn,
  todos: todosEn,
}

export const catalogs = { en }

export type Messages = (typeof catalogs)[typeof defaultLocale]
