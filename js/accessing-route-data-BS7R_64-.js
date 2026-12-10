import{n as e,r as t}from"./index-CBctGBVW.js";import{c as n,g as r,h as i,m as a,n as o,o as s,r as c,v as l}from"./DocBlocks-YObn4aBV.js";import{l as u}from"./DocVisuals-Bpd8ZtbE.js";var d=e(),f=[{id:`overview`,label:`Overview`},{id:`useloaderdata`,label:`useLoaderData`},{id:`useactiondata`,label:`useActionData`},{id:`useparams`,label:`useParams`},{id:`uselocation`,label:`useLocation`}];function p(){let e=l()===`js`?`jsx`:`tsx`;return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsxs)(i,{id:`overview`,title:`Overview`,children:[(0,d.jsx)(a,{children:`Once a loader or action runs, Bini.js stores the result on the matching route. You read it with a hook. Each hook is designed for a specific scope: the current route, its dynamic params, or its location.`}),(0,d.jsx)(r,{headers:[`Hook`,`Scope`,`Common use`],rows:[[`useLoaderData()`,`Current route`,`Page-level data from a loader`],[`useActionData()`,`Current route`,`Form submission result`],[`useParams()`,`Current route`,`Dynamic URL segments`],[`useLocation()`,`Current route`,`Pathname, search, hash, state`]]}),(0,d.jsxs)(c,{children:[`Import these hooks from `,(0,d.jsx)(o,{children:`bini-router/client`}),`. They are not auto-imported.`]})]}),(0,d.jsxs)(i,{id:`useloaderdata`,title:`useLoaderData`,children:[(0,d.jsxs)(a,{children:[`Returns the resolved value of the current route's `,(0,d.jsx)(o,{children:`clientLoader`}),`. Use this inside the page component that defines the loader. Import it from `,(0,d.jsx)(o,{children:`bini-router/client`}),`.`]}),(0,d.jsx)(s,{filename:`src/app/users/page.${e}`,tsCode:`import { useLoaderData } from 'bini-router/client'

export async function clientLoader() {
  const res = await fetch('/api/users')
  return res.json()
}

export default function Users() {
  const users = useLoaderData() as Array<{ id: string; name: string }>

  return (
    <ul>
      {users.map((u) => (
        <li key={u.id}>{u.name}</li>
      ))}
    </ul>
  )
}`,jsCode:`import { useLoaderData } from 'bini-router/client'

export async function clientLoader() {
  const res = await fetch('/api/users')
  return res.json()
}

export default function Users() {
  const users = useLoaderData()

  return (
    <ul>
      {users.map((u) => (
        <li key={u.id}>{u.name}</li>
      ))}
    </ul>
  )
}`})]}),(0,d.jsxs)(i,{id:`useactiondata`,title:`useActionData`,children:[(0,d.jsxs)(a,{children:[`Returns the resolved value of the current route's `,(0,d.jsx)(o,{children:`clientAction`}),`. It is`,` `,(0,d.jsx)(o,{children:`undefined`}),` until the action has run at least once. Import it from`,` `,(0,d.jsx)(o,{children:`bini-router/client`}),`.`]}),(0,d.jsx)(s,{filename:`src/app/contact/page.${e}`,tsCode:`import { Form, useActionData } from 'bini-router/client'

export async function clientAction({ request }: { request: Request }) {
  const formData = await request.formData()
  const email = formData.get('email')
  return { ok: true, email }
}

export default function Contact() {
  const result = useActionData() as { ok?: boolean; email?: string } | undefined

  return (
    <Form method="post">
      <input name="email" type="email" required />
      <button type="submit">Send</button>
      {result?.ok && <p>Thanks, {result.email}!</p>}
    </Form>
  )
}`,jsCode:`import { Form, useActionData } from 'bini-router/client'

export async function clientAction({ request }) {
  const formData = await request.formData()
  const email = formData.get('email')
  return { ok: true, email }
}

export default function Contact() {
  const result = useActionData()

  return (
    <Form method="post">
      <input name="email" type="email" required />
      <button type="submit">Send</button>
      {result?.ok && <p>Thanks, {result.email}!</p>}
    </Form>
  )
}`})]}),(0,d.jsxs)(i,{id:`useparams`,title:`useParams`,children:[(0,d.jsxs)(a,{children:[`Returns an object of the dynamic URL segments for the current route. Import it from`,` `,(0,d.jsx)(o,{children:`bini-router/client`}),`.`]}),(0,d.jsx)(u,{fileWidth:280,rows:[{n:`app`},{n:`blog`,d:1},{n:`[slug]`,d:2},{n:`page.${e}`,d:3,dot:!0,url:`/blog/:slug`}]}),(0,d.jsx)(s,{filename:`src/app/blog/[slug]/page.${e}`,tsCode:`import { useParams } from 'bini-router/client'

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>()
  return <h1>Post: {slug}</h1>
}`,jsCode:`import { useParams } from 'bini-router/client'

export default function BlogPost() {
  const { slug } = useParams()
  return <h1>Post: {slug}</h1>
}`}),(0,d.jsxs)(c,{children:[`Catch-all routes like `,(0,d.jsx)(o,{children:`[...slug]`}),` and optional catch-alls like `,(0,d.jsx)(o,{children:`[[...slug]]`}),` `,`are supported. The matched segments are exposed on the `,(0,d.jsx)(o,{children:`params`}),` object under the catch-all key.`]})]}),(0,d.jsxs)(i,{id:`uselocation`,title:`useLocation`,children:[(0,d.jsxs)(a,{children:[`Returns the current location object, including `,(0,d.jsx)(o,{children:`pathname`}),`, `,(0,d.jsx)(o,{children:`search`}),`,`,` `,(0,d.jsx)(o,{children:`hash`}),`, and any `,(0,d.jsx)(o,{children:`state`}),` passed during navigation. Import it from`,` `,(0,d.jsx)(o,{children:`bini-router/client`}),`. Useful for breadcrumbs, analytics, or conditional UI.`]}),(0,d.jsx)(s,{filename:`src/app/components/Breadcrumbs.${e}`,tsCode:`import { Link, useLocation } from 'bini-router/client'

export default function Breadcrumbs() {
  const location = useLocation()
  const segments = location.pathname.split('/').filter(Boolean)

  return (
    <nav>
      <Link to="/">Home</Link>
      {segments.map((name, index) => {
        const routeTo = \`/\${segments.slice(0, index + 1).join('/')}\`
        return (
          <Link key={routeTo} to={routeTo}>
            {name}
          </Link>
        )
      })}
    </nav>
  )
}`,jsCode:`import { Link, useLocation } from 'bini-router/client'

export default function Breadcrumbs() {
  const location = useLocation()
  const segments = location.pathname.split('/').filter(Boolean)

  return (
    <nav>
      <Link to="/">Home</Link>
      {segments.map((name, index) => {
        const routeTo = \`/\${segments.slice(0, index + 1).join('/')}\`
        return (
          <Link key={routeTo} to={routeTo}>
            {name}
          </Link>
        )
      })}
    </nav>
  )
}`}),(0,d.jsx)(r,{headers:[`Property`,`Type`,`Description`],rows:[[`pathname`,`string`,`The path of the current URL`],[`search`,`string`,`The query string, including the leading ?`],[`hash`,`string`,`The URL hash, including the leading #`],[`state`,`any`,`State passed via Link or navigate`],[`key`,`string`,`A unique key for this location entry`]]})]}),(0,d.jsxs)(`div`,{className:`mt-8 grid gap-3 sm:grid-cols-2`,children:[(0,d.jsxs)(t,{to:`/docs/loaders`,className:`group block rounded-lg border border-neutral-200 bg-white p-5 transition-colors hover:border-neutral-300 dark:border-neutral-800 dark:bg-black dark:hover:border-neutral-700`,children:[(0,d.jsx)(`h4`,{className:`mb-1 font-medium text-neutral-900 dark:text-neutral-100`,children:`Loaders`}),(0,d.jsx)(`p`,{className:`text-sm text-neutral-500 dark:text-neutral-400`,children:`Fetch data before a route renders.`})]}),(0,d.jsxs)(t,{to:`/docs/actions`,className:`group block rounded-lg border border-neutral-200 bg-white p-5 transition-colors hover:border-neutral-300 dark:border-neutral-800 dark:bg-black dark:hover:border-neutral-700`,children:[(0,d.jsx)(`h4`,{className:`mb-1 font-medium text-neutral-900 dark:text-neutral-100`,children:`Actions`}),(0,d.jsx)(`p`,{className:`text-sm text-neutral-500 dark:text-neutral-400`,children:`Handle form submissions and mutations.`})]}),(0,d.jsxs)(t,{to:`/docs/error-boundaries`,className:`group block rounded-lg border border-neutral-200 bg-white p-5 transition-colors hover:border-neutral-300 dark:border-neutral-800 dark:bg-black dark:hover:border-neutral-700`,children:[(0,d.jsx)(`h4`,{className:`mb-1 font-medium text-neutral-900 dark:text-neutral-100`,children:`Error Boundaries`}),(0,d.jsx)(`p`,{className:`text-sm text-neutral-500 dark:text-neutral-400`,children:`Catch render errors and show a fallback UI.`})]}),(0,d.jsxs)(t,{to:`/docs/load`,className:`group block rounded-lg border border-neutral-200 bg-white p-5 transition-colors hover:border-neutral-300 dark:border-neutral-800 dark:bg-black dark:hover:border-neutral-700`,children:[(0,d.jsx)(`h4`,{className:`mb-1 font-medium text-neutral-900 dark:text-neutral-100`,children:`Loading UI`}),(0,d.jsx)(`p`,{className:`text-sm text-neutral-500 dark:text-neutral-400`,children:`Show a fallback while pages and layouts load.`})]}),(0,d.jsxs)(t,{to:`/docs/layouts-and-pages`,className:`group block rounded-lg border border-neutral-200 bg-white p-5 transition-colors hover:border-neutral-300 dark:border-neutral-800 dark:bg-black dark:hover:border-neutral-700`,children:[(0,d.jsx)(`h4`,{className:`mb-1 font-medium text-neutral-900 dark:text-neutral-100`,children:`Layouts and Pages`}),(0,d.jsx)(`p`,{className:`text-sm text-neutral-500 dark:text-neutral-400`,children:`Create your first pages and wrap them in shared layouts.`})]}),(0,d.jsxs)(t,{to:`/docs/deploying`,className:`group block rounded-lg border border-neutral-200 bg-white p-5 transition-colors hover:border-neutral-300 dark:border-neutral-800 dark:bg-black dark:hover:border-neutral-700`,children:[(0,d.jsx)(`h4`,{className:`mb-1 font-medium text-neutral-900 dark:text-neutral-100`,children:`Deployment`}),(0,d.jsx)(`p`,{className:`text-sm text-neutral-500 dark:text-neutral-400`,children:`Deploy to Node, Vercel, Netlify, Cloudflare, or Deno, or build native apps in CI.`})]})]})]})}function m(){return(0,d.jsx)(n,{title:`Accessing Route Data`,badge:`Experimental`,description:`Read loader, action, params, and location data with Bini.js's client data hooks.`,url:`https://bini.js.org/docs/accessing-route-data`,editUrl:`https://github.com/Binidu01/bini-official/edit/main/src/app/docs/accessing-route-data.tsx`,toc:f,prev:{to:`/docs/actions`,title:`Actions`},next:{to:`/docs/metadata`,title:`Metadata`},children:(0,d.jsx)(p,{})})}export{m as default};