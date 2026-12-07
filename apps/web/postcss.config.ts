import { createRequire } from 'node:module'
import { createPostcssConfig } from '@anacrusis/postcss-config'

const require = createRequire(import.meta.url)

export default createPostcssConfig({
  mixinsFiles: [require.resolve('@anacrusis/ui-kit/mixins.css')],
})
