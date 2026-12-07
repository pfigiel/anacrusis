import { fileURLToPath } from 'node:url'
import { createPostcssConfig } from '@anacrusis/postcss-config'

export default createPostcssConfig({
  mixinsFiles: [fileURLToPath(new URL('src/mixins.css', import.meta.url))],
})
