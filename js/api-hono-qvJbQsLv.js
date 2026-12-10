import{n as e,r as t}from"./index-sN4Vata8.js";import{c as n,g as r,h as i,m as a,n as o,o as s,r as c,v as l}from"./DocBlocks-CXBpT4su.js";import{l as u}from"./DocVisuals-CKn4ZEZd.js";var d=e(),f=[{id:`file-based-routing`,label:`File-Based API Routing`},{id:`basic-hono-app`,label:`Basic Hono App`},{id:`routing-with-hono`,label:`Routing with Hono`},{id:`middleware`,label:`Middleware`},{id:`request-handling`,label:`Request Handling`},{id:`validation`,label:`Validation`},{id:`environment-variables`,label:`Environment Variables`},{id:`error-handling`,label:`Error Handling`},{id:`when-to-use-hono`,label:`When to Use Hono`}];function p({ext:e}){return(0,d.jsx)(u,{fileWidth:280,rows:[{n:`app`},{n:`api`,d:1},{n:`hello.${e}`,d:2,fn:!0,dot:!0,url:`/api/hello`},{n:`users`,d:2},{n:`route.${e}`,d:3,fn:!0,dot:!0,url:`/api/users`},{n:`[id].${e}`,d:3,fn:!0,dot:!0,url:`/api/users/:id`},{n:`files`,d:2},{n:`[...path].${e}`,d:3,fn:!0,dot:!0,url:`/api/files/*`}]})}function m(){let e=l()===`js`?`js`:`ts`;return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsxs)(i,{id:`file-based-routing`,title:`File-Based API Routing`,children:[(0,d.jsxs)(a,{children:[`Hono is a fast, lightweight web framework that works everywhere. Bini.js integrates Hono with `,(0,d.jsx)(`strong`,{children:`file-based API routing`}),` - your file structure defines your API routes, and the Hono app must declare `,(0,d.jsx)(o,{children:`.basePath('/api')`}),` so its internal routes match the URL the file is served at.`]}),(0,d.jsxs)(c,{children:[`Hono is the `,(0,d.jsx)(`strong`,{children:`recommended`}),` approach for complex APIs in Bini.js. It provides routing, middleware, validation, and strong TypeScript support - all with zero-config file-based routing.`]}),(0,d.jsxs)(a,{children:[`Your API route is determined by the `,(0,d.jsx)(o,{children:`file path`}),` inside `,(0,d.jsx)(o,{children:`src/app/api/`}),`. The file name becomes the route segment:`]}),(0,d.jsx)(p,{ext:e}),(0,d.jsx)(r,{headers:[`File Path`,`API Route`],rows:[[`src/app/api/hello.${e}`,`/api/hello`],[`src/app/api/users/route.${e}`,`/api/users`],[`src/app/api/users/[id].${e}`,`/api/users/:id`],[`src/app/api/files/[...path].${e}`,`/api/files/*`]]}),(0,d.jsxs)(c,{children:[`There is no bare `,(0,d.jsx)(o,{children:`/api`}),` root route. Every API file maps to a named route based on its filename. Because the file is inside `,(0,d.jsx)(o,{children:`src/app/api/`}),`, every request path starts with `,(0,d.jsx)(o,{children:`/api`}),` - which is exactly what `,(0,d.jsx)(o,{children:`.basePath('/api')`}),` tells Hono to strip.`]})]}),(0,d.jsxs)(i,{id:`basic-hono-app`,title:`Basic Hono App`,children:[(0,d.jsxs)(a,{children:[`Create a Hono app in `,(0,d.jsx)(o,{children:`src/app/api/`}),`, call `,(0,d.jsx)(o,{children:`.basePath('/api')`}),`, and write routes with the `,(0,d.jsx)(o,{children:`/api/`}),` prefix so they match the URL the file is served at.`]}),(0,d.jsx)(s,{filename:`src/app/api/hello.${e}`,tsCode:`import { Hono } from 'hono'

const app = new Hono().basePath('/api')

app.all('/api/hello', (c) => {
  return c.json({
    message: 'Hello from Bini.js!',
    timestamp: new Date().toISOString(),
    method: c.req.method,
  })
})

export default app`,jsCode:`import { Hono } from 'hono'

const app = new Hono().basePath('/api')

app.all('/api/hello', (c) => {
  return c.json({
    message: 'Hello from Bini.js!',
    timestamp: new Date().toISOString(),
    method: c.req.method,
  })
})

export default app`}),(0,d.jsxs)(c,{children:[(0,d.jsx)(`strong`,{children:`Why .basePath?`}),` When the file is under `,(0,d.jsx)(o,{children:`src/app/api/`}),`, the request arrives with the `,(0,d.jsx)(o,{children:`/api`}),` prefix already attached. Hono routes on the full path, so you must call `,(0,d.jsx)(o,{children:`.basePath('/api')`}),` so Hono strips it before matching. Without it, every request returns 404.`]})]}),(0,d.jsxs)(i,{id:`routing-with-hono`,title:`Routing with Hono`,children:[(0,d.jsxs)(a,{children:[`Hono provides a powerful routing system with path parameters, query parameters, and more. Every route is written with the full `,(0,d.jsx)(o,{children:`/api/`}),` path.`]}),(0,d.jsx)(s,{filename:`src/app/api/users/route.${e}`,tsCode:`import { Hono } from 'hono'

const app = new Hono().basePath('/api')

app.get('/api/users', (c) => c.json({ users: ['alice', 'bob'] }))
app.get('/api/users/:id', (c) => c.json({ id: c.req.param('id') }))
app.post('/api/users', async (c) =>
  c.json({ created: await c.req.json() }, 201)
)
app.put('/api/users/:id', async (c) =>
  c.json({ id: c.req.param('id'), ...(await c.req.json()) })
)
app.delete('/api/users/:id', (c) =>
  c.json({ message: \`Deleted \${c.req.param('id')}\` })
)

export default app`,jsCode:`import { Hono } from 'hono'

const app = new Hono().basePath('/api')

app.get('/api/users', (c) => c.json({ users: ['alice', 'bob'] }))
app.get('/api/users/:id', (c) => c.json({ id: c.req.param('id') }))
app.post('/api/users', async (c) =>
  c.json({ created: await c.req.json() }, 201)
)
app.put('/api/users/:id', async (c) =>
  c.json({ id: c.req.param('id'), ...(await c.req.json()) })
)
app.delete('/api/users/:id', (c) =>
  c.json({ message: \`Deleted \${c.req.param('id')}\` })
)

export default app`}),(0,d.jsx)(r,{headers:[`Method`,`Route Pattern`,`Full URL`],rows:[[`GET`,`/api/users`,`/api/users`],[`GET`,`/api/users/:id`,`/api/users/123`],[`POST`,`/api/users`,`/api/users`],[`PUT`,`/api/users/:id`,`/api/users/123`],[`DELETE`,`/api/users/:id`,`/api/users/123`]]})]}),(0,d.jsxs)(i,{id:`middleware`,title:`Middleware`,children:[(0,d.jsx)(a,{children:`Hono has built-in middleware for common tasks. Import from the subpath:`}),(0,d.jsx)(s,{filename:`src/app/api/secure.${e}`,tsCode:`import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { logger } from 'hono/logger'
import { timeout } from 'hono/timeout'

const app = new Hono().basePath('/api')

app.use('*', cors())
app.use('*', logger())
app.use('*', timeout(5000))

app.get('/api/secure', (c) => c.json({ message: 'Public' }))

export default app`,jsCode:`import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { logger } from 'hono/logger'
import { timeout } from 'hono/timeout'

const app = new Hono().basePath('/api')

app.use('*', cors())
app.use('*', logger())
app.use('*', timeout(5000))

app.get('/api/secure', (c) => c.json({ message: 'Public' }))

export default app`}),(0,d.jsx)(r,{headers:[`Middleware`,`Import`,`Purpose`],rows:[[`cors`,`hono/cors`,`Cross-Origin Resource Sharing`],[`logger`,`hono/logger`,`Request logging`],[`timeout`,`hono/timeout`,`Request timeout`],[`secure-headers`,`hono/secure-headers`,`CSP and security headers`],[`pretty-json`,`hono/pretty-json`,`Pretty JSON responses`]]})]}),(0,d.jsxs)(i,{id:`request-handling`,title:`Request Handling`,children:[(0,d.jsx)(a,{children:`Hono provides convenient methods for accessing request data:`}),(0,d.jsx)(s,{filename:`src/app/api/echo.${e}`,tsCode:`import { Hono } from 'hono'

const app = new Hono().basePath('/api')

app.all('/api/echo', async (c) => {
  const params = c.req.param()
  const query = c.req.query()
  const page = c.req.query('page')
  const userAgent = c.req.header('User-Agent')
  const body = await c.req.json().catch(() => null)

  return c.json({
    method: c.req.method,
    path: c.req.path,
    params,
    query: { page, ...query },
    headers: { userAgent },
    body,
  })
})

export default app`,jsCode:`import { Hono } from 'hono'

const app = new Hono().basePath('/api')

app.all('/api/echo', async (c) => {
  const params = c.req.param()
  const query = c.req.query()
  const page = c.req.query('page')
  const userAgent = c.req.header('User-Agent')
  const body = await c.req.json().catch(() => null)

  return c.json({
    method: c.req.method,
    path: c.req.path,
    params,
    query: { page, ...query },
    headers: { userAgent },
    body,
  })
})

export default app`})]}),(0,d.jsxs)(i,{id:`validation`,title:`Validation`,children:[(0,d.jsx)(a,{children:`Validate incoming requests with Zod:`}),(0,d.jsx)(s,{filename:`src/app/api/posts/route.${e}`,tsCode:`import { Hono } from 'hono'
import { zValidator } from '@hono/zod-validator'
import { z } from 'zod'

const app = new Hono().basePath('/api')

const postSchema = z.object({
  title: z.string().min(1).max(100),
  content: z.string().min(1),
})

app.post('/api/posts', zValidator('json', postSchema), async (c) => {
  const body = c.req.valid('json')
  return c.json({ post: { id: Date.now(), ...body } }, 201)
})

export default app`,jsCode:`import { Hono } from 'hono'
import { zValidator } from '@hono/zod-validator'
import { z } from 'zod'

const app = new Hono().basePath('/api')

const postSchema = z.object({
  title: z.string().min(1).max(100),
  content: z.string().min(1),
})

app.post('/api/posts', zValidator('json', postSchema), async (c) => {
  const body = c.req.valid('json')
  return c.json({ post: { id: Date.now(), ...body } }, 201)
})

export default app`}),(0,d.jsxs)(c,{children:[`Install `,(0,d.jsx)(o,{children:`zod`}),` and `,(0,d.jsx)(o,{children:`@hono/zod-validator`}),` for request validation with TypeScript inference.`]})]}),(0,d.jsxs)(i,{id:`environment-variables`,title:`Environment Variables`,children:[(0,d.jsxs)(a,{children:[`Bini.js reads env via `,(0,d.jsx)(o,{children:`bini-env`}),`. The `,(0,d.jsx)(o,{children:`getEnv`}),` and `,(0,d.jsx)(o,{children:`requireEnv`}),` helpers read from the Hono context `,(0,d.jsx)(o,{children:`c`}),` via Hono's `,(0,d.jsx)(o,{children:`env(c)`}),` adapter, so they work across Node, Bun, Deno, Vercel Edge, Netlify Edge, and Cloudflare Workers.`]}),(0,d.jsx)(s,{filename:`src/app/api/config.${e}`,tsCode:`import { Hono } from 'hono'
import { getEnv, requireEnv } from 'bini-env'

const app = new Hono().basePath('/api')

app.get('/api/config', (c) => {
  try {
    const apiKey = requireEnv(c, 'MY_API_KEY')
    const appName = getEnv(c, 'APP_NAME') ?? 'Bini.js'
    const debug = getEnv(c, 'DEBUG_MODE') === 'true'

    return c.json({ appName, debug, hasApiKey: !!apiKey })
  } catch (error: any) {
    if (error.message?.includes('[bini-env] Missing required')) {
      return c.json({ error: error.message }, 500)
    }
    return c.json({ error: 'Internal Server Error' }, 500)
  }
})

export default app`,jsCode:`import { Hono } from 'hono'
import { getEnv, requireEnv } from 'bini-env'

const app = new Hono().basePath('/api')

app.get('/api/config', (c) => {
  try {
    const apiKey = requireEnv(c, 'MY_API_KEY')
    const appName = getEnv(c, 'APP_NAME') ?? 'Bini.js'
    const debug = getEnv(c, 'DEBUG_MODE') === 'true'

    return c.json({ appName, debug, hasApiKey: !!apiKey })
  } catch (error) {
    if (error.message?.includes('[bini-env] Missing required')) {
      return c.json({ error: error.message }, 500)
    }
    return c.json({ error: 'Internal Server Error' }, 500)
  }
})

export default app`}),(0,d.jsxs)(c,{children:[(0,d.jsx)(`strong`,{children:`Prefix rules:`}),` no prefix (e.g. `,(0,d.jsx)(o,{children:`MY_API_KEY`}),`) is server-only.`,` `,(0,d.jsx)(o,{children:`BINI_`}),` / `,(0,d.jsx)(o,{children:`VITE_`}),` prefixed variables are also exposed to the client via`,` `,(0,d.jsx)(o,{children:`import.meta.env`}),` - never prefix secrets. See the`,` `,(0,d.jsx)(t,{to:`/docs/environment-variables`,className:`underline`,children:`Environment Variables`}),` `,`page for the full guide.`]})]}),(0,d.jsxs)(i,{id:`error-handling`,title:`Error Handling`,children:[(0,d.jsx)(a,{children:`Handle errors gracefully with Hono's error handling:`}),(0,d.jsx)(s,{filename:`src/app/api/robust/route.${e}`,tsCode:`import { Hono } from 'hono'
import { getEnv } from 'bini-env'

const app = new Hono().basePath('/api')

app.onError((err, c) => {
  const isDev = getEnv(c, 'NODE_ENV') === 'development'
  return c.json(
    {
      error: 'Internal Server Error',
      ...(isDev && { details: err.message }),
    },
    500
  )
})

app.notFound((c) => c.json({ error: 'Not Found' }, 404))

app.get('/api/robust/users/:id', (c) => {
  const id = c.req.param('id')
  if (id === 'admin') {
    return c.json({ error: 'Access denied' }, 403)
  }
  return c.json({ id, name: 'John' })
})

export default app`,jsCode:`import { Hono } from 'hono'
import { getEnv } from 'bini-env'

const app = new Hono().basePath('/api')

app.onError((err, c) => {
  const isDev = getEnv(c, 'NODE_ENV') === 'development'
  return c.json(
    {
      error: 'Internal Server Error',
      ...(isDev && { details: err.message }),
    },
    500
  )
})

app.notFound((c) => c.json({ error: 'Not Found' }, 404))

app.get('/api/robust/users/:id', (c) => {
  const id = c.req.param('id')
  if (id === 'admin') {
    return c.json({ error: 'Access denied' }, 403)
  }
  return c.json({ id, name: 'John' })
})

export default app`})]}),(0,d.jsxs)(i,{id:`when-to-use-hono`,title:`When to Use Hono`,children:[(0,d.jsx)(r,{headers:[`Scenario`,`Recommendation`],rows:[[`Multiple endpoints in one file`,`Hono - Recommended`],[`Need middleware (CORS, auth, logging)`,`Hono - Recommended`],[`Complex routing patterns`,`Hono - Recommended`],[`Production APIs with many routes`,`Hono - Recommended`],[`Single endpoint with simple logic`,`Plain handler`],[`Quick prototypes`,`Plain handler`]]}),(0,d.jsx)(c,{children:`Use Hono for middleware and complex routing. Use a plain handler for a single endpoint. See the Plain Function Handlers page for per-method exports.`})]}),(0,d.jsxs)(`div`,{className:`mt-8 grid gap-3 sm:grid-cols-2`,children:[(0,d.jsxs)(t,{to:`/docs/api-routes`,className:`group block rounded-lg border border-neutral-200 bg-white p-5 transition-colors hover:border-neutral-300 dark:border-neutral-800 dark:bg-black dark:hover:border-neutral-700`,children:[(0,d.jsx)(`h4`,{className:`mb-1 font-medium text-neutral-900 dark:text-neutral-100`,children:`API Routes Overview`}),(0,d.jsx)(`p`,{className:`text-sm text-neutral-500 dark:text-neutral-400`,children:`Files under app/api/ map to /api/*.`})]}),(0,d.jsxs)(t,{to:`/docs/api-plain`,className:`group block rounded-lg border border-neutral-200 bg-white p-5 transition-colors hover:border-neutral-300 dark:border-neutral-800 dark:bg-black dark:hover:border-neutral-700`,children:[(0,d.jsx)(`h4`,{className:`mb-1 font-medium text-neutral-900 dark:text-neutral-100`,children:`Plain Function Handlers`}),(0,d.jsx)(`p`,{className:`text-sm text-neutral-500 dark:text-neutral-400`,children:`Backend endpoints with plain Request/Response handlers.`})]}),(0,d.jsxs)(t,{to:`/docs/api-dynamic`,className:`group block rounded-lg border border-neutral-200 bg-white p-5 transition-colors hover:border-neutral-300 dark:border-neutral-800 dark:bg-black dark:hover:border-neutral-700`,children:[(0,d.jsx)(`h4`,{className:`mb-1 font-medium text-neutral-900 dark:text-neutral-100`,children:`Dynamic API Routes`}),(0,d.jsx)(`p`,{className:`text-sm text-neutral-500 dark:text-neutral-400`,children:`Path parameters and catch-all segments.`})]}),(0,d.jsxs)(t,{to:`/docs/environment-variables`,className:`group block rounded-lg border border-neutral-200 bg-white p-5 transition-colors hover:border-neutral-300 dark:border-neutral-800 dark:bg-black dark:hover:border-neutral-700`,children:[(0,d.jsx)(`h4`,{className:`mb-1 font-medium text-neutral-900 dark:text-neutral-100`,children:`Environment Variables`}),(0,d.jsx)(`p`,{className:`text-sm text-neutral-500 dark:text-neutral-400`,children:`Read secrets with bini-env in your API routes.`})]}),(0,d.jsxs)(t,{to:`/docs/deploying`,className:`group block rounded-lg border border-neutral-200 bg-white p-5 transition-colors hover:border-neutral-300 dark:border-neutral-800 dark:bg-black dark:hover:border-neutral-700`,children:[(0,d.jsx)(`h4`,{className:`mb-1 font-medium text-neutral-900 dark:text-neutral-100`,children:`Deployment`}),(0,d.jsx)(`p`,{className:`text-sm text-neutral-500 dark:text-neutral-400`,children:`Deploy to Node, Vercel, Netlify, Cloudflare, or Deno.`})]}),(0,d.jsxs)(t,{to:`/docs/loaders`,className:`group block rounded-lg border border-neutral-200 bg-white p-5 transition-colors hover:border-neutral-300 dark:border-neutral-800 dark:bg-black dark:hover:border-neutral-700`,children:[(0,d.jsx)(`h4`,{className:`mb-1 font-medium text-neutral-900 dark:text-neutral-100`,children:`Loaders`}),(0,d.jsx)(`p`,{className:`text-sm text-neutral-500 dark:text-neutral-400`,children:`Fetch data before a route renders.`})]})]})]})}function h(){return(0,d.jsx)(n,{title:`Hono Integration`,description:`Build powerful APIs with Hono in Bini.js - file-based routing, middleware, and type safety.`,url:`https://bini.js.org/docs/api-hono`,editUrl:`https://github.com/Binidu01/bini-official/edit/main/src/app/docs/api-hono.tsx`,toc:f,prev:{to:`/docs/api-plain`,title:`Plain Function Handlers`},next:{to:`/docs/api-dynamic`,title:`Dynamic API Routes`},children:(0,d.jsx)(m,{})})}export{h as default};