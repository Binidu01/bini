import{n as e,r as t}from"./index-sN4Vata8.js";import{_ as n,c as r,g as i,h as a,m as o,n as s,o as c,r as l,u,v as d}from"./DocBlocks-CXBpT4su.js";import{i as f,l as p}from"./DocVisuals-CKn4ZEZd.js";var m=e(),h=[{id:`overview`,label:`Overview`},{id:`quick-start`,label:`Quick Start`},{id:`usage-pattern`,label:`Usage Pattern`},{id:`environment-prefixes`,label:`Environment Prefixes`},{id:`api-reference`,label:`API Reference`},{id:`security`,label:`Security Best Practices`},{id:`troubleshooting`,label:`Troubleshooting`},{id:`complete-example`,label:`Complete Example`}];function g(){let e=d(),r=e===`js`?`js`:`ts`,h=e===`js`?`jsx`:`tsx`;return(0,m.jsxs)(m.Fragment,{children:[(0,m.jsxs)(`div`,{className:`mb-12`,children:[(0,m.jsxs)(o,{className:`mb-4`,children:[`Bini.js uses `,(0,m.jsx)(s,{children:`bini-env`}),` for environment variables. On the client, variables are accessed through `,(0,m.jsx)(s,{children:`import.meta.env`}),`. In API routes, they are read through`,` `,(0,m.jsx)(s,{children:`getEnv(c, key)`}),` and `,(0,m.jsx)(s,{children:`requireEnv(c, key)`}),` from `,(0,m.jsx)(s,{children:`bini-env`}),`, which resolve through Hono's `,(0,m.jsx)(s,{children:`env(c)`}),` adapter - so they work identically on Node.js, Bun, Deno, Vercel Edge, Netlify Edge, and Cloudflare Workers.`]}),(0,m.jsxs)(l,{children:[(0,m.jsx)(`strong`,{children:`Zero config:`}),` During dev and preview, the `,(0,m.jsx)(s,{children:`biniEnv()`}),` plugin mirrors `,(0,m.jsx)(s,{children:`.env`}),` values into `,(0,m.jsx)(s,{children:`process.env`}),` automatically. Secrets are immediately available in your API routes via `,(0,m.jsx)(s,{children:`getEnv(c, 'KEY')`}),` and`,` `,(0,m.jsx)(s,{children:`requireEnv(c, 'KEY')`}),`.`]})]}),(0,m.jsxs)(a,{id:`quick-start`,title:`Quick Start`,children:[(0,m.jsxs)(o,{className:`mb-4`,children:[`Bini.js is configured out of the box. Register the Vite plugin once, then read variables in your routes with `,(0,m.jsx)(s,{children:`getEnv`}),` and `,(0,m.jsx)(s,{children:`requireEnv`}),`.`]}),(0,m.jsx)(p,{fileWidth:260,rows:[{n:`.env`,dot:!0},{n:`vite.config.${r}`},{n:`src`},{n:`app`,d:1},{n:`api`,d:2},{n:`hello.${r}`,d:3,fn:!0,dot:!0,url:`/api/hello`}]}),(0,m.jsx)(c,{filename:`vite.config.${r}`,tsCode:`// vite.config.ts - already configured on scaffold
import { defineConfig } from 'vite'
import { biniEnv } from 'bini-env/vite'

export default defineConfig({
  plugins: [
    biniEnv(),
    // ...your other plugins
  ],
})`,jsCode:`// vite.config.js - already configured on scaffold
import { defineConfig } from 'vite'
import { biniEnv } from 'bini-env/vite'

export default defineConfig({
  plugins: [
    biniEnv(),
    // ...your other plugins
  ],
})`}),(0,m.jsx)(u,{className:`mt-8 mb-3`,children:`Read env vars in your Hono handlers`}),(0,m.jsx)(c,{filename:`src/app/api/hello.${r}`,tsCode:`// src/app/api/hello.ts
import { Hono } from 'hono'
import { getEnv, requireEnv } from 'bini-env'

const app = new Hono().basePath('/api')

app.post('/api/hello', async (c) => {
  try {
    // requireEnv throws if missing or empty: fail fast on required config
    const apiKey = requireEnv(c, 'MY_API_KEY')

    // getEnv returns undefined if missing: use ?? for a default
    const appName = getEnv(c, 'APP_NAME') ?? 'World'

    return c.json({ message: \`Hello, \${appName}!\` })
  } catch (error: any) {
    if (error.message?.includes('[bini-env] Missing required')) {
      return c.json({ error: error.message }, 500)
    }
    return c.json({ error: 'Something went wrong.' }, 500)
  }
})

export default app`,jsCode:`// src/app/api/hello.js
import { Hono } from 'hono'
import { getEnv, requireEnv } from 'bini-env'

const app = new Hono().basePath('/api')

app.post('/api/hello', async (c) => {
  try {
    // requireEnv throws if missing or empty: fail fast on required config
    const apiKey = requireEnv(c, 'MY_API_KEY')

    // getEnv returns undefined if missing: use ?? for a default
    const appName = getEnv(c, 'APP_NAME') ?? 'World'

    return c.json({ message: \`Hello, \${appName}!\` })
  } catch (error) {
    if (error.message?.includes('[bini-env] Missing required')) {
      return c.json({ error: error.message }, 500)
    }
    return c.json({ error: 'Something went wrong.' }, 500)
  }
})

export default app`}),(0,m.jsxs)(l,{children:[(0,m.jsx)(s,{children:`bini-env`}),` requires `,(0,m.jsx)(s,{children:`hono`}),` `,(0,m.jsx)(s,{children:`>=4.0.0`}),` as a peer dependency. `,(0,m.jsx)(s,{children:`vite`}),` `,`is an optional peer, needed only for the `,(0,m.jsx)(s,{children:`bini-env/vite`}),` plugin.`]})]}),(0,m.jsxs)(a,{id:`usage-pattern`,title:`Usage Pattern`,children:[(0,m.jsxs)(o,{className:`mb-4`,children:[`Pass the Hono context `,(0,m.jsx)(s,{children:`c`}),` to every call. `,(0,m.jsx)(s,{children:`requireEnv`}),` for required values,`,` `,(0,m.jsx)(s,{children:`getEnv`}),` + `,(0,m.jsx)(s,{children:`??`}),` for optional ones.`]}),(0,m.jsx)(c,{filename:`src/app/api/example.${r}`,tsCode:`// src/app/api/example.ts
import { Hono } from 'hono'
import { getEnv, requireEnv } from 'bini-env'

const app = new Hono().basePath('/api')

app.post('/api/example', async (c) => {
  try {
    // Required vars: throws immediately if one is missing or empty
    const dbUrl = requireEnv(c, 'DATABASE_URL')
    const apiKey = requireEnv(c, 'STRIPE_SECRET_KEY')

    // Optional vars: fall back to sensible defaults
    const model = getEnv(c, 'AI_MODEL') ?? 'gpt-4o'
    const region = getEnv(c, 'AWS_REGION') ?? 'us-east-1'
    const maxRetries = parseInt(getEnv(c, 'MAX_RETRIES') ?? '3')
    const debug = getEnv(c, 'DEBUG_MODE') === 'true'

    return c.json({ model, region, maxRetries, debug })
  } catch (error: any) {
    if (error.message?.includes('[bini-env] Missing required')) {
      return c.json({ error: error.message }, 500)
    }
    return c.json({ error: 'Something went wrong.' }, 500)
  }
})

export default app`,jsCode:`// src/app/api/example.js
import { Hono } from 'hono'
import { getEnv, requireEnv } from 'bini-env'

const app = new Hono().basePath('/api')

app.post('/api/example', async (c) => {
  try {
    // Required vars: throws immediately if one is missing or empty
    const dbUrl = requireEnv(c, 'DATABASE_URL')
    const apiKey = requireEnv(c, 'STRIPE_SECRET_KEY')

    // Optional vars: fall back to sensible defaults
    const model = getEnv(c, 'AI_MODEL') ?? 'gpt-4o'
    const region = getEnv(c, 'AWS_REGION') ?? 'us-east-1'
    const maxRetries = parseInt(getEnv(c, 'MAX_RETRIES') ?? '3')
    const debug = getEnv(c, 'DEBUG_MODE') === 'true'

    return c.json({ model, region, maxRetries, debug })
  } catch (error) {
    if (error.message?.includes('[bini-env] Missing required')) {
      return c.json({ error: error.message }, 500)
    }
    return c.json({ error: 'Something went wrong.' }, 500)
  }
})

export default app`}),(0,m.jsx)(o,{className:`mt-4 mb-4`,children:`The pattern in three steps:`}),(0,m.jsx)(c,{filename:`src/app/api/pattern.${r}`,tsCode:`// src/app/api/pattern.ts
import { Hono } from 'hono'
import { getEnv, requireEnv } from 'bini-env'

const app = new Hono().basePath('/api')

app.get('/api/pattern', (c) => {
  try {
    const secret = requireEnv(c, 'KEY') // 1. required: throws if missing
    const mode = getEnv(c, 'MODE') ?? 'default' // 2. optional: ?? gives a default

    return c.json({ ok: true, mode })
  } catch (error: any) {
    return c.json({ error: error.message }, 500)
  }
})

export default app`,jsCode:`// src/app/api/pattern.js
import { Hono } from 'hono'
import { getEnv, requireEnv } from 'bini-env'

const app = new Hono().basePath('/api')

app.get('/api/pattern', (c) => {
  try {
    const secret = requireEnv(c, 'KEY') // 1. required: throws if missing
    const mode = getEnv(c, 'MODE') ?? 'default' // 2. optional: ?? gives a default

    return c.json({ ok: true, mode })
  } catch (error) {
    return c.json({ error: error.message }, 500)
  }
})

export default app`}),(0,m.jsxs)(n,{className:`mt-4 space-y-1`,children:[(0,m.jsxs)(`li`,{children:[`Use `,(0,m.jsx)(s,{children:`requireEnv(c, 'KEY')`}),` for vars the handler cannot run without.`]}),(0,m.jsxs)(`li`,{children:[`Use `,(0,m.jsx)(s,{children:`getEnv(c, 'KEY') ?? 'default'`}),` for optional vars with sensible defaults.`]}),(0,m.jsxs)(`li`,{children:[`An empty value (`,(0,m.jsx)(s,{children:`KEY=`}),`) is returned as `,(0,m.jsx)(s,{children:`''`}),` by `,(0,m.jsx)(s,{children:`getEnv`}),`, so`,` `,(0,m.jsx)(s,{children:`??`}),` does not fall back. `,(0,m.jsx)(s,{children:`requireEnv`}),` treats an empty value as missing.`]})]})]}),(0,m.jsxs)(a,{id:`environment-prefixes`,title:`Environment Prefixes`,children:[(0,m.jsxs)(o,{className:`mb-4`,children:[(0,m.jsx)(s,{children:`biniEnv()`}),` sets Vite's `,(0,m.jsx)(s,{children:`envPrefix`}),` to `,(0,m.jsx)(s,{children:`['BINI_', 'VITE_']`}),`. The prefix of each variable decides where it ends up.`]}),(0,m.jsx)(f,{width:260,rows:[{n:`.env`,dot:!0},{n:`.env.local`},{n:`.env.development`},{n:`.env.production`}]}),(0,m.jsx)(u,{children:`BINI_ - Client-side vars`}),(0,m.jsxs)(o,{className:`mb-4`,children:[(0,m.jsx)(s,{children:`BINI_`}),` variables are exposed to `,(0,m.jsx)(s,{children:`import.meta.env`}),`. Use them for public client-side config.`]}),(0,m.jsx)(c,{filename:`.env`,lang:`text`,code:`# .env
BINI_PUBLIC_API_URL=https://api.example.com`}),(0,m.jsx)(c,{filename:`src/app/page.${h}`,code:`export default function HomePage() {
  const apiUrl = import.meta.env.BINI_PUBLIC_API_URL

  return <p>API: {apiUrl}</p>
}`}),(0,m.jsx)(u,{className:`mt-8 mb-3`,children:`VITE_ - Public client vars`}),(0,m.jsxs)(o,{className:`mb-4`,children:[(0,m.jsx)(s,{children:`VITE_`}),` is Vite's built-in prefix. Any var starting with `,(0,m.jsx)(s,{children:`VITE_`}),` is bundled into your client-side JavaScript.`]}),(0,m.jsx)(c,{filename:`.env`,lang:`text`,code:`# .env
VITE_ANALYTICS_ID=UA-XXXX`}),(0,m.jsx)(c,{filename:`src/app/page.${h}`,code:`export default function HomePage() {
  const analyticsId = import.meta.env.VITE_ANALYTICS_ID

  return <p>Analytics: {analyticsId}</p>
}`}),(0,m.jsx)(u,{className:`mt-8 mb-3`,children:`No prefix - Secrets (server only)`}),(0,m.jsxs)(o,{className:`mb-4`,children:[`Variables without a prefix are NOT exposed to the browser. Read them via`,` `,(0,m.jsx)(s,{children:`getEnv(c, 'KEY')`}),` / `,(0,m.jsx)(s,{children:`requireEnv(c, 'KEY')`}),` in API routes. During dev and preview, `,(0,m.jsx)(s,{children:`biniEnv()`}),` mirrors them into `,(0,m.jsx)(s,{children:`process.env`}),` `,`automatically.`]}),(0,m.jsx)(c,{filename:`.env`,lang:`text`,code:`# .env
DATABASE_URL=postgres://...
STRIPE_SECRET_KEY=sk_live_...`}),(0,m.jsx)(c,{filename:`src/app/api/secrets.${r}`,tsCode:`// src/app/api/secrets.ts
import { Hono } from 'hono'
import { requireEnv } from 'bini-env'

const app = new Hono().basePath('/api')

app.get('/api/secrets', (c) => {
  try {
    const dbUrl = requireEnv(c, 'DATABASE_URL')
    return c.json({ dbConnected: true })
  } catch (error: any) {
    return c.json({ error: error.message }, 500)
  }
})

export default app`,jsCode:`// src/app/api/secrets.js
import { Hono } from 'hono'
import { requireEnv } from 'bini-env'

const app = new Hono().basePath('/api')

app.get('/api/secrets', (c) => {
  try {
    const dbUrl = requireEnv(c, 'DATABASE_URL')
    return c.json({ dbConnected: true })
  } catch (error) {
    return c.json({ error: error.message }, 500)
  }
})

export default app`}),(0,m.jsx)(u,{className:`mt-8 mb-3`,children:`Prefix Summary`}),(0,m.jsx)(i,{headers:[`Prefix`,`Exposed to browser`,`Mirrored to process.env (dev/preview)`,`Use for`],rows:[[`BINI_`,`Yes`,`Yes (unless already set)`,`Public client config`],[`VITE_`,`Yes`,`Yes (unless already set)`,`Public client config`],[`No prefix`,`No`,`Yes (unless already set)`,`Secrets - server only`]]}),(0,m.jsxs)(l,{children:[(0,m.jsx)(`strong`,{children:`Critical:`}),` Never put secrets in `,(0,m.jsx)(s,{children:`BINI_*`}),` or `,(0,m.jsx)(s,{children:`VITE_*`}),` variables - both are exposed to the browser. Use un-prefixed variables for secrets and read them via`,` `,(0,m.jsx)(s,{children:`getEnv`}),` / `,(0,m.jsx)(s,{children:`requireEnv`}),` inside API route handlers only.`]})]}),(0,m.jsxs)(a,{id:`api-reference`,title:`API Reference`,children:[(0,m.jsx)(u,{children:`getEnv(source, key)`}),(0,m.jsxs)(o,{className:`mb-4`,children:[`Returns `,(0,m.jsx)(s,{children:`string | undefined`}),`. `,(0,m.jsx)(s,{children:`source`}),` is a Hono context, a plain object, or`,` `,(0,m.jsx)(s,{children:`undefined`}),` / `,(0,m.jsx)(s,{children:`null`}),`. Values that are not strings return `,(0,m.jsx)(s,{children:`undefined`}),`; an empty string is returned as-is.`]}),(0,m.jsx)(c,{filename:`src/app/api/config.${r}`,tsCode:`import { Hono } from 'hono'
import { getEnv } from 'bini-env'

const app = new Hono().basePath('/api')

app.get('/api/config', (c) => {
  const region = getEnv(c, 'AWS_REGION') ?? 'us-east-1'
  const logLevel = getEnv(c, 'LOG_LEVEL') ?? 'info'
  const debug = getEnv(c, 'DEBUG_MODE') === 'true'

  return c.json({ region, logLevel, debug })
})

export default app`,jsCode:`import { Hono } from 'hono'
import { getEnv } from 'bini-env'

const app = new Hono().basePath('/api')

app.get('/api/config', (c) => {
  const region = getEnv(c, 'AWS_REGION') ?? 'us-east-1'
  const logLevel = getEnv(c, 'LOG_LEVEL') ?? 'info'
  const debug = getEnv(c, 'DEBUG_MODE') === 'true'

  return c.json({ region, logLevel, debug })
})

export default app`}),(0,m.jsx)(u,{className:`mt-8 mb-3`,children:`requireEnv(source, key)`}),(0,m.jsxs)(o,{className:`mb-4`,children:[`Returns `,(0,m.jsx)(s,{children:`string`}),`. Throws`,` `,(0,m.jsx)(s,{children:`Error('[bini-env] Missing required environment variable: "KEY"')`}),` when the variable is missing, empty, or not a string, and logs a descriptive error to the terminal first.`]}),(0,m.jsx)(u,{className:`mt-8 mb-3`,children:`checkEnv(source, keys) and requireEnvs(source, keys)`}),(0,m.jsxs)(o,{className:`mb-4`,children:[`Validate several variables at once. `,(0,m.jsx)(s,{children:`checkEnv`}),` returns`,` `,(0,m.jsx)(s,{children:`{ ok: boolean, missing: string[] }`}),` without throwing. `,(0,m.jsx)(s,{children:`requireEnvs`}),` throws one error listing every missing name.`]}),(0,m.jsx)(c,{filename:`src/app/api/multi.${r}`,tsCode:`import { Hono } from 'hono'
import { checkEnv, requireEnvs } from 'bini-env'

const app = new Hono().basePath('/api')

app.get('/api/multi', (c) => {
  // Non-throwing: returns { ok, missing }
  const { ok, missing } = checkEnv(c, ['DATABASE_URL', 'REDIS_URL', 'SESSION_SECRET'])
  if (!ok) return c.json({ error: \`Missing: \${missing.join(', ')}\` }, 500)

  // Throwing: returns a record of key -> value
  const { DATABASE_URL, REDIS_URL } = requireEnvs(c, ['DATABASE_URL', 'REDIS_URL'])
  return c.json({ has: { DATABASE_URL, REDIS_URL } })
})

export default app`,jsCode:`import { Hono } from 'hono'
import { checkEnv, requireEnvs } from 'bini-env'

const app = new Hono().basePath('/api')

app.get('/api/multi', (c) => {
  // Non-throwing: returns { ok, missing }
  const { ok, missing } = checkEnv(c, ['DATABASE_URL', 'REDIS_URL', 'SESSION_SECRET'])
  if (!ok) return c.json({ error: \`Missing: \${missing.join(', ')}\` }, 500)

  // Throwing: returns a record of key -> value
  const { DATABASE_URL, REDIS_URL } = requireEnvs(c, ['DATABASE_URL', 'REDIS_URL'])
  return c.json({ has: { DATABASE_URL, REDIS_URL } })
})

export default app`}),(0,m.jsx)(u,{className:`mt-8 mb-3`,children:`Client-side access`}),(0,m.jsxs)(o,{className:`mb-4`,children:[`On the client, use `,(0,m.jsx)(s,{children:`import.meta.env`}),` for public variables. Only `,(0,m.jsx)(s,{children:`BINI_`}),` and`,` `,(0,m.jsx)(s,{children:`VITE_`}),` prefixed variables are available.`]}),(0,m.jsx)(i,{headers:[`Environment`,`Access Method`,`Behavior`],rows:[[`Client`,`import.meta.env.KEY`,`Bundled at build time. Only BINI_ and VITE_ prefixes.`],[`API Routes`,`getEnv(c, key) / requireEnv(c, key)`,`Runtime bindings. All variables, including secrets.`]]})]}),(0,m.jsxs)(a,{id:`security`,title:`Security Best Practices`,children:[(0,m.jsx)(u,{children:`Rule 1: Never Prefix Secrets`}),(0,m.jsx)(c,{filename:`.env`,lang:`text`,code:`# .env

# BAD - This will be exposed to the browser!
BINI_DATABASE_URL=postgres://...

# GOOD - Not exposed, read via getEnv/requireEnv in API routes
DATABASE_URL=postgres://...`}),(0,m.jsxs)(l,{children:[(0,m.jsx)(s,{children:`biniEnv()`}),` warns when a variable name contains `,(0,m.jsx)(s,{children:`SECRET`}),`,`,` `,(0,m.jsx)(s,{children:`PASSWORD`}),`, `,(0,m.jsx)(s,{children:`PASSWD`}),`, `,(0,m.jsx)(s,{children:`PRIVATE`}),`, or `,(0,m.jsx)(s,{children:`TOKEN`}),` and starts with`,` `,(0,m.jsx)(s,{children:`BINI_`}),` or `,(0,m.jsx)(s,{children:`VITE_`}),`. The check is by name only; it cannot tell whether a value is actually sensitive.`]}),(0,m.jsx)(u,{className:`mt-8 mb-3`,children:`Rule 2: Use BINI_ or VITE_ for Public Data`}),(0,m.jsx)(c,{filename:`.env`,lang:`text`,code:`# .env

# GOOD - Public data
BINI_API_URL=https://api.example.com
VITE_GA_ID=UA-XXXXX`}),(0,m.jsx)(u,{className:`mt-8 mb-3`,children:`Rule 3: Do not Leave Secret Placeholders Empty`}),(0,m.jsxs)(o,{className:`mb-0`,children:[`An empty value (`,(0,m.jsx)(s,{children:`KEY=`}),`) is mirrored as an empty string, and `,(0,m.jsx)(s,{children:`requireEnv`}),` `,`treats it as missing and throws - so a blank placeholder never passes as configured.`,` `,(0,m.jsx)(s,{children:`getEnv`}),` returns the empty string as-is, so check for it explicitly if you rely on it.`]})]}),(0,m.jsx)(a,{id:`troubleshooting`,title:`Troubleshooting`,children:(0,m.jsx)(i,{headers:[`Problem`,`Solution`],rows:[[`Env var undefined in production`,`The process.env mirror only runs for vite dev and vite preview. In production, set variables in your hosting platform env dashboard (Vercel, Netlify, Cloudflare, etc.).`],[`Works in dev, undefined in prod`,`Local dev works because biniEnv() loads .env files and mirrors them into process.env. Production requires platform-level configuration.`],[`requireEnv still throws even though my key is in .env`,`If the value is KEY= with nothing after the =, it's treated as missing by requireEnv. Give it a real value. Also confirm the mirror only runs during vite dev and vite preview.`],[`getEnv returned an empty string instead of my default`,`An empty .env value is returned as '', and ?? only falls back for undefined. Use getEnv(c, 'KEY') || 'default', or remove the empty line.`],[`My BINI_ var is exposed to the browser`,`Yes, by design. BINI_ is exposed the same way as VITE_. Use no prefix for secrets.`],[`bini-env is not reading my .env from the right folder`,`biniEnv() reads from your Vite envDir if set, otherwise root, otherwise the working directory. Double-check envDir and root in vite.config.ts.`],[`Cloudflare secret not found`,`Secrets set via wrangler secret put are only available via c.env inside a handler. Make sure you pass c to getEnv / requireEnv.`],[`Types not found`,`Add /// <reference types="vite/client" /> to your tsconfig.json or entry file.`]]})}),(0,m.jsxs)(a,{id:`complete-example`,title:`Complete Example`,children:[(0,m.jsx)(p,{fileWidth:260,rows:[{n:`.env`,dot:!0},{n:`src`},{n:`app`,d:1},{n:`page.${h}`,d:2,url:`/`},{n:`api`,d:2},{n:`config.${r}`,d:3,fn:!0,dot:!0,url:`/api/config`}]}),(0,m.jsx)(c,{filename:`.env`,lang:`text`,code:`# .env
BINI_PUBLIC_API_URL=https://api.example.com
VITE_APP_NAME=My App
DATABASE_URL=postgres://localhost:5432/mydb
JWT_SECRET=your_jwt_secret`}),(0,m.jsx)(c,{filename:`src/app/page.${h}`,code:`// src/app/page.tsx
export default function HomePage() {
  const apiUrl = import.meta.env.BINI_PUBLIC_API_URL
  const appName = import.meta.env.VITE_APP_NAME
  return <h1>{appName}</h1>
}`}),(0,m.jsx)(c,{filename:`src/app/api/config.${r}`,tsCode:`// src/app/api/config.ts
import { Hono } from 'hono'
import { getEnv, requireEnv } from 'bini-env'

const app = new Hono().basePath('/api')

app.get('/api/config', (c) => {
  try {
    const dbUrl = requireEnv(c, 'DATABASE_URL')
    const jwtSecret = requireEnv(c, 'JWT_SECRET')
    const debug = getEnv(c, 'DEBUG_MODE') === 'true'

    return c.json({ debug, dbConnected: true })
  } catch (error: any) {
    return c.json({ error: error.message }, 500)
  }
})

export default app`,jsCode:`// src/app/api/config.js
import { Hono } from 'hono'
import { getEnv, requireEnv } from 'bini-env'

const app = new Hono().basePath('/api')

app.get('/api/config', (c) => {
  try {
    const dbUrl = requireEnv(c, 'DATABASE_URL')
    const jwtSecret = requireEnv(c, 'JWT_SECRET')
    const debug = getEnv(c, 'DEBUG_MODE') === 'true'

    return c.json({ debug, dbConnected: true })
  } catch (error) {
    return c.json({ error: error.message }, 500)
  }
})

export default app`})]}),(0,m.jsxs)(`div`,{className:`mt-8 grid gap-3 sm:grid-cols-2`,children:[(0,m.jsxs)(t,{to:`/docs/env-prefixes`,className:`group block rounded-lg border border-neutral-200 bg-white p-5 transition-colors hover:border-neutral-300 dark:border-neutral-800 dark:bg-black dark:hover:border-neutral-700`,children:[(0,m.jsx)(`h4`,{className:`mb-1 font-medium text-neutral-900 dark:text-neutral-100`,children:`Prefixes & Client Exposure`}),(0,m.jsx)(`p`,{className:`text-sm text-neutral-500 dark:text-neutral-400`,children:`What gets bundled and what stays server-side.`})]}),(0,m.jsxs)(t,{to:`/docs/env-api`,className:`group block rounded-lg border border-neutral-200 bg-white p-5 transition-colors hover:border-neutral-300 dark:border-neutral-800 dark:bg-black dark:hover:border-neutral-700`,children:[(0,m.jsx)(`h4`,{className:`mb-1 font-medium text-neutral-900 dark:text-neutral-100`,children:`Using in API Routes`}),(0,m.jsx)(`p`,{className:`text-sm text-neutral-500 dark:text-neutral-400`,children:`Read env vars from Hono handlers.`})]}),(0,m.jsxs)(t,{to:`/docs/api-routes`,className:`group block rounded-lg border border-neutral-200 bg-white p-5 transition-colors hover:border-neutral-300 dark:border-neutral-800 dark:bg-black dark:hover:border-neutral-700`,children:[(0,m.jsx)(`h4`,{className:`mb-1 font-medium text-neutral-900 dark:text-neutral-100`,children:`API Routes Overview`}),(0,m.jsx)(`p`,{className:`text-sm text-neutral-500 dark:text-neutral-400`,children:`Files under app/api/ map to /api/*.`})]}),(0,m.jsxs)(t,{to:`/docs/deploying`,className:`group block rounded-lg border border-neutral-200 bg-white p-5 transition-colors hover:border-neutral-300 dark:border-neutral-800 dark:bg-black dark:hover:border-neutral-700`,children:[(0,m.jsx)(`h4`,{className:`mb-1 font-medium text-neutral-900 dark:text-neutral-100`,children:`Deployment`}),(0,m.jsx)(`p`,{className:`text-sm text-neutral-500 dark:text-neutral-400`,children:`Deploy to Node, Vercel, Netlify, Cloudflare, or Deno.`})]})]})]})}function _(){return(0,m.jsx)(r,{title:`Environment Variables`,description:`Standard environment variable handling for Bini.js - works across Node.js, Bun, Deno, Vercel Edge, Netlify Edge, and Cloudflare Workers.`,url:`https://bini.js.org/docs/environment-variables`,editUrl:`https://github.com/Binidu01/bini-official/edit/main/src/app/docs/environment-variables.tsx`,toc:h,prev:{to:`/docs/api-dynamic`,title:`Dynamic API Routes`},next:{to:`/docs/env-prefixes`,title:`Prefixes & Client Exposure`},children:(0,m.jsx)(g,{})})}export{_ as default};