import{_ as e,f as t,g as n,h as r,m as i,n as a,o,r as s,u as c}from"./DocBlocks-YObn4aBV.js";import{i as l}from"./DocVisuals-Bpd8ZtbE.js";import{t as u}from"./PluginPage-CxlkvuGV.js";import{n as d}from"./index-CBctGBVW.js";var f=d(),p=[{id:`overview`,label:`Overview`},{id:`requirements`,label:`Requirements`},{id:`install`,label:`Install`},{id:`setup`,label:`Setup`},{id:`project-structure`,label:`Project Structure`},{id:`routing`,label:`Routing`},{id:`route-groups`,label:`Route Groups`},{id:`parallel-routes`,label:`Parallel Routes`},{id:`intercepting-routes`,label:`Intercepting Routes`},{id:`layouts-templates`,label:`Layouts and Templates`},{id:`data-exports`,label:`Route Data Exports`},{id:`boundaries`,label:`Boundaries`},{id:`head-document`,label:`Head and Document`},{id:`generate-static-params`,label:`generateStaticParams`},{id:`api-routes`,label:`API Routes`},{id:`config`,label:`Configuration`}],m=`https://github.com/Binidu01/bini-official/edit/main/src/app/plugins/bini-router/page.tsx`,h=[`npm`,`pnpm`,`yarn`,`bun`],g={npm:`npm install bini-router`,pnpm:`pnpm add bini-router`,yarn:`yarn add bini-router`,bun:`bun add bini-router`},_=e=>h.map(t=>({id:t,label:t,command:e(t)}));function v(){return(0,f.jsxs)(u,{title:`bini-router`,badge:`Official`,description:`File-based routing for Bini.js - nested layouts, route groups, parallel and intercepting routes, MDX pages, and Web-standard API routes.`,url:`https://www.npmjs.com/package/bini-router`,editUrl:m,toc:p,prev:{to:`/plugins/bini-deploy`,title:`bini-deploy`},next:{to:`/plugins/bini-env`,title:`bini-env`},children:[(0,f.jsx)(r,{id:`overview`,title:`Overview`,children:(0,f.jsxs)(i,{children:[(0,f.jsx)(a,{children:`bini-router`}),` turns the files in `,(0,f.jsx)(a,{children:`src/app`}),` into a route tree with nested layouts, route groups, parallel and intercepting routes, MDX pages, and Web-standard API routes.`]})}),(0,f.jsx)(r,{id:`requirements`,title:`Requirements`,children:(0,f.jsxs)(e,{children:[(0,f.jsxs)(`li`,{children:[`Vite `,(0,f.jsxs)(a,{children:[`>=`,` 8`]})]}),(0,f.jsx)(`li`,{children:`React 19`}),(0,f.jsxs)(`li`,{children:[(0,f.jsx)(a,{children:`bini-router/client`}),` - a subpath export of `,(0,f.jsx)(a,{children:`bini-router`}),` for router helpers`]})]})}),(0,f.jsxs)(r,{id:`install`,title:`Install`,children:[(0,f.jsx)(t,{tabs:_(e=>`$ ${g[e]}`)}),(0,f.jsxs)(s,{children:[(0,f.jsx)(a,{children:`bini-router/client`}),` is a subpath export of the same package, not a separate install. React Router is bundled; import router helpers from `,(0,f.jsx)(a,{children:`bini-router/client`}),`.`]})]}),(0,f.jsxs)(r,{id:`setup`,title:`Setup`,children:[(0,f.jsx)(i,{children:`1. Register the plugin in your Bini.js config:`}),(0,f.jsx)(o,{filename:`vite.config.ts`,code:`import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { biniroute } from 'bini-router'

export default defineConfig({
  plugins: [react(), biniroute()],
})`}),(0,f.jsxs)(i,{children:[`2. Mount the app in `,(0,f.jsx)(a,{children:`src/main.tsx`}),`. Pre-rendered pages are hydrated; everything else is rendered on the client:`]}),(0,f.jsx)(o,{filename:`src/main.tsx`,code:`import { createRoot, hydrateRoot } from 'react-dom/client'
import { canonUrl } from 'bini-router/runtime'
import App, {
  resolveRoutes,
  basename,
  rootOptions,
  reportBiniError,
} from 'virtual:bini-app'

const rootElement = document.getElementById('root')

function pathWithoutBase(pathname: string): string {
  const base = basename === '/' ? '' : basename.replace(/\\/+$/, '')
  if (!base) return pathname || '/'
  if (pathname === base || pathname === base + '/') return '/'
  if (pathname.startsWith(base + '/')) return pathname.slice(base.length) || '/'
  return pathname || '/'
}

async function start(root: HTMLElement): Promise<void> {
  const tree = <App />
  const renderedFor = root.getAttribute('data-bini-url')

  // No stamp (SPA shell) or a stamp for another URL: client render only.
  if (
    renderedFor === null ||
    canonUrl(renderedFor) !== canonUrl(pathWithoutBase(location.pathname))
  ) {
    createRoot(root, rootOptions).render(tree)
    return
  }

  // Prerendered for this exact URL: load the matched route modules, then hydrate.
  try {
    await resolveRoutes(location.pathname)
  } catch (err) {
    reportBiniError(err, '', 'uncaught')
    createRoot(root, rootOptions).render(tree)
    return
  }

  hydrateRoot(root, tree, rootOptions)
}

if (rootElement) {
  start(rootElement).catch((err: unknown) => reportBiniError(err, '', 'uncaught'))
}`}),(0,f.jsxs)(i,{children:[`3. Add a page at `,(0,f.jsx)(a,{children:`src/app/page.tsx`}),`:`]}),(0,f.jsx)(o,{filename:`src/app/page.tsx`,code:`export default function Home() {
  return <h1>Hello</h1>
}`}),(0,f.jsxs)(i,{children:[`Keep `,(0,f.jsx)(a,{children:`<div id="root"></div>`}),` in `,(0,f.jsx)(a,{children:`index.html`}),`. Pre-rendered pages carry a`,` `,(0,f.jsx)(a,{children:`data-bini-url`}),` attribute on `,(0,f.jsx)(a,{children:`#root`}),`, which is how `,(0,f.jsx)(a,{children:`main.tsx`}),` decides to hydrate versus render.`]})]}),(0,f.jsxs)(r,{id:`project-structure`,title:`Project Structure`,children:[(0,f.jsx)(l,{width:340,rows:[{n:`src`},{n:`main.tsx`,d:1,dot:!0},{n:`app`,d:1},{n:`layout.tsx`,d:2,fn:!0},{n:`page.tsx`,d:2,fn:!0},{n:`about.mdx`,d:2},{n:`(marketing)`,d:2},{n:`pricing/page.tsx`,d:3,fn:!0},{n:`dashboard`,d:2},{n:`layout.tsx`,d:3,fn:!0},{n:`page.tsx`,d:3,fn:!0},{n:`loading.tsx`,d:3},{n:`[id]/page.tsx`,d:3,fn:!0},{n:`inbox`,d:2},{n:`layout.tsx`,d:3,fn:!0},{n:`page.tsx`,d:3,fn:!0},{n:`@sidebar`,d:3},{n:`default.tsx`,d:4,fn:!0},{n:`page.tsx`,d:4,fn:!0},{n:`blog`,d:2},{n:`index.tsx`,d:3,fn:!0},{n:`[slug].tsx`,d:3,fn:!0},{n:`not-found.tsx`,d:3},{n:`docs/[...path]/page.tsx`,d:2,fn:!0},{n:`api`,d:2},{n:`users/route.ts`,d:3,fn:!0},{n:`posts/[id].ts`,d:3,fn:!0}]}),(0,f.jsxs)(i,{children:[`The app directory is `,(0,f.jsx)(a,{children:`src/app`}),` and the API directory is `,(0,f.jsx)(a,{children:`src/app/api`}),`. Neither is configurable.`]}),(0,f.jsxs)(i,{children:[`Files and folders starting with `,(0,f.jsx)(a,{children:`_`}),` are ignored. Route segments may contain letters, digits, `,(0,f.jsx)(a,{children:`_`}),`, and `,(0,f.jsx)(a,{children:`-`}),`.`]})]}),(0,f.jsxs)(r,{id:`routing`,title:`Routing`,children:[(0,f.jsx)(n,{headers:[`Pattern`,`Example`,`URL`],rows:[[`Static`,`dashboard/page.tsx or dashboard.tsx`,`/dashboard`],[`Index`,`blog/index.tsx`,`/blog`],[`Dynamic`,`blog/[slug].tsx`,`/blog/:slug`],[`Catch-all`,`docs/[...path]/page.tsx`,`/docs/* (at least one segment)`],[`Optional catch-all`,`docs/[[...path]]/page.tsx`,`/docs/* (zero or more)`]]}),(0,f.jsxs)(i,{children:[`Read dynamic parameters with `,(0,f.jsx)(a,{children:`useParams()`}),`. For page routes, catch-all segments are exposed under `,(0,f.jsx)(a,{children:`params['*']`}),`, not under the name written in the folder.`]}),(0,f.jsx)(o,{filename:`src/app/blog/[slug]/page.tsx`,code:`import { useParams } from 'bini-router/client'

export default function Post() {
  const { slug } = useParams()
  return <h1>Post: {slug}</h1>
}`}),(0,f.jsxs)(i,{children:[`Matching order: static first, then dynamic `,(0,f.jsx)(a,{children:`:param`}),`, then required catch-alls`,` `,(0,f.jsx)(a,{children:`*`}),`, then optional catch-alls `,(0,f.jsx)(a,{children:`**`}),`.`]})]}),(0,f.jsxs)(r,{id:`route-groups`,title:`Route Groups`,children:[(0,f.jsxs)(i,{children:[`A folder wrapped in parentheses, such as `,(0,f.jsx)(a,{children:`(marketing)`}),`, groups routes and can carry its own layout without adding a URL segment.`]}),(0,f.jsx)(l,{width:320,rows:[{n:`app`},{n:`(marketing)`,d:1},{n:`layout.tsx`,d:2,fn:!0},{n:`pricing/page.tsx`,d:2,fn:!0},{n:`(app)`,d:1},{n:`layout.tsx`,d:2,fn:!0},{n:`settings/page.tsx`,d:2,fn:!0}]}),(0,f.jsxs)(i,{children:[`Folders using interception syntax `,(0,f.jsx)(a,{children:`(.)`}),`, `,(0,f.jsx)(a,{children:`(..)`}),`, `,(0,f.jsx)(a,{children:`(...)`}),` are not treated as groups.`]})]}),(0,f.jsxs)(r,{id:`parallel-routes`,title:`Parallel Routes`,children:[(0,f.jsxs)(i,{children:[`A folder prefixed with `,(0,f.jsx)(a,{children:`@`}),` defines a named slot. The slot is passed as a prop to the`,` `,(0,f.jsx)(a,{children:`layout.*`}),` in the same directory as the `,(0,f.jsx)(a,{children:`@slot`}),` folder:`]}),(0,f.jsx)(o,{filename:`src/app/inbox/layout.tsx`,code:`export default function InboxLayout({ sidebar, children }) {
  return (
    <div className="grid">
      <aside>{sidebar}</aside>
      <main>{children}</main>
    </div>
  )
}`}),(0,f.jsx)(l,{width:320,rows:[{n:`app`},{n:`inbox`,d:1},{n:`layout.tsx`,d:2,fn:!0},{n:`page.tsx`,d:2,fn:!0},{n:`@sidebar`,d:2},{n:`default.tsx`,d:3,fn:!0},{n:`page.tsx`,d:3,fn:!0}]}),(0,f.jsxs)(i,{children:[`The slot renders the first entry matching the current URL, then the slot's own`,` `,(0,f.jsx)(a,{children:`default.*`}),`, then a built-in empty fallback. A slot needs a receiving layout next to the `,(0,f.jsx)(a,{children:`@slot`}),` folder.`]})]}),(0,f.jsxs)(r,{id:`intercepting-routes`,title:`Intercepting Routes`,children:[(0,f.jsxs)(i,{children:[`Folders or flat files prefixed with `,(0,f.jsx)(a,{children:`(.)`}),`, `,(0,f.jsx)(a,{children:`(..)`}),`, or `,(0,f.jsx)(a,{children:`(...)`}),` render alternative content at a URL when the previous in-app location matches the interceptor's source route. Direct visits and reloads render the real page.`]}),(0,f.jsx)(n,{headers:[`Prefix`,`Intercepts`],rows:[[`(.)name`,`Sibling of current segment (same level)`],[`(..)name`,`One level up`],[`(...)name`,`Root of app`]]}),(0,f.jsx)(i,{children:`If no real page exists at the target URL, the interceptor's page is registered as the route and the not-found page is shown for direct visits.`})]}),(0,f.jsxs)(r,{id:`layouts-templates`,title:`Layouts and Templates`,children:[(0,f.jsxs)(i,{children:[`Layouts wrap every page in their directory and below. They receive`,` `,(0,f.jsx)(a,{children:`{ children, params, ...slots }`}),`. Render `,(0,f.jsx)(a,{children:`{children}`}),` where the matched page or nested layout should appear:`]}),(0,f.jsx)(o,{filename:`src/app/dashboard/layout.tsx`,code:`export default function DashboardLayout({ children }) {
  return (
    <div className="dashboard">
      <aside>Sidebar</aside>
      <main>{children}</main>
    </div>
  )
}`}),(0,f.jsxs)(i,{children:[`A `,(0,f.jsx)(a,{children:`template.*`}),` file wraps each page inside the layout chain. Templates receive`,` `,(0,f.jsx)(a,{children:`children`}),` only.`]}),(0,f.jsxs)(s,{children:[`Do not render `,(0,f.jsx)(a,{children:`<html>`}),` inside a layout. A layout that returns an`,` `,(0,f.jsx)(a,{children:`<html>`}),` element is excluded from the chain. To set attributes on`,` `,(0,f.jsx)(a,{children:`<html>`}),` or `,(0,f.jsx)(a,{children:`<body>`}),`, use the `,(0,f.jsx)(a,{children:`document`}),` export.`]})]}),(0,f.jsxs)(r,{id:`data-exports`,title:`Route Data Exports`,children:[(0,f.jsxs)(i,{children:[`Pages and layouts can export `,(0,f.jsx)(a,{children:`clientLoader`}),`, `,(0,f.jsx)(a,{children:`clientAction`}),`,`,` `,(0,f.jsx)(a,{children:`HydrateFallback`}),`, `,(0,f.jsx)(a,{children:`ErrorBoundary`}),`, and `,(0,f.jsx)(a,{children:`handle`}),`. They are wired into the generated data router and run in the browser.`]}),(0,f.jsx)(o,{filename:`src/app/users/page.tsx`,code:`import { useLoaderData } from 'bini-router/client'

export async function clientLoader() {
  const res = await fetch('/api/users')
  return res.json()
}

export function HydrateFallback() {
  return <p>Loading users...</p>
}

export const handle = { breadcrumb: 'Users' }

export default function Users() {
  const users = useLoaderData()
  return <ul>{users.map((u) => <li key={u.id}>{u.name}</li>)}</ul>
}`}),(0,f.jsxs)(i,{children:[`Routes whose page or layouts have data exports are marked `,(0,f.jsx)(a,{children:`clientOnly`}),` and are not server-rendered: the static renderer writes the layout plus `,(0,f.jsx)(a,{children:`HydrateFallback`}),` in their place.`]})]}),(0,f.jsxs)(r,{id:`boundaries`,title:`Loading, Not Found, and Error Boundaries`,children:[(0,f.jsxs)(i,{children:[(0,f.jsx)(a,{children:`loading`}),`, `,(0,f.jsx)(a,{children:`error`}),`, and `,(0,f.jsx)(a,{children:`not-found`}),` files use nearest-wins resolution: a file in a subfolder applies to routes in that subfolder and shadows its ancestors. Built-in defaults are used when none is found.`]}),(0,f.jsx)(n,{headers:[`File`,`Behavior`],rows:[[`loading.*`,`Suspense fallback for pages and layouts in scope.`],[`not-found.*`,`Handles unmatched URLs under its folder (wrapped in that folder's layouts) and 404 responses thrown from routes.`],[`error.*`,`Receives { error, reset } and catches render errors and route errors. Boundaries reset on navigation and HMR updates.`],[`default.*`,`Inside a @slot folder, renders when no slot route matches.`]]})]}),(0,f.jsxs)(r,{id:`head-document`,title:`Head and Document`,children:[(0,f.jsxs)(i,{children:[`Static extraction applies to `,(0,f.jsx)(a,{children:`.tsx`}),`, `,(0,f.jsx)(a,{children:`.jsx`}),`, `,(0,f.jsx)(a,{children:`.ts`}),`, and `,(0,f.jsx)(a,{children:`.js`}),` files.`,` `,(0,f.jsx)(a,{children:`.mdx`}),` and `,(0,f.jsx)(a,{children:`.md`}),` pages do not export head tags themselves; put them in a layout.`]}),(0,f.jsx)(c,{children:`export const head`}),(0,f.jsxs)(i,{children:[`Export a `,(0,f.jsx)(a,{children:`head`}),` object from any layout or page. It is statically extracted and injected into the page's `,(0,f.jsx)(a,{children:`<head>`}),`.`]}),(0,f.jsx)(o,{filename:`src/app/layout.tsx`,code:`export const head = {
  title: 'My App',
  meta: [
    { name: 'description', content: 'Built with bini-router' },
    { property: 'og:title', content: 'My App' },
  ],
  link: [
    { rel: 'icon', href: '/favicon.ico' },
  ],
}`}),(0,f.jsx)(c,{children:`generateHead`}),(0,f.jsxs)(i,{children:[`For dynamic routes, export `,(0,f.jsx)(a,{children:`generateHead`}),` to compute head tags from the route params. It runs at build time for each URL returned by `,(0,f.jsx)(a,{children:`generateStaticParams`}),`.`]}),(0,f.jsx)(o,{filename:`src/app/blog/[slug]/page.tsx`,code:`export function generateStaticParams() {
  return [{ slug: 'hello-world' }, { slug: 'second-post' }]
}

export function generateHead({ params }) {
  return {
    title: 'Post: ' + params.slug,
    meta: [
      { property: 'og:title', content: 'Post: ' + params.slug },
    ],
  }
}

export default function BlogPost({ params }) {
  return <h1>Post: {params.slug}</h1>
}`}),(0,f.jsx)(c,{children:`useHead`}),(0,f.jsxs)(i,{children:[`Call `,(0,f.jsx)(a,{children:`useHead`}),` inside any component. In a layout it sets a site-wide title template that nested pages inherit:`]}),(0,f.jsx)(o,{filename:`src/app/layout.tsx`,code:`import { useHead } from 'bini-router/client'

export default function RootLayout({ children }) {
  useHead({
    titleTemplate: '%s | My App',
    title: 'Home',
    meta: [
      { name: 'description', content: 'Built with bini-router' },
    ],
  })

  return <main>{children}</main>
}`}),(0,f.jsx)(c,{children:`document`}),(0,f.jsxs)(i,{children:[`Use `,(0,f.jsx)(a,{children:`document`}),` for `,(0,f.jsx)(a,{children:`<html>`}),` / `,(0,f.jsx)(a,{children:`<body>`}),` attributes. It is only needed when you need to set attributes on the HTML elements - use `,(0,f.jsx)(a,{children:`head`}),`,`,` `,(0,f.jsx)(a,{children:`generateHead`}),`, or `,(0,f.jsx)(a,{children:`useHead`}),` for tags inside the `,(0,f.jsx)(a,{children:`<head>`}),`.`]}),(0,f.jsx)(o,{filename:`src/app/layout.tsx`,code:`export const document = {
  html: { lang: 'en' },
  body: { class: 'antialiased' },
}`})]}),(0,f.jsx)(r,{id:`generate-static-params`,title:`generateStaticParams`,children:(0,f.jsx)(n,{headers:[`Export`,`Behavior`],rows:[[`generateStaticParams`,`A function (sync or async) exported from a dynamic page that lists the URLs to pre-render.`],[`staticParams`,`Alias of generateStaticParams.`],[`prerender = false`,`Marks a route as opted out of pre-rendering.`]]})}),(0,f.jsxs)(r,{id:`api-routes`,title:`API Routes`,children:[(0,f.jsxs)(i,{children:[`Place `,(0,f.jsx)(a,{children:`.ts`}),` or `,(0,f.jsx)(a,{children:`.js`}),` files in `,(0,f.jsx)(a,{children:`src/app/api/`}),`. Every handler receives a standard `,(0,f.jsx)(a,{children:`Request`}),` and a context object with `,(0,f.jsx)(a,{children:`params`}),` and an optional`,` `,(0,f.jsx)(a,{children:`waitUntil`}),`.`]}),(0,f.jsx)(n,{headers:[`File`,`Route`],rows:[[`api/users/route.ts`,`/api/users`],[`api/users/[id].ts`,`/api/users/:id`],[`api/search.ts`,`/api/search`],[`api/files/[...path].ts`,`/api/files/*`]]}),(0,f.jsx)(c,{children:`Two handler styles`}),(0,f.jsx)(o,{filename:`Per-method exports`,code:`export async function GET(request, ctx) {
  return Response.json({ id: ctx.params.id })
}

export async function POST(request, ctx) {
  const body = await request.json()
  return Response.json({ created: body }, { status: 201 })
}`}),(0,f.jsx)(o,{filename:`Default export with a fetch method (Hono app)`,code:`import { Hono } from 'hono'

const app = new Hono().basePath('/api')

app.get('/api/hello', (c) => c.json({ message: 'Hello' }))
app.post('/api/hello', async (c) => {
  const body = await c.req.json()
  return c.json({ received: body })
})

export default app`}),(0,f.jsxs)(s,{children:[`If a file exports both named method handlers and a default `,(0,f.jsx)(a,{children:`fetch`}),`, the named method wins for that method. The `,(0,f.jsx)(a,{children:`.basePath('/api')`}),` call is required when mounting a Hono app from a file under `,(0,f.jsx)(a,{children:`src/app/api/`}),`.`]})]}),(0,f.jsxs)(r,{id:`config`,title:`Configuration`,children:[(0,f.jsxs)(i,{children:[(0,f.jsx)(a,{children:`bini-router`}),` reads your Vite `,(0,f.jsx)(a,{children:`base`}),` for the router basename and does not need any other configuration. Common options:`]}),(0,f.jsx)(o,{filename:`vite.config.ts`,code:`import { defineConfig } from 'vite'
import { biniroute } from 'bini-router'

export default defineConfig({
  base: '/',  // router basename is derived from this
  plugins: [biniroute()],
})`}),(0,f.jsxs)(i,{children:[`Prefetching on link hover and focus can be disabled per link with`,` `,(0,f.jsx)(a,{children:`data-no-prefetch`}),`.`]})]})]})}export{v as default};