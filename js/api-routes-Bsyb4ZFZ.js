import{n as e,r as t}from"./index-sN4Vata8.js";import{c as n,f as r,g as i,h as a,m as o,n as s,o as c,r as l,u,v as d,y as f}from"./DocBlocks-CXBpT4su.js";import{l as p}from"./DocVisuals-CKn4ZEZd.js";var m=e(),h=[{id:`overview`,label:`Overview`},{id:`file-structure`,label:`File Structure`},{id:`handler-styles`,label:`Handler Styles`},{id:`request-context`,label:`Request Context`},{id:`dynamic-routes`,label:`Dynamic Routes`},{id:`environment-variables`,label:`Environment Variables`},{id:`deployment`,label:`Deployment`}],g=[`npm`,`pnpm`,`yarn`,`bun`],_=(e,t,n=!0)=>e===`npm`?`npm run ${t}`:e===`bun`&&n?`bun run ${t}`:`${e} ${t}`,v=e=>g.map(t=>({id:t,label:t,command:e(t)}));function y(){let e=d();f();let n=e===`js`?`js`:`ts`;return(0,m.jsxs)(m.Fragment,{children:[(0,m.jsxs)(a,{id:`overview`,title:`Overview`,children:[(0,m.jsxs)(o,{children:[`Place `,(0,m.jsx)(s,{children:`.ts`}),` or `,(0,m.jsx)(s,{children:`.js`}),` files in `,(0,m.jsx)(s,{children:`src/app/api/`}),` and they become routes at`,` `,(0,m.jsx)(s,{children:`/api/*`}),`. Every handler receives a standard Web `,(0,m.jsx)(s,{children:`Request`}),` and a context object.`]}),(0,m.jsx)(i,{headers:[`File`,`Route`],rows:[[`src/app/api/users/route.${n}`,`/api/users`],[`src/app/api/users/[id].${n}`,`/api/users/:id`],[`src/app/api/search.${n}`,`/api/search`],[`src/app/api/files/[...path].${n}`,`/api/files/*`]]}),(0,m.jsx)(l,{children:`Static routes match before dynamic ones, and dynamic ones before catch-alls.`})]}),(0,m.jsxs)(a,{id:`file-structure`,title:`File Structure`,children:[(0,m.jsxs)(o,{children:[`The filename becomes the last path segment under `,(0,m.jsx)(s,{children:`/api/`}),`. Use a`,` `,(0,m.jsxs)(s,{children:[`route.$`,n]}),` file inside a folder for the parent path. API files are marked with the `,(0,m.jsx)(s,{children:`ƒ`}),` icon.`]}),(0,m.jsx)(p,{fileWidth:260,rows:[{n:`app`},{n:`api`,d:1},{n:`search.${n}`,d:2,fn:!0,url:`/api/search`,dot:!0},{n:`users`,d:2},{n:`route.${n}`,d:3,fn:!0,url:`/api/users`},{n:`[id].${n}`,d:3,fn:!0,url:`/api/users/:id`},{n:`files`,d:2},{n:`[...path].${n}`,d:3,fn:!0,url:`/api/files/*`}]}),(0,m.jsxs)(l,{children:[`Files and folders starting with `,(0,m.jsx)(s,{children:`_`}),` are ignored and do not become routes.`]})]}),(0,m.jsxs)(a,{id:`handler-styles`,title:`Handler Styles`,children:[(0,m.jsxs)(o,{children:[`Two handler styles are documented. Both receive a Web `,(0,m.jsx)(s,{children:`Request`}),` and return a`,` `,(0,m.jsx)(s,{children:`Response`}),`.`]}),(0,m.jsx)(u,{className:`mt-6 mb-3`,children:`1. Per-method exports`}),(0,m.jsxs)(o,{children:[`Export `,(0,m.jsx)(s,{children:`GET`}),`, `,(0,m.jsx)(s,{children:`POST`}),`, `,(0,m.jsx)(s,{children:`PUT`}),`, `,(0,m.jsx)(s,{children:`PATCH`}),`, or `,(0,m.jsx)(s,{children:`DELETE`}),`. The second argument is the context object, which contains `,(0,m.jsx)(s,{children:`params`}),`.`]}),(0,m.jsx)(c,{filename:`src/app/api/users/route.${n}`,tsCode:`const users = [
  { id: '1', name: 'Ada' },
  { id: '2', name: 'Linus' },
]

export async function GET() {
  return Response.json({ users })
}

export async function POST(request: Request) {
  let body: any
  try {
    body = await request.json()
  } catch {
    return Response.json({ error: 'Invalid JSON' }, { status: 400 })
  }
  return Response.json(
    { created: { id: String(users.length + 1), ...body } },
    { status: 201 }
  )
}`,jsCode:`const users = [
  { id: '1', name: 'Ada' },
  { id: '2', name: 'Linus' },
]

export async function GET() {
  return Response.json({ users })
}

export async function POST(request) {
  let body
  try {
    body = await request.json()
  } catch {
    return Response.json({ error: 'Invalid JSON' }, { status: 400 })
  }
  return Response.json(
    { created: { id: String(users.length + 1), ...body } },
    { status: 201 }
  )
}`}),(0,m.jsx)(u,{className:`mt-6 mb-3`,children:`2. Default export with a fetch method`}),(0,m.jsxs)(o,{children:[`A default export with a `,(0,m.jsx)(s,{children:`fetch`}),` method handles every request. This is how you mount a Hono app: call `,(0,m.jsx)(s,{children:`.basePath('/api')`}),` on the Hono instance and write routes with the full `,(0,m.jsx)(s,{children:`/api/`}),` path, so they match the URL the file is served at.`]}),(0,m.jsx)(c,{filename:`src/app/api/hello.${n}`,tsCode:`import { Hono } from 'hono'

const app = new Hono().basePath('/api')

app.all('/hello', (c) =>
  c.json({
    message: 'Hello from Bini.js!',
    timestamp: new Date().toISOString(),
    method: c.req.method,
  })
)

export default app`,jsCode:`import { Hono } from 'hono'

const app = new Hono().basePath('/api')

app.all('/hello', (c) =>
  c.json({
    message: 'Hello from Bini.js!',
    timestamp: new Date().toISOString(),
    method: c.req.method,
  })
)

export default app`}),(0,m.jsx)(c,{filename:`src/app/api/users/route.${n}`,tsCode:`import { Hono } from 'hono'

const app = new Hono().basePath('/api')

app.get('/api/users', (c) => c.json({ users: [] }))
app.post('/api/users', async (c) => {
  const body = await c.req.json()
  return c.json({ created: body }, 201)
})

export default app`,jsCode:`import { Hono } from 'hono'

const app = new Hono().basePath('/api')

app.get('/api/users', (c) => c.json({ users: [] }))
app.post('/api/users', async (c) => {
  const body = await c.req.json()
  return c.json({ created: body }, 201)
})

export default app`}),(0,m.jsx)(c,{filename:`src/app/api/ping.${n} - plain default fetch object`,tsCode:`export default {
  async fetch(request: Request) {
    return Response.json({ style: 'default-fetch', method: request.method })
  },
}`,jsCode:`export default {
  async fetch(request) {
    return Response.json({ style: 'default-fetch', method: request.method })
  },
}`}),(0,m.jsxs)(l,{children:[`The `,(0,m.jsx)(s,{children:`.basePath('/api')`}),` call is required when mounting a Hono app from a file under `,(0,m.jsx)(s,{children:`src/app/api/`}),`. Without it, the app would expect `,(0,m.jsx)(s,{children:`/users`}),` instead of`,` `,(0,m.jsx)(s,{children:`/api/users`}),` and every request would 404. If a file also exports named method handlers (like `,(0,m.jsx)(s,{children:`GET`}),`), those win for their methods; the default `,(0,m.jsx)(s,{children:`fetch`}),` `,`handles the rest.`]})]}),(0,m.jsxs)(a,{id:`request-context`,title:`Request Context`,children:[(0,m.jsx)(o,{children:`The second argument passed to every handler is a context object. The documented fields are:`}),(0,m.jsx)(i,{headers:[`Field`,`Type`,`Description`],rows:[[`params`,`object`,`Dynamic route params (e.g. { id: "123" })`],[`waitUntil?`,`function`,`Extends the request lifetime for background work, when the host provides it`]]}),(0,m.jsx)(c,{filename:`src/app/api/users/[id].${n}`,tsCode:`export function GET(
  request: Request,
  ctx: { params: { id: string } }
) {
  return Response.json({ id: ctx.params.id })
}`,jsCode:`export function GET(request, ctx) {
  return Response.json({ id: ctx.params.id })
}`}),(0,m.jsxs)(o,{children:[`For query strings, read them from the URL: `,(0,m.jsx)(s,{children:`new URL(request.url).searchParams`}),`.`]}),(0,m.jsx)(c,{filename:`src/app/api/search.${n}`,tsCode:`export function GET(request: Request) {
  const params = new URL(request.url).searchParams
  return Response.json({
    q: params.get('q'),
    tags: params.getAll('tag'),
  })
}`,jsCode:`export function GET(request) {
  const params = new URL(request.url).searchParams
  return Response.json({
    q: params.get('q'),
    tags: params.getAll('tag'),
  })
}`})]}),(0,m.jsxs)(a,{id:`dynamic-routes`,title:`Dynamic Routes`,children:[(0,m.jsxs)(o,{children:[(0,m.jsx)(s,{children:`[id]`}),` folders or files create dynamic segments. `,(0,m.jsx)(s,{children:`[...path]`}),` matches the remaining segments, and the value is available on `,(0,m.jsx)(s,{children:`ctx.params`}),` under the name written in the file.`]}),(0,m.jsx)(c,{filename:`src/app/api/files/[...path].${n}`,tsCode:`export async function GET(
  request: Request,
  ctx: { params: { path: string } }
) {
  return Response.json({
    path: ctx.params.path,
    segments: ctx.params.path.split('/'),
  })
}`,jsCode:`export async function GET(request, ctx) {
  return Response.json({
    path: ctx.params.path,
    segments: ctx.params.path.split('/'),
  })
}`}),(0,m.jsxs)(l,{children:[`Catch-all segments are URL-decoded before they reach `,(0,m.jsx)(s,{children:`ctx.params`}),`.`]})]}),(0,m.jsxs)(a,{id:`environment-variables`,title:`Environment Variables`,children:[(0,m.jsxs)(o,{children:[`Bini.js uses `,(0,m.jsx)(s,{children:`bini-env`}),` to read environment variables inside API routes. The`,` `,(0,m.jsx)(s,{children:`getEnv`}),` and `,(0,m.jsx)(s,{children:`requireEnv`}),` helpers read from the Hono context `,(0,m.jsx)(s,{children:`c`}),` via Hono's `,(0,m.jsx)(s,{children:`env(c)`}),` adapter, so they work across Node, Bun, Deno, Vercel Edge, Netlify Edge, and Cloudflare Workers without any code changes.`]}),(0,m.jsx)(c,{filename:`src/app/api/email.${n}`,tsCode:`import { Hono } from 'hono'
import { getEnv, requireEnv } from 'bini-env'

const app = new Hono().basePath('/api')

app.post('/api/email', async (c) => {
  try {
    // Required: throws if missing or empty
    const smtpHost = requireEnv(c, 'SMTP_HOST')
    const smtpPass = requireEnv(c, 'SMTP_PASS')

    // Optional: use ?? to provide a default
    const smtpPort = parseInt(getEnv(c, 'SMTP_PORT') ?? '587')
    const debug = getEnv(c, 'DEBUG_MODE') === 'true'

    // ... send email
    return c.json({ sent: true, port: smtpPort, debug })
  } catch (error: any) {
    if (error.message?.includes('[bini-env] Missing required')) {
      return c.json({ error: error.message }, 500)
    }
    return c.json({ error: 'Failed to send email.' }, 500)
  }
})

export default app`,jsCode:`import { Hono } from 'hono'
import { getEnv, requireEnv } from 'bini-env'

const app = new Hono().basePath('/api')

app.post('/api/email', async (c) => {
  try {
    // Required: throws if missing or empty
    const smtpHost = requireEnv(c, 'SMTP_HOST')
    const smtpPass = requireEnv(c, 'SMTP_PASS')

    // Optional: use ?? to provide a default
    const smtpPort = parseInt(getEnv(c, 'SMTP_PORT') ?? '587')
    const debug = getEnv(c, 'DEBUG_MODE') === 'true'

    // ... send email
    return c.json({ sent: true, port: smtpPort, debug })
  } catch (error) {
    if (error.message?.includes('[bini-env] Missing required')) {
      return c.json({ error: error.message }, 500)
    }
    return c.json({ error: 'Failed to send email.' }, 500)
  }
})

export default app`}),(0,m.jsx)(u,{className:`mt-6 mb-3`,children:`Reading without a Hono context`}),(0,m.jsxs)(o,{children:[(0,m.jsx)(s,{children:`getEnv`}),` and `,(0,m.jsx)(s,{children:`requireEnv`}),` also accept a plain object or`,` `,(0,m.jsx)(s,{children:`undefined`}),` / `,(0,m.jsx)(s,{children:`null`}),`. With no source, they fall back to`,` `,(0,m.jsx)(s,{children:`process.env`}),` (or `,(0,m.jsx)(s,{children:`Deno.env`}),`).`]}),(0,m.jsx)(c,{code:`getEnv(c, 'KEY')                 // Hono context: read through Hono's env(c) adapter
getEnv({ KEY: 'value' }, 'KEY')  // plain object: read from it directly
getEnv(undefined, 'KEY')         // no source: read from process.env (or Deno.env)`}),(0,m.jsxs)(l,{children:[(0,m.jsx)(`strong`,{children:`Prefix rules:`}),` variables with no prefix (e.g.`,` `,(0,m.jsx)(s,{children:`DATABASE_URL`}),`) are `,(0,m.jsx)(`em`,{children:`not`}),` exposed to the browser and are read server-side only. Variables starting with `,(0,m.jsx)(s,{children:`BINI_`}),` or `,(0,m.jsx)(s,{children:`VITE_`}),` are exposed to the client via`,` `,(0,m.jsx)(s,{children:`import.meta.env`}),`. Never prefix secrets - `,(0,m.jsx)(s,{children:`bini-env`}),` warns you if a name looks like a secret but has a public prefix. See the`,` `,(0,m.jsx)(t,{to:`/docs/environment-variables`,className:`underline`,children:`Environment Variables`}),` `,`page for the full guide.`]}),(0,m.jsx)(u,{className:`mt-6 mb-3`,children:`Multi-variable helpers`}),(0,m.jsxs)(o,{children:[`Use `,(0,m.jsx)(s,{children:`checkEnv`}),` to validate several optional variables at once, or`,` `,(0,m.jsx)(s,{children:`requireEnvs`}),` to require several at once.`]}),(0,m.jsx)(c,{code:`import { checkEnv, requireEnvs } from 'bini-env'

// Non-throwing: returns { ok, missing }
const { ok, missing } = checkEnv(c, ['DATABASE_URL', 'REDIS_URL', 'SESSION_SECRET'])
if (!ok) return c.json({ error: \`Missing: \${missing.join(', ')}\` }, 500)

// Throwing: returns a record of key -> value
const { DATABASE_URL, REDIS_URL } = requireEnvs(c, ['DATABASE_URL', 'REDIS_URL'])`})]}),(0,m.jsxs)(a,{id:`deployment`,title:`Deployment`,children:[(0,m.jsxs)(o,{children:[`The production build compiles API routes into `,(0,m.jsx)(s,{children:`dist/api/`}),`. On Node, the production server reads that output directly. For other platforms, use the deploy command:`]}),(0,m.jsx)(r,{tabs:v(e=>`$ ${_(e,`deploy`)}`)}),(0,m.jsxs)(l,{children:[`See the`,` `,(0,m.jsx)(t,{to:`/docs/deploying`,className:`underline`,children:`Deployment`}),` `,`page for the full platform-by-platform guide.`]})]}),(0,m.jsxs)(`div`,{className:`mt-8 grid gap-3 sm:grid-cols-2`,children:[(0,m.jsxs)(t,{to:`/docs/api-plain`,className:`group block rounded-lg border border-neutral-200 bg-white p-5 transition-colors hover:border-neutral-300 dark:border-neutral-800 dark:bg-black dark:hover:border-neutral-700`,children:[(0,m.jsx)(`h4`,{className:`mb-1 font-medium text-neutral-900 dark:text-neutral-100`,children:`Plain Function Handlers`}),(0,m.jsx)(`p`,{className:`text-sm text-neutral-500 dark:text-neutral-400`,children:`Backend endpoints with plain Request/Response handlers.`})]}),(0,m.jsxs)(t,{to:`/docs/api-hono`,className:`group block rounded-lg border border-neutral-200 bg-white p-5 transition-colors hover:border-neutral-300 dark:border-neutral-800 dark:bg-black dark:hover:border-neutral-700`,children:[(0,m.jsx)(`h4`,{className:`mb-1 font-medium text-neutral-900 dark:text-neutral-100`,children:`Hono Integration`}),(0,m.jsx)(`p`,{className:`text-sm text-neutral-500 dark:text-neutral-400`,children:`Build API routes with the Hono framework.`})]}),(0,m.jsxs)(t,{to:`/docs/api-dynamic`,className:`group block rounded-lg border border-neutral-200 bg-white p-5 transition-colors hover:border-neutral-300 dark:border-neutral-800 dark:bg-black dark:hover:border-neutral-700`,children:[(0,m.jsx)(`h4`,{className:`mb-1 font-medium text-neutral-900 dark:text-neutral-100`,children:`Dynamic API Routes`}),(0,m.jsx)(`p`,{className:`text-sm text-neutral-500 dark:text-neutral-400`,children:`Path parameters and catch-all segments.`})]}),(0,m.jsxs)(t,{to:`/docs/environment-variables`,className:`group block rounded-lg border border-neutral-200 bg-white p-5 transition-colors hover:border-neutral-300 dark:border-neutral-800 dark:bg-black dark:hover:border-neutral-700`,children:[(0,m.jsx)(`h4`,{className:`mb-1 font-medium text-neutral-900 dark:text-neutral-100`,children:`Environment Variables`}),(0,m.jsx)(`p`,{className:`text-sm text-neutral-500 dark:text-neutral-400`,children:`Read secrets in your API routes with bini-env.`})]}),(0,m.jsxs)(t,{to:`/docs/deploying`,className:`group block rounded-lg border border-neutral-200 bg-white p-5 transition-colors hover:border-neutral-300 dark:border-neutral-800 dark:bg-black dark:hover:border-neutral-700`,children:[(0,m.jsx)(`h4`,{className:`mb-1 font-medium text-neutral-900 dark:text-neutral-100`,children:`Deployment`}),(0,m.jsx)(`p`,{className:`text-sm text-neutral-500 dark:text-neutral-400`,children:`Deploy to Node, Vercel, Netlify, Cloudflare, or Deno.`})]}),(0,m.jsxs)(t,{to:`/docs/loaders`,className:`group block rounded-lg border border-neutral-200 bg-white p-5 transition-colors hover:border-neutral-300 dark:border-neutral-800 dark:bg-black dark:hover:border-neutral-700`,children:[(0,m.jsx)(`h4`,{className:`mb-1 font-medium text-neutral-900 dark:text-neutral-100`,children:`Loaders`}),(0,m.jsx)(`p`,{className:`text-sm text-neutral-500 dark:text-neutral-400`,children:`Fetch data before a route renders.`})]})]})]})}function b(){return(0,m.jsx)(n,{title:`API Routes Overview`,description:`Backend endpoints with per-method exports or a default fetch object. Files under app/api/ map to /api/*.`,url:`https://bini.js.org/docs/api-routes`,editUrl:`https://github.com/Binidu01/bini-official/edit/main/src/app/docs/api-routes.tsx`,toc:h,prev:{to:`/docs/icons`,title:`Icons & Favicons`},next:{to:`/docs/api-plain`,title:`Plain Function Handlers`},children:(0,m.jsx)(y,{})})}export{b as default};