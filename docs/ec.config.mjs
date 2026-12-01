import { defineEcConfig } from '@astrojs/starlight/expressive-code'

import { expressiveCodeD2Plugin } from './src/libs/ec.ts'

export default defineEcConfig({
  plugins: [expressiveCodeD2Plugin()],
})
