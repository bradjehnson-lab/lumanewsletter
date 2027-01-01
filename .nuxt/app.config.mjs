
import { updateAppConfig } from '#app/config'
import { defuFn } from 'defu'

const inlineConfig = {
  "nuxt": {
    "buildId": "1aa30d62-1733-4e8b-a06a-6bdb604ecacb"
  }
}

// Vite - webpack is handled directly in #app/config
if (import.meta.hot) {
  import.meta.hot.accept((newModule) => {
    updateAppConfig(newModule.default)
  })
}

import cfg0 from "/Users/icon/ico/lumanewsletter/app.config.ts"

export default /*@__PURE__*/ defuFn(cfg0, inlineConfig)
