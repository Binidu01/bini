import{n as e,r as t}from"./index-sN4Vata8.js";import{c as n,g as r,h as i,m as a,n as o,o as s,r as c,v as l}from"./DocBlocks-CXBpT4su.js";import{l as u}from"./DocVisuals-CKn4ZEZd.js";var d=e(),f=[{id:`overview`,label:`Overview`},{id:`basic-handler`,label:`Basic Handler`},{id:`route-mapping`,label:`Route Mapping`},{id:`request-context`,label:`Request Context`},{id:`handling-methods`,label:`Handling HTTP Methods`},{id:`per-method-exports`,label:`Per-Method Exports`},{id:`reading-request`,label:`Reading Request Data`},{id:`sending-responses`,label:`Sending Responses`},{id:`dynamic-routes`,label:`Dynamic Routes`},{id:`catch-all`,label:`Catch-all Routes`},{id:`environment-variables`,label:`Environment Variables`},{id:`error-handling`,label:`Error Handling`},{id:`when-to-use`,label:`When to Use Plain Handlers`}];function p(){let e=l()===`js`?`js`:`ts`;return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsxs)(i,{id:`overview`,title:`Overview`,children:[(0,d.jsxs)(a,{children:[`Plain handlers are the simplest way to create API routes. Export a named method handler from a file in `,(0,d.jsx)(o,{children:`src/app/api/`}),` and it becomes an endpoint at `,(0,d.jsx)(o,{children:`/api/*`}),`. Ideal for single endpoints that do not need Hono middleware or nested routing.`]}),(0,d.jsxs)(c,{children:[(0,d.jsx)(`strong`,{children:`File-based routing:`}),` `,(0,d.jsx)(o,{children:`src/app/api/hello.ts`}),` is served at`,` `,(0,d.jsx)(o,{children:`/api/hello`}),`. There is no bare `,(0,d.jsx)(o,{children:`/api`}),` root route.`]})]}),(0,d.jsxs)(i,{id:`basic-handler`,title:`Basic Handler`,children:[(0,d.jsxs)(a,{children:[`Export a function named after the HTTP method it handles, like `,(0,d.jsx)(o,{children:`GET`}),` or`,` `,(0,d.jsx)(o,{children:`POST`}),`. The file path sets the route - the function signature is`,` `,(0,d.jsx)(o,{children:`(request, ctx) => Response`}),`.`]}),(0,d.jsx)(s,{filename:`src/app/api/hello.${e}`,tsCode:`export async function GET(request: Request) {
  return Response.json({
    message: 'hello',
    method: request.method,
  })
}`,jsCode:`export async function GET(request) {
  return Response.json({
    message: 'hello',
    method: request.method,
  })
}`}),(0,d.jsxs)(a,{children:[`This creates `,(0,d.jsx)(o,{children:`/api/hello`}),`. Only the methods you export are handled. If you want a single handler that responds to every method, use`,` `,(0,d.jsx)(o,{children:`export default { async fetch(request) { ... } }`}),` instead.`]}),(0,d.jsx)(s,{filename:`src/app/api/hello.${e} - catch-all with a default fetch`,tsCode:`export default {
  async fetch(request: Request) {
    return Response.json({
      message: 'hello',
      method: request.method,
    })
  },
}`,jsCode:`export default {
  async fetch(request) {
    return Response.json({
      message: 'hello',
      method: request.method,
    })
  },
}`})]}),(0,d.jsxs)(i,{id:`route-mapping`,title:`Route Mapping`,children:[(0,d.jsx)(a,{children:`File structure maps directly to API paths:`}),(0,d.jsx)(u,{fileWidth:260,rows:[{n:`app`},{n:`api`,d:1},{n:`hello.${e}`,d:2,fn:!0,url:`/api/hello`,dot:!0},{n:`users`,d:2},{n:`route.${e}`,d:3,fn:!0,url:`/api/users`},{n:`[id].${e}`,d:3,fn:!0,url:`/api/users/:id`},{n:`files`,d:2},{n:`[...path].${e}`,d:3,fn:!0,url:`/api/files/*`}]}),(0,d.jsx)(r,{headers:[`File Path`,`API Route`],rows:[[`src/app/api/hello.${e}`,`/api/hello`],[`src/app/api/users/route.${e}`,`/api/users`],[`src/app/api/users/[id].${e}`,`/api/users/:id`],[`src/app/api/files/[...path].${e}`,`/api/files/*`]]})]}),(0,d.jsxs)(i,{id:`request-context`,title:`Request Context`,children:[(0,d.jsx)(a,{children:`Every handler receives a second argument with the route context. Use it for dynamic path params. Query strings come from the URL.`}),(0,d.jsx)(r,{headers:[`Field`,`Type`,`Description`],rows:[[`params`,`object`,`Dynamic route params (e.g. { id: "123" })`],[`waitUntil?`,`function`,`Extends the request lifetime for background work, when the host provides it`]]})]}),(0,d.jsxs)(i,{id:`handling-methods`,title:`Handling HTTP Methods`,children:[(0,d.jsxs)(a,{children:[`Export a function for each HTTP verb you handle. Each one receives the same`,` `,(0,d.jsx)(o,{children:`Request`}),` and context object.`]}),(0,d.jsx)(s,{filename:`src/app/api/posts.${e}`,tsCode:`export function GET() {
  return Response.json({ posts: [] })
}

export async function POST(request: Request) {
  const body = await request.json()
  return Response.json({ message: 'Post created', body }, { status: 201 })
}

export function PUT() {
  return Response.json({ message: 'Post updated' })
}

export function DELETE() {
  return Response.json({ message: 'Post deleted' })
}`,jsCode:`export function GET() {
  return Response.json({ posts: [] })
}

export async function POST(request) {
  const body = await request.json()
  return Response.json({ message: 'Post created', body }, { status: 201 })
}

export function PUT() {
  return Response.json({ message: 'Post updated' })
}

export function DELETE() {
  return Response.json({ message: 'Post deleted' })
}`}),(0,d.jsx)(r,{headers:[`Method`,`Typical Use`],rows:[[`GET`,`Retrieve data`],[`POST`,`Create new data`],[`PUT`,`Replace existing data`],[`PATCH`,`Partially update data`],[`DELETE`,`Remove data`]]})]}),(0,d.jsxs)(i,{id:`per-method-exports`,title:`Per-Method Exports`,children:[(0,d.jsxs)(a,{children:[`Export a separate function for each HTTP verb. Each one is a plain function that receives the same `,(0,d.jsx)(o,{children:`Request`}),` and context object, and returns a `,(0,d.jsx)(o,{children:`Response`}),`. This is the documented handler style - there is no `,(0,d.jsx)(o,{children:`export default function handler()`}),` `,`form.`]}),(0,d.jsx)(s,{filename:`src/app/api/users/route.${e}`,tsCode:`const users = [
  { id: '1', name: 'Ada' },
  { id: '2', name: 'Linus' },
]

export function GET() {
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

export function GET() {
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
}`}),(0,d.jsx)(a,{children:`The context object is passed as the second argument, exactly like any other handler:`}),(0,d.jsx)(s,{filename:`src/app/api/users/[id].${e}`,tsCode:`export function GET(
  request: Request,
  ctx: { params: { id: string } }
) {
  return Response.json({ id: ctx.params.id })
}`,jsCode:`export function GET(request, ctx) {
  return Response.json({ id: ctx.params.id })
}`}),(0,d.jsx)(r,{headers:[`Behavior`,`Details`],rows:[[`Supported exports`,`GET, POST, PUT, PATCH, DELETE`],[`Default fetch fallback`,`Optional: a default { fetch } handles methods not exported`],[`Precedence`,`Named method exports win over the default fetch for their method`]]})]}),(0,d.jsxs)(i,{id:`reading-request`,title:`Reading Request Data`,children:[(0,d.jsx)(a,{children:`Body, headers, and query params:`}),(0,d.jsx)(s,{filename:`src/app/api/echo.${e}`,tsCode:`export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  const userAgent = request.headers.get('User-Agent')
  const url = new URL(request.url)
  const page = url.searchParams.get('page')

  return Response.json({
    method: request.method,
    body,
    headers: { userAgent },
    query: { page },
  })
}`,jsCode:`export async function POST(request) {
  const body = await request.json().catch(() => null)
  const userAgent = request.headers.get('User-Agent')
  const url = new URL(request.url)
  const page = url.searchParams.get('page')

  return Response.json({
    method: request.method,
    body,
    headers: { userAgent },
    query: { page },
  })
}`})]}),(0,d.jsxs)(i,{id:`sending-responses`,title:`Sending Responses`,children:[(0,d.jsx)(a,{children:`Common response patterns:`}),(0,d.jsx)(s,{filename:`src/app/api/responses.${e}`,tsCode:`export function GET() {
  // JSON
  return Response.json({ message: 'Hello JSON' })

  // Plain text
  // return new Response('Hello Text', {
  //   headers: { 'Content-Type': 'text/plain' },
  // })

  // Custom status
  // return Response.json({ message: 'Created' }, { status: 201 })

  // Redirect
  // return Response.redirect('https://example.com', 302)
}`,jsCode:`export function GET() {
  // JSON
  return Response.json({ message: 'Hello JSON' })

  // Plain text
  // return new Response('Hello Text', {
  //   headers: { 'Content-Type': 'text/plain' },
  // })

  // Custom status
  // return Response.json({ message: 'Created' }, { status: 201 })

  // Redirect
  // return Response.redirect('https://example.com', 302)
}`})]}),(0,d.jsxs)(i,{id:`dynamic-routes`,title:`Dynamic Routes`,children:[(0,d.jsxs)(a,{children:[`Path params are available in the context object, not a header. Use `,(0,d.jsx)(o,{children:`ctx.params`}),`:`]}),(0,d.jsx)(s,{filename:`src/app/api/posts/[id].${e}`,tsCode:`export function GET(
  request: Request,
  ctx: { params: { id: string } }
) {
  return Response.json({ id: ctx.params.id, title: \`Post \${ctx.params.id}\` })
}`,jsCode:"export function GET(request, ctx) {\n  return Response.json({ id: ctx.params.id, title: `Post ${ctx.params.id}` })\n}"})]}),(0,d.jsxs)(i,{id:`catch-all`,title:`Catch-all Routes`,children:[(0,d.jsxs)(a,{children:[(0,d.jsx)(o,{children:`[...path]`}),` handles unmatched `,(0,d.jsx)(o,{children:`/api/*`}),` paths. The catch-all value is available on `,(0,d.jsx)(o,{children:`ctx.params`}),` under the name written in the file.`]}),(0,d.jsx)(s,{filename:`src/app/api/files/[...path].${e}`,tsCode:`export async function GET(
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
}`}),(0,d.jsxs)(c,{children:[`Catch-all segments are URL-decoded before they reach `,(0,d.jsx)(o,{children:`ctx.params`}),`.`]})]}),(0,d.jsxs)(i,{id:`environment-variables`,title:`Environment Variables`,children:[(0,d.jsxs)(a,{children:[`Bini.js reads env via `,(0,d.jsx)(o,{children:`bini-env`}),`. The `,(0,d.jsx)(o,{children:`getEnv`}),` and `,(0,d.jsx)(o,{children:`requireEnv`}),` helpers read from the Hono context `,(0,d.jsx)(o,{children:`c`}),` via Hono's `,(0,d.jsx)(o,{children:`env(c)`}),` adapter, so they work across Node, Bun, Deno, Vercel Edge, Netlify Edge, and Cloudflare Workers.`]}),(0,d.jsx)(s,{filename:`src/app/api/config.${e}`,tsCode:`import { getEnv, requireEnv } from 'bini-env'

export async function GET(c: any) {
  try {
    const apiKey = requireEnv(c, 'MY_API_KEY')
    const debug = getEnv(c, 'DEBUG_MODE') === 'true'
    const appName = getEnv(c, 'APP_NAME') ?? 'Bini.js'

    return Response.json({ appName, debug, hasKey: !!apiKey })
  } catch (error: any) {
    if (error.message?.includes('[bini-env] Missing required')) {
      return Response.json({ error: error.message }, 500)
    }
    return Response.json({ error: 'Internal Server Error' }, 500)
  }
}`,jsCode:`import { getEnv, requireEnv } from 'bini-env'

export async function GET(c) {
  try {
    const apiKey = requireEnv(c, 'MY_API_KEY')
    const debug = getEnv(c, 'DEBUG_MODE') === 'true'
    const appName = getEnv(c, 'APP_NAME') ?? 'Bini.js'

    return Response.json({ appName, debug, hasKey: !!apiKey })
  } catch (error) {
    if (error.message?.includes('[bini-env] Missing required')) {
      return Response.json({ error: error.message }, 500)
    }
    return Response.json({ error: 'Internal Server Error' }, 500)
  }
}`}),(0,d.jsxs)(c,{children:[`Prefix rules: no prefix (`,(0,d.jsx)(o,{children:`MY_API_KEY`}),`) is server-only; `,(0,d.jsx)(o,{children:`BINI_`}),` / `,(0,d.jsx)(o,{children:`VITE_`}),` `,`prefixed variables are also exposed to the client via `,(0,d.jsx)(o,{children:`import.meta.env`}),`. Never prefix secrets - `,(0,d.jsx)(o,{children:`bini-env`}),` warns you if a name looks like a secret but has a public prefix. See the`,` `,(0,d.jsx)(t,{to:`/docs/environment-variables`,className:`underline`,children:`Environment Variables`}),` `,`page for the full guide.`]})]}),(0,d.jsxs)(i,{id:`error-handling`,title:`Error Handling`,children:[(0,d.jsx)(a,{children:`Validate input and catch unexpected failures:`}),(0,d.jsx)(s,{filename:`src/app/api/safe.${e}`,tsCode:`import { getEnv } from 'bini-env'

export async function POST(request: Request, ctx: any) {
  try {
    const body = await request.json()

    if (!body.email) {
      return Response.json({ error: 'Email is required' }, { status: 400 })
    }

    return Response.json({ success: true })
  } catch (error: any) {
    const isDev = getEnv(ctx, 'NODE_ENV') === 'development'
    return Response.json(
      {
        error: 'Internal Server Error',
        ...(isDev && { details: error.message }),
      },
      { status: 500 }
    )
  }
}`,jsCode:`import { getEnv } from 'bini-env'

export async function POST(request, ctx) {
  try {
    const body = await request.json()

    if (!body.email) {
      return Response.json({ error: 'Email is required' }, { status: 400 })
    }

    return Response.json({ success: true })
  } catch (error) {
    const isDev = getEnv(ctx, 'NODE_ENV') === 'development'
    return Response.json(
      {
        error: 'Internal Server Error',
        ...(isDev && { details: error.message }),
      },
      { status: 500 }
    )
  }
}`})]}),(0,d.jsxs)(i,{id:`when-to-use`,title:`When to Use Plain Handlers`,children:[(0,d.jsx)(r,{headers:[`Scenario`,`Recommendation`],rows:[[`Single endpoint with simple logic`,`Plain handler`],[`Quick prototypes`,`Plain handler`],[`Simple CRUD`,`Plain handler`],[`Method-based dispatch without branching`,`Plain handler (per-method exports)`],[`Multiple endpoints in one file`,`Use Hono`],[`Need middleware`,`Use Hono`],[`Complex routing`,`Use Hono`],[`Large production API surface`,`Use Hono`]]}),(0,d.jsx)(c,{children:`Start with plain handlers. Switch to Hono when you need middleware, nested routes, or larger organization.`})]}),(0,d.jsxs)(`div`,{className:`mt-8 grid gap-3 sm:grid-cols-2`,children:[(0,d.jsxs)(t,{to:`/docs/api-routes`,className:`group block rounded-lg border border-neutral-200 bg-white p-5 transition-colors hover:border-neutral-300 dark:border-neutral-800 dark:bg-black dark:hover:border-neutral-700`,children:[(0,d.jsx)(`h4`,{className:`mb-1 font-medium text-neutral-900 dark:text-neutral-100`,children:`API Routes Overview`}),(0,d.jsx)(`p`,{className:`text-sm text-neutral-500 dark:text-neutral-400`,children:`Files under app/api/ map to /api/*.`})]}),(0,d.jsxs)(t,{to:`/docs/api-hono`,className:`group block rounded-lg border border-neutral-200 bg-white p-5 transition-colors hover:border-neutral-300 dark:border-neutral-800 dark:bg-black dark:hover:border-neutral-700`,children:[(0,d.jsx)(`h4`,{className:`mb-1 font-medium text-neutral-900 dark:text-neutral-100`,children:`Hono Integration`}),(0,d.jsx)(`p`,{className:`text-sm text-neutral-500 dark:text-neutral-400`,children:`Build API routes with the Hono framework.`})]}),(0,d.jsxs)(t,{to:`/docs/api-dynamic`,className:`group block rounded-lg border border-neutral-200 bg-white p-5 transition-colors hover:border-neutral-300 dark:border-neutral-800 dark:bg-black dark:hover:border-neutral-700`,children:[(0,d.jsx)(`h4`,{className:`mb-1 font-medium text-neutral-900 dark:text-neutral-100`,children:`Dynamic API Routes`}),(0,d.jsx)(`p`,{className:`text-sm text-neutral-500 dark:text-neutral-400`,children:`Path parameters and catch-all segments.`})]}),(0,d.jsxs)(t,{to:`/docs/environment-variables`,className:`group block rounded-lg border border-neutral-200 bg-white p-5 transition-colors hover:border-neutral-300 dark:border-neutral-800 dark:bg-black dark:hover:border-neutral-700`,children:[(0,d.jsx)(`h4`,{className:`mb-1 font-medium text-neutral-900 dark:text-neutral-100`,children:`Environment Variables`}),(0,d.jsx)(`p`,{className:`text-sm text-neutral-500 dark:text-neutral-400`,children:`Read secrets in your API routes with bini-env.`})]}),(0,d.jsxs)(t,{to:`/docs/deploying`,className:`group block rounded-lg border border-neutral-200 bg-white p-5 transition-colors hover:border-neutral-300 dark:border-neutral-800 dark:bg-black dark:hover:border-neutral-700`,children:[(0,d.jsx)(`h4`,{className:`mb-1 font-medium text-neutral-900 dark:text-neutral-100`,children:`Deployment`}),(0,d.jsx)(`p`,{className:`text-sm text-neutral-500 dark:text-neutral-400`,children:`Deploy to Node, Vercel, Netlify, Cloudflare, or Deno.`})]}),(0,d.jsxs)(t,{to:`/docs/loaders`,className:`group block rounded-lg border border-neutral-200 bg-white p-5 transition-colors hover:border-neutral-300 dark:border-neutral-800 dark:bg-black dark:hover:border-neutral-700`,children:[(0,d.jsx)(`h4`,{className:`mb-1 font-medium text-neutral-900 dark:text-neutral-100`,children:`Loaders`}),(0,d.jsx)(`p`,{className:`text-sm text-neutral-500 dark:text-neutral-400`,children:`Fetch data before a route renders.`})]})]})]})}function m(){return(0,d.jsx)(n,{title:`Plain Function Handlers`,description:`Simple API endpoints with per-method exports or a default fetch object.`,url:`https://bini.js.org/docs/api-plain`,editUrl:`https://github.com/Binidu01/bini-official/edit/main/src/app/docs/api-plain.tsx`,toc:f,prev:{to:`/docs/api-routes`,title:`API Routes Overview`},next:{to:`/docs/api-hono`,title:`Hono Integration`},children:(0,d.jsx)(p,{})})}export{m as default};