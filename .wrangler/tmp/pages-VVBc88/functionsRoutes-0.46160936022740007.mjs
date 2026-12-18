import { onRequest as __d_index_js_onRequest } from "/home/user/radar-ansp/functions/d/index.js"
import { onRequest as __m_index_js_onRequest } from "/home/user/radar-ansp/functions/m/index.js"
import { onRequest as __r_index_js_onRequest } from "/home/user/radar-ansp/functions/r/index.js"

export const routes = [
    {
      routePath: "/d",
      mountPath: "/d",
      method: "",
      middlewares: [],
      modules: [__d_index_js_onRequest],
    },
  {
      routePath: "/m",
      mountPath: "/m",
      method: "",
      middlewares: [],
      modules: [__m_index_js_onRequest],
    },
  {
      routePath: "/r",
      mountPath: "/r",
      method: "",
      middlewares: [],
      modules: [__r_index_js_onRequest],
    },
  ]