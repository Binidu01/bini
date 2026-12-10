import{n as e,r as t}from"./index-CBctGBVW.js";import{c as n,g as r,h as i,m as a,n as o,o as s,r as c,u as l,v as u}from"./DocBlocks-YObn4aBV.js";import{i as d}from"./DocVisuals-Bpd8ZtbE.js";var f=e(),p=[{id:`overview`,label:`Overview`},{id:`use-head`,label:`Using useHead`},{id:`head-export`,label:`Using export const head`},{id:`dynamic-head`,label:`Dynamic icons with generateHead`},{id:`icon-types`,label:`Icon Types`},{id:`favicons`,label:`Favicons`},{id:`apple-touch`,label:`Apple Touch Icons`},{id:`manifest`,label:`Manifest & Icons`},{id:`default-images`,label:`Default Images`},{id:`complete-example`,label:`Complete Example`}];function m(){let e=u()===`js`?`jsx`:`tsx`;return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsxs)(i,{id:`overview`,title:`Overview`,children:[(0,f.jsxs)(a,{children:[`Icons cover browser tabs, bookmarks, the iOS home screen, and Android / PWA install. Bini.js writes your icon tags into the page's head via`,` `,(0,f.jsxs)(o,{children:[`useHead(`,`{ link: [...] }`,`)`]}),` in any component, or`,` `,(0,f.jsxs)(o,{children:[`export const head = `,`{ link: [...] }`]}),` for static page-level icons. For dynamic routes use `,(0,f.jsxs)(o,{children:[`generateHead(`,`{ params }`,`)`]}),`.`]}),(0,f.jsx)(c,{children:(0,f.jsxs)(`ul`,{className:`list-disc space-y-2 pl-5`,children:[(0,f.jsxs)(`li`,{children:[(0,f.jsx)(`strong`,{children:`Favicons:`}),` `,(0,f.jsx)(o,{children:`<link rel="icon">`}),` - SVG and ICO with sizes`]}),(0,f.jsxs)(`li`,{children:[(0,f.jsx)(`strong`,{children:`Apple Touch:`}),` `,(0,f.jsx)(o,{children:`<link rel="apple-touch-icon">`}),` - 180×180 for iOS home screen`]}),(0,f.jsxs)(`li`,{children:[(0,f.jsx)(`strong`,{children:`Manifest:`}),` `,(0,f.jsx)(o,{children:`<link rel="manifest">`}),` +`,` `,(0,f.jsx)(o,{children:`public/site.webmanifest`})]}),(0,f.jsxs)(`li`,{children:[(0,f.jsx)(`strong`,{children:`Defaults:`}),` drop files in `,(0,f.jsx)(o,{children:`public/`}),` - no extra config required`]})]})})]}),(0,f.jsxs)(i,{id:`use-head`,title:`Using useHead`,children:[(0,f.jsxs)(a,{children:[`The README's primary way to set head tags in a component is`,` `,(0,f.jsx)(o,{children:`useHead()`}),`. Import it from `,(0,f.jsx)(o,{children:`bini-router/client`}),` and call it at the top of any component - the root layout is the usual place for icon tags.`]}),(0,f.jsx)(s,{filename:`src/app/layout.${e}`,tsCode:`import { useHead } from 'bini-router/client'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  useHead({
    link: [
      { rel: 'manifest', href: '/site.webmanifest' },
      { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
      { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
      { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
    ],
  })

  return <>{children}</>
}`,jsCode:`import { useHead } from 'bini-router/client'

export default function RootLayout({ children }) {
  useHead({
    link: [
      { rel: 'manifest', href: '/site.webmanifest' },
      { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
      { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
      { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
    ],
  })

  return <>{children}</>
}`}),(0,f.jsxs)(c,{children:[(0,f.jsx)(o,{children:`useHead`}),` is a hook, so it runs inside the component. That makes it the right tool for a layout where you also want to read other hooks like `,(0,f.jsx)(o,{children:`useLocation`}),` or`,` `,(0,f.jsx)(o,{children:`useParams`}),`. For purely static page-level icons, `,(0,f.jsx)(o,{children:`export const head`}),` is the shorter form.`]})]}),(0,f.jsxs)(i,{id:`head-export`,title:`Using export const head`,children:[(0,f.jsxs)(a,{children:[`When you do not need hooks (no reading of `,(0,f.jsx)(o,{children:`location`}),`, `,(0,f.jsx)(o,{children:`params`}),`, or other state), export a `,(0,f.jsx)(o,{children:`head`}),` object from the page or layout. It's equivalent to`,` `,(0,f.jsx)(o,{children:`useHead`}),` but declared statically.`]}),(0,f.jsx)(s,{filename:`src/app/layout.${e}`,tsCode:`export const head = {
  link: [
    { rel: 'manifest', href: '/site.webmanifest' },
    { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
    { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
    { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}`,jsCode:`export const head = {
  link: [
    { rel: 'manifest', href: '/site.webmanifest' },
    { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
    { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
    { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
  ],
}

export default function RootLayout({ children }) {
  return <>{children}</>
}`}),(0,f.jsxs)(c,{children:[(0,f.jsx)(o,{children:`export const head`}),` and `,(0,f.jsx)(o,{children:`useHead`}),` write the same tags to the same place. Pick one per route. If a page exports `,(0,f.jsx)(o,{children:`head`}),`, it overrides the layout's `,(0,f.jsx)(o,{children:`head`}),` `,`for that route - the tags are not merged.`]})]}),(0,f.jsxs)(i,{id:`dynamic-head`,title:`Dynamic icons with generateHead`,children:[(0,f.jsxs)(a,{children:[`When the icon depends on the route (for example a different favicon per section, or an icon derived from the route's `,(0,f.jsx)(o,{children:`params`}),`), export `,(0,f.jsx)(o,{children:`generateHead`}),` instead of`,` `,(0,f.jsx)(o,{children:`head`}),`. It runs at build time for each URL returned by`,` `,(0,f.jsx)(o,{children:`generateStaticParams`}),`, so each page gets its own icon links.`]}),(0,f.jsx)(s,{filename:`src/app/blog/[slug]/page.${e}`,tsCode:`export function generateStaticParams() {
  return [{ slug: 'engineering' }, { slug: 'design' }]
}

export function generateHead({ params }: { params: { slug: string } }) {
  const sectionIcon = \`/icons/\${params.slug}.svg\`

  return {
    title: 'Post: ' + params.slug,
    link: [
      { rel: 'icon', type: 'image/svg+xml', href: sectionIcon },
      { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
    ],
  }
}

export default function BlogPost({ params }: { params: { slug: string } }) {
  return <h1>Post: {params.slug}</h1>
}`,jsCode:`export function generateStaticParams() {
  return [{ slug: 'engineering' }, { slug: 'design' }]
}

export function generateHead({ params }) {
  const sectionIcon = \`/icons/\${params.slug}.svg\`

  return {
    title: 'Post: ' + params.slug,
    link: [
      { rel: 'icon', type: 'image/svg+xml', href: sectionIcon },
      { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
    ],
  }
}

export default function BlogPost({ params }) {
  return <h1>Post: {params.slug}</h1>
}`}),(0,f.jsxs)(c,{children:[(0,f.jsx)(o,{children:`generateHead`}),` is the documented way to vary head tags per URL. The same pattern works for `,(0,f.jsx)(o,{children:`meta`}),` and `,(0,f.jsx)(o,{children:`title`}),` - see the`,` `,(0,f.jsx)(t,{to:`/docs/metadata`,className:`underline`,children:`Metadata`}),` `,`page for the full head API.`]})]}),(0,f.jsxs)(i,{id:`icon-types`,title:`Icon Types`,children:[(0,f.jsx)(r,{headers:[`Tag`,`Purpose`,`Description`],rows:[[`link rel="icon"`,`Favicon`,`Standard favicon with type and sizes`],[`link rel="shortcut icon"`,`Legacy favicon`,`Legacy shortcut icon`],[`link rel="apple-touch-icon"`,`iOS home screen`,`180×180 recommended`],[`link rel="mask-icon"`,`Pinned tab`,`Safari pinned tab icon`]]}),(0,f.jsx)(l,{className:`mt-6 mb-4`,children:`Link tag attributes`}),(0,f.jsx)(r,{headers:[`Attribute`,`Type`,`Description`],rows:[[`href`,`string`,`URL to icon file`],[`type`,`string`,`MIME type e.g. image/svg+xml`],[`sizes`,`string`,`Size e.g. 32x32, 180x180`],[`rel`,`string`,`Relationship, e.g. icon or apple-touch-icon`]]})]}),(0,f.jsxs)(i,{id:`favicons`,title:`Favicons`,children:[(0,f.jsx)(a,{children:`Prefer SVG for modern browsers, with PNG and ICO as fallbacks.`}),(0,f.jsx)(s,{filename:`src/app/layout.${e}`,tsCode:`import { useHead } from 'bini-router/client'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  useHead({
    link: [
      { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
      { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
      { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' },
      { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16x16.png' },
    ],
  })

  return <>{children}</>
}`,jsCode:`import { useHead } from 'bini-router/client'

export default function RootLayout({ children }) {
  useHead({
    link: [
      { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
      { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
      { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' },
      { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16x16.png' },
    ],
  })

  return <>{children}</>
}`}),(0,f.jsxs)(c,{children:[`Browsers automatically request `,(0,f.jsx)(o,{children:`/favicon.ico`}),` from the site root if no`,` `,(0,f.jsx)(o,{children:`<link rel="icon">`}),` is present. Declaring the link explicitly avoids a 404 on first visit and lets you ship SVG favicons to modern browsers.`]}),(0,f.jsx)(r,{headers:[`File`,`Size`,`Purpose`],rows:[[`favicon.svg`,`any`,`Modern browsers - scalable`],[`favicon.ico`,`32×32`,`Legacy fallback + auto-discovered at site root`],[`favicon-32x32.png`,`32×32`,`Standard tab icon`],[`favicon-16x16.png`,`16×16`,`Small tab icon`]]})]}),(0,f.jsxs)(i,{id:`apple-touch`,title:`Apple Touch Icons`,children:[(0,f.jsx)(a,{children:`Used when a user adds your site to the iOS home screen. iOS applies rounded corners unless you supply a precomposed asset.`}),(0,f.jsx)(s,{filename:`src/app/layout.${e}`,tsCode:`import { useHead } from 'bini-router/client'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  useHead({
    link: [
      { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
    ],
  })

  return <>{children}</>
}`,jsCode:`import { useHead } from 'bini-router/client'

export default function RootLayout({ children }) {
  useHead({
    link: [
      { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
    ],
  })

  return <>{children}</>
}`}),(0,f.jsxs)(c,{children:[`Use a 180×180 PNG. iOS also auto-discovers `,(0,f.jsx)(o,{children:`/apple-touch-icon.png`}),` from the site root when no `,(0,f.jsx)(o,{children:`apple-touch-icon`}),` link is present, but declaring the link explicitly is recommended so the path is unambiguous.`]})]}),(0,f.jsxs)(i,{id:`manifest`,title:`Manifest & Icons`,children:[(0,f.jsx)(a,{children:`The web app manifest supplies icons for Android home screen, splash, and PWA install.`}),(0,f.jsx)(s,{filename:`src/app/layout.${e}`,tsCode:`import { useHead } from 'bini-router/client'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  useHead({
    link: [
      { rel: 'manifest', href: '/site.webmanifest' },
    ],
    meta: [
      { name: 'theme-color', content: '#0a0a0a' },
    ],
  })

  return <>{children}</>
}`,jsCode:`import { useHead } from 'bini-router/client'

export default function RootLayout({ children }) {
  useHead({
    link: [
      { rel: 'manifest', href: '/site.webmanifest' },
    ],
    meta: [
      { name: 'theme-color', content: '#0a0a0a' },
    ],
  })

  return <>{children}</>
}`}),(0,f.jsx)(s,{filename:`public/site.webmanifest`,code:`{
  "name": "My Bini.js App",
  "short_name": "Bini",
  "icons": [
    {
      "src": "/android-chrome-192x192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "/android-chrome-512x512.png",
      "sizes": "512x512",
      "type": "image/png"
    },
    {
      "src": "/android-chrome-512x512.png",
      "sizes": "512x512",
      "type": "image/png",
      "purpose": "maskable"
    }
  ],
  "theme_color": "#0a0a0a",
  "background_color": "#ffffff",
  "display": "standalone"
}`})]}),(0,f.jsxs)(i,{id:`default-images`,title:`Default Images`,children:[(0,f.jsxs)(a,{children:[`Put assets in `,(0,f.jsx)(o,{children:`public/`}),`. Replace the defaults with your own files.`]}),(0,f.jsx)(d,{width:300,rows:[{n:`public`},{n:`favicon.ico`,d:1},{n:`favicon.svg`,d:1,dot:!0},{n:`favicon-16x16.png`,d:1},{n:`favicon-32x32.png`,d:1},{n:`apple-touch-icon.png`,d:1,dot:!0},{n:`android-chrome-192x192.png`,d:1},{n:`android-chrome-512x512.png`,d:1},{n:`og-image.png`,d:1},{n:`site.webmanifest`,d:1,dot:!0}]})]}),(0,f.jsxs)(i,{id:`complete-example`,title:`Complete Example`,children:[(0,f.jsxs)(a,{children:[`The root layout declares the site-wide icons with `,(0,f.jsx)(o,{children:`useHead`}),`. Dynamic pages can override them with `,(0,f.jsx)(o,{children:`generateHead`}),` to vary the icon per URL.`]}),(0,f.jsx)(s,{filename:`src/app/layout.${e}`,tsCode:`import { useHead } from 'bini-router/client'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  useHead({
    title: 'My Bini.js App',
    link: [
      { rel: 'manifest', href: '/site.webmanifest' },
      { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
      { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
      { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' },
      { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16x16.png' },
      { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
    ],
    meta: [
      { name: 'theme-color', content: '#0a0a0a' },
    ],
  })

  return <>{children}</>
}`,jsCode:`import { useHead } from 'bini-router/client'

export default function RootLayout({ children }) {
  useHead({
    title: 'My Bini.js App',
    link: [
      { rel: 'manifest', href: '/site.webmanifest' },
      { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
      { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
      { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' },
      { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16x16.png' },
      { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
    ],
    meta: [
      { name: 'theme-color', content: '#0a0a0a' },
    ],
  })

  return <>{children}</>
}`}),(0,f.jsx)(s,{filename:`src/app/blog/[slug]/page.${e}`,tsCode:`export function generateStaticParams() {
  return [{ slug: 'engineering' }, { slug: 'design' }]
}

export function generateHead({ params }: { params: { slug: string } }) {
  return {
    title: 'Post: ' + params.slug,
    link: [
      // Override the favicon for this section
      { rel: 'icon', type: 'image/svg+xml', href: \`/icons/\${params.slug}.svg\` },
    ],
  }
}

export default function BlogPost({ params }: { params: { slug: string } }) {
  return <h1>Post: {params.slug}</h1>
}`,jsCode:`export function generateStaticParams() {
  return [{ slug: 'engineering' }, { slug: 'design' }]
}

export function generateHead({ params }) {
  return {
    title: 'Post: ' + params.slug,
    link: [
      // Override the favicon for this section
      { rel: 'icon', type: 'image/svg+xml', href: \`/icons/\${params.slug}.svg\` },
    ],
  }
}

export default function BlogPost({ params }) {
  return <h1>Post: {params.slug}</h1>
}`})]}),(0,f.jsxs)(`div`,{className:`mt-8 grid gap-3 sm:grid-cols-2`,children:[(0,f.jsxs)(t,{to:`/docs/og-twitter`,className:`group block rounded-lg border border-neutral-200 bg-white p-5 transition-colors hover:border-neutral-300 dark:border-neutral-800 dark:bg-black dark:hover:border-neutral-700`,children:[(0,f.jsx)(`h4`,{className:`mb-1 font-medium text-neutral-900 dark:text-neutral-100`,children:`Open Graph & Twitter`}),(0,f.jsx)(`p`,{className:`text-sm text-neutral-500 dark:text-neutral-400`,children:`Control social preview cards.`})]}),(0,f.jsxs)(t,{to:`/docs/metadata`,className:`group block rounded-lg border border-neutral-200 bg-white p-5 transition-colors hover:border-neutral-300 dark:border-neutral-800 dark:bg-black dark:hover:border-neutral-700`,children:[(0,f.jsx)(`h4`,{className:`mb-1 font-medium text-neutral-900 dark:text-neutral-100`,children:`Metadata`}),(0,f.jsx)(`p`,{className:`text-sm text-neutral-500 dark:text-neutral-400`,children:`Set the page's head with export const head, generateHead, or useHead.`})]}),(0,f.jsxs)(t,{to:`/docs/layouts-and-pages`,className:`group block rounded-lg border border-neutral-200 bg-white p-5 transition-colors hover:border-neutral-300 dark:border-neutral-800 dark:bg-black dark:hover:border-neutral-700`,children:[(0,f.jsx)(`h4`,{className:`mb-1 font-medium text-neutral-900 dark:text-neutral-100`,children:`Layouts and Pages`}),(0,f.jsx)(`p`,{className:`text-sm text-neutral-500 dark:text-neutral-400`,children:`Create your first pages and wrap them in shared layouts.`})]}),(0,f.jsxs)(t,{to:`/docs/dynamic-routes`,className:`group block rounded-lg border border-neutral-200 bg-white p-5 transition-colors hover:border-neutral-300 dark:border-neutral-800 dark:bg-black dark:hover:border-neutral-700`,children:[(0,f.jsx)(`h4`,{className:`mb-1 font-medium text-neutral-900 dark:text-neutral-100`,children:`Dynamic Routes`}),(0,f.jsx)(`p`,{className:`text-sm text-neutral-500 dark:text-neutral-400`,children:`Match URL segments with dynamic parameters and catch-alls.`})]}),(0,f.jsxs)(t,{to:`/docs/deploying`,className:`group block rounded-lg border border-neutral-200 bg-white p-5 transition-colors hover:border-neutral-300 dark:border-neutral-800 dark:bg-black dark:hover:border-neutral-700`,children:[(0,f.jsx)(`h4`,{className:`mb-1 font-medium text-neutral-900 dark:text-neutral-100`,children:`Deployment`}),(0,f.jsx)(`p`,{className:`text-sm text-neutral-500 dark:text-neutral-400`,children:`Deploy to Node, Vercel, Netlify, Cloudflare, or Deno, or build native apps in CI.`})]}),(0,f.jsxs)(t,{to:`/docs/installation`,className:`group block rounded-lg border border-neutral-200 bg-white p-5 transition-colors hover:border-neutral-300 dark:border-neutral-800 dark:bg-black dark:hover:border-neutral-700`,children:[(0,f.jsx)(`h4`,{className:`mb-1 font-medium text-neutral-900 dark:text-neutral-100`,children:`Installation`}),(0,f.jsx)(`p`,{className:`text-sm text-neutral-500 dark:text-neutral-400`,children:`Review CLI flags and system requirements.`})]})]})]})}function h(){return(0,f.jsx)(n,{title:`Icons & Favicons`,description:`Favicons, Apple touch icons, and web manifest icons - via useHead in the layout, or generateHead for dynamic per-URL icons.`,url:`https://bini.js.org/docs/icons`,editUrl:`https://github.com/Binidu01/bini-official/edit/main/src/app/docs/icons.tsx`,toc:p,prev:{to:`/docs/og-twitter`,title:`Open Graph & Twitter`},next:{to:`/docs/api-routes`,title:`API Routes Overview`},children:(0,f.jsx)(m,{})})}export{h as default};