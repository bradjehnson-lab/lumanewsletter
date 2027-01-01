
import { updateAppConfig } from '#app/config'
import { defuFn } from 'defu'

const inlineConfig = {
  "nuxt": {
    "buildId": "8f3becb3-9874-44ec-aa5d-fdaead2994d5"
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
