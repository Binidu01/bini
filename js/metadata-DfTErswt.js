import{n as e,r as t}from"./index-sN4Vata8.js";import{c as n,g as r,h as i,m as a,n as o,o as s,r as c,v as l}from"./DocBlocks-CXBpT4su.js";import{i as u,l as d}from"./DocVisuals-CKn4ZEZd.js";var f=e(),p=[{id:`overview`,label:`Overview`},{id:`head-export`,label:`export const head`},{id:`generate-head`,label:`generateHead`},{id:`use-head`,label:`useHead`},{id:`document-head`,label:`The document export`},{id:`open-graph`,label:`Open Graph`},{id:`twitter-cards`,label:`Twitter Cards`},{id:`icons`,label:`Icons`},{id:`default-images`,label:`Default Images`},{id:`nested`,label:`Nested layouts`},{id:`how-it-works`,label:`How it works`},{id:`complete-example`,label:`Complete example`}];function m(){let e=l()===`js`?`jsx`:`tsx`;return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsxs)(i,{id:`overview`,title:`Overview`,children:[(0,f.jsxs)(a,{children:[`Bini.js writes your page's `,(0,f.jsx)(o,{children:`<head>`}),` from the route file itself. There are three ways to set it, all written into the static HTML at build time.`]}),(0,f.jsx)(r,{headers:[`Export / Hook`,`Best for`,`Where to use`],rows:[[`export const head`,`Static site-wide or per-page head tags`,`Any page or layout`],[`generateHead({ params })`,`Dynamic head tags that depend on route params`,`Dynamic pages`],[`useHead({ ... })`,`Shared layouts, title templates`,`Any component, including layouts`],[`export const document`,`The full <html> and <body> element plus a head tree`,`Root layout only`]]}),(0,f.jsxs)(c,{children:[`Head tags are `,(0,f.jsx)(`strong`,{children:`not merged`}),`. The nearest export or hook wins. Pick one method for the layout and override it on pages that need different tags.`]})]}),(0,f.jsxs)(i,{id:`head-export`,title:`export const head`,children:[(0,f.jsxs)(a,{children:[`The simplest way to set the head: export a `,(0,f.jsx)(o,{children:`head`}),` object from a page or layout. Every field is optional.`]}),(0,f.jsx)(s,{filename:`src/app/layout.${e}`,tsCode:`export const head = {
  title: 'My App',
  meta: [
    { name: 'description', content: 'Built with Bini.js' },
    { name: 'theme-color', content: '#00CFFF' },
  ],
  link: [
    { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
    { rel: 'manifest', href: '/site.webmanifest' },
  ],
  script: [
    { type: 'application/ld+json', innerHTML: JSON.stringify({ '@type': 'WebSite' }) },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}`,jsCode:`export const head = {
  title: 'My App',
  meta: [
    { name: 'description', content: 'Built with Bini.js' },
    { name: 'theme-color', content: '#00CFFF' },
  ],
  link: [
    { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
    { rel: 'manifest', href: '/site.webmanifest' },
  ],
  script: [
    { type: 'application/ld+json', innerHTML: JSON.stringify({ '@type': 'WebSite' }) },
  ],
}

export default function RootLayout({ children }) {
  return <>{children}</>
}`})]}),(0,f.jsxs)(i,{id:`generate-head`,title:`generateHead`,children:[(0,f.jsxs)(a,{children:[`For dynamic routes, export `,(0,f.jsx)(o,{children:`generateHead`}),` to compute the head from the route params. This runs at build time for each URL returned by `,(0,f.jsx)(o,{children:`generateStaticParams`}),`.`]}),(0,f.jsx)(s,{filename:`src/app/blog/[slug]/page.${e}`,tsCode:`export function generateStaticParams() {
  return [{ slug: 'hello-world' }, { slug: 'second-post' }]
}

export function generateHead({ params }: { params: { slug: string } }) {
  return {
    title: 'Post: ' + params.slug,
    meta: [
      { property: 'og:title', content: 'Post: ' + params.slug },
      { property: 'og:type', content: 'article' },
    ],
  }
}

export default function BlogPost({ params }: { params: { slug: string } }) {
  return <h1>Post: {params.slug}</h1>
}`,jsCode:`export function generateStaticParams() {
  return [{ slug: 'hello-world' }, { slug: 'second-post' }]
}

export function generateHead({ params }) {
  return {
    title: 'Post: ' + params.slug,
    meta: [
      { property: 'og:title', content: 'Post: ' + params.slug },
      { property: 'og:type', content: 'article' },
    ],
  }
}

export default function BlogPost({ params }) {
  return <h1>Post: {params.slug}</h1>
}`}),(0,f.jsxs)(c,{children:[`Pages that do not export `,(0,f.jsx)(o,{children:`generateStaticParams`}),` are client-rendered SPA pages, so their `,(0,f.jsx)(o,{children:`generateHead`}),` result is only applied when they are prerendered via link-crawling or listed params.`]})]}),(0,f.jsxs)(i,{id:`use-head`,title:`useHead`,children:[(0,f.jsxs)(a,{children:[`Call `,(0,f.jsx)(o,{children:`useHead`}),` inside any component. In a layout it is the easiest way to set a site-wide `,(0,f.jsx)(o,{children:`titleTemplate`}),` that nested pages inherit.`]}),(0,f.jsx)(s,{filename:`src/app/layout.${e}`,tsCode:`import { useHead } from 'bini-router/client'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  useHead({
    titleTemplate: '%s | My App',
    title: 'Home',
    meta: [
      { name: 'description', content: 'Built with Bini.js' },
    ],
  })

  return <main>{children}</main>
}`,jsCode:`import { useHead } from 'bini-router/client'

export default function RootLayout({ children }) {
  useHead({
    titleTemplate: '%s | My App',
    title: 'Home',
    meta: [
      { name: 'description', content: 'Built with Bini.js' },
    ],
  })

  return <main>{children}</main>
}`}),(0,f.jsxs)(a,{children:[`A page that calls `,(0,f.jsx)(o,{children:`useHead`}),` with its own title overrides the layout title but inherits the template, so the final `,(0,f.jsx)(o,{children:`<title>`}),` becomes`,` `,(0,f.jsx)(o,{children:`Page title | My App`}),`.`]})]}),(0,f.jsxs)(i,{id:`document-head`,title:`The document export`,children:[(0,f.jsxs)(a,{children:[`The `,(0,f.jsx)(o,{children:`document`}),` export on the root layout gives you full control over the`,` `,(0,f.jsx)(o,{children:`<html>`}),` and `,(0,f.jsx)(o,{children:`<body>`}),` elements as well as the head. It is only needed when you want to set attributes on `,(0,f.jsx)(o,{children:`<html>`}),` (like `,(0,f.jsx)(o,{children:`lang`}),`) or`,` `,(0,f.jsx)(o,{children:`<body>`}),` (like a class), or when you need a full head node tree for advanced cases.`]}),(0,f.jsx)(s,{filename:`src/app/layout.${e}`,tsCode:`const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'My App',
}

export const document = {
  html: { lang: 'en' },
  body: { class: 'antialiased' },
  head: (
    <>
      <title>My App</title>
      <meta name="description" content="Built with Bini.js" />
      <meta name="theme-color" content="#00CFFF" />

      <link rel="manifest" href="/site.webmanifest" />
      <link rel="icon" type="image/x-icon" href="/favicon.ico" />
      <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />

      <meta property="og:title" content="My App" />
      <meta property="og:description" content="Built with Bini.js" />
      <meta property="og:image" content="/og-image.png" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:creator" content="@your_handle" />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  ),
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}`,jsCode:`const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'My App',
}

export const document = {
  html: { lang: 'en' },
  body: { class: 'antialiased' },
  head: (
    <>
      <title>My App</title>
      <meta name="description" content="Built with Bini.js" />
      <meta name="theme-color" content="#00CFFF" />

      <link rel="manifest" href="/site.webmanifest" />
      <link rel="icon" type="image/x-icon" href="/favicon.ico" />
      <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />

      <meta property="og:title" content="My App" />
      <meta property="og:description" content="Built with Bini.js" />
      <meta property="og:image" content="/og-image.png" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:creator" content="@your_handle" />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  ),
}

export default function RootLayout({ children }) {
  return <>{children}</>
}`}),(0,f.jsxs)(c,{children:[`Do not render `,(0,f.jsx)(o,{children:`<html>`}),` inside a layout. A layout that returns an`,` `,(0,f.jsx)(o,{children:`<html>`}),` element is excluded from the chain. To set attributes on`,` `,(0,f.jsx)(o,{children:`<html>`}),` or `,(0,f.jsx)(o,{children:`<body>`}),`, use the `,(0,f.jsx)(o,{children:`document`}),` export.`]})]}),(0,f.jsxs)(i,{id:`open-graph`,title:`Open Graph`,children:[(0,f.jsx)(a,{children:`Open Graph tags control previews on Facebook, LinkedIn, and Slack.`}),(0,f.jsx)(s,{filename:`src/app/about/page.${e}`,tsCode:`export const head = {
  title: 'About Us',
  meta: [
    { property: 'og:title', content: 'About Us - My App' },
    { property: 'og:description', content: 'Learn more about our company' },
    { property: 'og:url', content: 'https://myapp.com/about' },
    { property: 'og:type', content: 'website' },
    { property: 'og:site_name', content: 'My App' },
    { property: 'og:image', content: '/og-image.png' },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
  ],
}`,jsCode:`export const head = {
  title: 'About Us',
  meta: [
    { property: 'og:title', content: 'About Us - My App' },
    { property: 'og:description', content: 'Learn more about our company' },
    { property: 'og:url', content: 'https://myapp.com/about' },
    { property: 'og:type', content: 'website' },
    { property: 'og:site_name', content: 'My App' },
    { property: 'og:image', content: '/og-image.png' },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
  ],
}`})]}),(0,f.jsxs)(i,{id:`twitter-cards`,title:`Twitter Cards`,children:[(0,f.jsx)(a,{children:`Twitter (X) card fields control how links appear in the feed.`}),(0,f.jsx)(s,{filename:`src/app/blog/[slug]/page.${e}`,tsCode:`export function generateHead({ params }: { params: { slug: string } }) {
  return {
    title: 'Post: ' + params.slug,
    meta: [
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: 'Post: ' + params.slug },
      { name: 'twitter:description', content: 'A comprehensive guide to Bini.js' },
      { name: 'twitter:creator', content: '@your_handle' },
      { name: 'twitter:image', content: '/og-image.png' },
    ],
  }
}`,jsCode:`export function generateHead({ params }) {
  return {
    title: 'Post: ' + params.slug,
    meta: [
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: 'Post: ' + params.slug },
      { name: 'twitter:description', content: 'A comprehensive guide to Bini.js' },
      { name: 'twitter:creator', content: '@your_handle' },
      { name: 'twitter:image', content: '/og-image.png' },
    ],
  }
}`})]}),(0,f.jsxs)(i,{id:`icons`,title:`Icons`,children:[(0,f.jsxs)(a,{children:[`Add icon links to the `,(0,f.jsx)(o,{children:`link`}),` array of `,(0,f.jsx)(o,{children:`head`}),` (or to`,` `,(0,f.jsx)(o,{children:`document.head`}),`).`]}),(0,f.jsx)(s,{filename:`src/app/layout.${e}`,tsCode:`export const head = {
  link: [
    { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
    { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
    { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
  ],
}`,jsCode:`export const head = {
  link: [
    { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
    { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
    { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
  ],
}`})]}),(0,f.jsxs)(i,{id:`default-images`,title:`Default Images`,children:[(0,f.jsxs)(a,{children:[`Put static assets in `,(0,f.jsx)(o,{children:`public/`}),`. Reference them by absolute path in`,` `,(0,f.jsx)(o,{children:`head`}),` or `,(0,f.jsx)(o,{children:`document.head`}),`.`]}),(0,f.jsx)(u,{width:240,rows:[{n:`public`},{n:`favicon.ico`,d:1},{n:`apple-touch-icon.png`,d:1},{n:`og-image.png`,d:1,dot:!0},{n:`logo.png`,d:1},{n:`site.webmanifest`,d:1}]}),(0,f.jsxs)(c,{children:[`Recommended Open Graph size is 1200×630. No extra config - files in `,(0,f.jsx)(o,{children:`public/`}),` are served as-is.`]})]}),(0,f.jsxs)(i,{id:`nested`,title:`Nested layouts`,children:[(0,f.jsxs)(a,{children:[`Head exports and hooks are not merged. The nearest one wins: a page's`,` `,(0,f.jsx)(o,{children:`head`}),` overrides the layout's. Use `,(0,f.jsx)(o,{children:`useHead`}),` with a`,` `,(0,f.jsx)(o,{children:`titleTemplate`}),` if you want the layout's title pattern to reach every page.`]}),(0,f.jsx)(d,{fileWidth:260,rows:[{n:`app`},{n:`layout.${e}`,d:1,dot:!0},{n:`page.${e}`,d:1,url:`/`},{n:`blog`,d:1},{n:`layout.${e}`,d:2,dot:!0},{n:`page.${e}`,d:2,url:`/blog`},{n:`[slug]`,d:2},{n:`page.${e}`,d:3,url:`/blog/:slug`,dot:!0}]}),(0,f.jsx)(s,{filename:`src/app/blog/layout.${e}`,tsCode:`export const head = {
  title: 'Blog | My App',
  meta: [
    { name: 'description', content: 'Read the latest articles' },
  ],
}`,jsCode:`export const head = {
  title: 'Blog | My App',
  meta: [
    { name: 'description', content: 'Read the latest articles' },
  ],
}`})]}),(0,f.jsxs)(i,{id:`how-it-works`,title:`How it works`,children:[(0,f.jsxs)(a,{children:[`During `,(0,f.jsx)(o,{children:`vite build`}),`, Bini.js serializes the resolved head into the static HTML for every prerendered route.`]}),(0,f.jsx)(c,{children:(0,f.jsxs)(`ul`,{className:`list-disc space-y-2 pl-5`,children:[(0,f.jsxs)(`li`,{children:[(0,f.jsx)(`strong`,{children:`head:`}),` serialized into the page's head.`]}),(0,f.jsxs)(`li`,{children:[(0,f.jsx)(`strong`,{children:`Nested routes:`}),` the nearest export or hook wins, no merging.`]}),(0,f.jsxs)(`li`,{children:[(0,f.jsx)(`strong`,{children:`Dynamic routes:`}),` use `,(0,f.jsx)(o,{children:`generateHead`}),` or`,` `,(0,f.jsx)(o,{children:`generateStaticParams`}),`. Pages that only exist on the client fall back to the layout's head.`]}),(0,f.jsxs)(`li`,{children:[(0,f.jsx)(`strong`,{children:`document:`}),` controls the full `,(0,f.jsx)(o,{children:`<html>`}),` and`,` `,(0,f.jsx)(o,{children:`<body>`}),` elements as well as the head.`]})]})})]}),(0,f.jsxs)(i,{id:`complete-example`,title:`Complete example`,children:[(0,f.jsxs)(a,{children:[`The root layout uses `,(0,f.jsx)(o,{children:`head`}),` for the site-wide defaults. Pages and layouts can override it with their own `,(0,f.jsx)(o,{children:`head`}),` export.`]}),(0,f.jsx)(s,{filename:`src/app/layout.${e}`,tsCode:`export const head = {
  title: 'My App',
  meta: [
    { name: 'description', content: 'Built with Bini.js' },
  ],
  link: [
    { rel: 'icon', href: '/favicon.ico' },
    { rel: 'manifest', href: '/site.webmanifest' },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}`,jsCode:`export const head = {
  title: 'My App',
  meta: [
    { name: 'description', content: 'Built with Bini.js' },
  ],
  link: [
    { rel: 'icon', href: '/favicon.ico' },
    { rel: 'manifest', href: '/site.webmanifest' },
  ],
}

export default function RootLayout({ children }) {
  return <>{children}</>
}`}),(0,f.jsx)(s,{filename:`src/app/blog/[slug]/page.${e}`,tsCode:`export function generateHead({ params }: { params: { slug: string } }) {
  return {
    title: 'Post: ' + params.slug,
    meta: [
      { property: 'og:title', content: 'Post: ' + params.slug },
      { property: 'og:image', content: '/og-image.png' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
  }
}

export default function BlogPost({ params }: { params: { slug: string } }) {
  return <h1>Post: {params.slug}</h1>
}`,jsCode:`export function generateHead({ params }) {
  return {
    title: 'Post: ' + params.slug,
    meta: [
      { property: 'og:title', content: 'Post: ' + params.slug },
      { property: 'og:image', content: '/og-image.png' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
  }
}

export default function BlogPost({ params }) {
  return <h1>Post: {params.slug}</h1>
}`})]}),(0,f.jsxs)(`div`,{className:`mt-8 grid gap-3 sm:grid-cols-2`,children:[(0,f.jsxs)(t,{to:`/docs/og-twitter`,className:`group block rounded-lg border border-neutral-200 bg-white p-5 transition-colors hover:border-neutral-300 dark:border-neutral-800 dark:bg-black dark:hover:border-neutral-700`,children:[(0,f.jsx)(`h4`,{className:`mb-1 font-medium text-neutral-900 dark:text-neutral-100`,children:`Open Graph & Twitter`}),(0,f.jsx)(`p`,{className:`text-sm text-neutral-500 dark:text-neutral-400`,children:`Control social preview cards.`})]}),(0,f.jsxs)(t,{to:`/docs/icons`,className:`group block rounded-lg border border-neutral-200 bg-white p-5 transition-colors hover:border-neutral-300 dark:border-neutral-800 dark:bg-black dark:hover:border-neutral-700`,children:[(0,f.jsx)(`h4`,{className:`mb-1 font-medium text-neutral-900 dark:text-neutral-100`,children:`Icons & Favicons`}),(0,f.jsx)(`p`,{className:`text-sm text-neutral-500 dark:text-neutral-400`,children:`Set icons and web manifests.`})]}),(0,f.jsxs)(t,{to:`/docs/layouts-and-pages`,className:`group block rounded-lg border border-neutral-200 bg-white p-5 transition-colors hover:border-neutral-300 dark:border-neutral-800 dark:bg-black dark:hover:border-neutral-700`,children:[(0,f.jsx)(`h4`,{className:`mb-1 font-medium text-neutral-900 dark:text-neutral-100`,children:`Layouts and Pages`}),(0,f.jsx)(`p`,{className:`text-sm text-neutral-500 dark:text-neutral-400`,children:`Create your first pages and wrap them in shared layouts.`})]}),(0,f.jsxs)(t,{to:`/docs/dynamic-routes`,className:`group block rounded-lg border border-neutral-200 bg-white p-5 transition-colors hover:border-neutral-300 dark:border-neutral-800 dark:bg-black dark:hover:border-neutral-700`,children:[(0,f.jsx)(`h4`,{className:`mb-1 font-medium text-neutral-900 dark:text-neutral-100`,children:`Dynamic Routes`}),(0,f.jsx)(`p`,{className:`text-sm text-neutral-500 dark:text-neutral-400`,children:`Match URL segments with dynamic parameters and catch-alls.`})]}),(0,f.jsxs)(t,{to:`/docs/deploying`,className:`group block rounded-lg border border-neutral-200 bg-white p-5 transition-colors hover:border-neutral-300 dark:border-neutral-800 dark:bg-black dark:hover:border-neutral-700`,children:[(0,f.jsx)(`h4`,{className:`mb-1 font-medium text-neutral-900 dark:text-neutral-100`,children:`Deployment`}),(0,f.jsx)(`p`,{className:`text-sm text-neutral-500 dark:text-neutral-400`,children:`Deploy to Node, Vercel, Netlify, Cloudflare, or Deno, or build native apps in CI.`})]}),(0,f.jsxs)(t,{to:`/docs/installation`,className:`group block rounded-lg border border-neutral-200 bg-white p-5 transition-colors hover:border-neutral-300 dark:border-neutral-800 dark:bg-black dark:hover:border-neutral-700`,children:[(0,f.jsx)(`h4`,{className:`mb-1 font-medium text-neutral-900 dark:text-neutral-100`,children:`Installation`}),(0,f.jsx)(`p`,{className:`text-sm text-neutral-500 dark:text-neutral-400`,children:`Review CLI flags and system requirements.`})]})]})]})}function h(){return(0,f.jsx)(n,{title:`Metadata`,description:`Set the page's <head> with export const head, generateHead, or useHead.`,url:`https://bini.js.org/docs/metadata`,editUrl:`https://github.com/Binidu01/bini-official/edit/main/src/app/docs/metadata.tsx`,toc:p,prev:{to:`/docs/accessing-route-data`,title:`Accessing Route Data`},next:{to:`/docs/og-twitter`,title:`Open Graph & Twitter`},children:(0,f.jsx)(m,{})})}export{h as default};