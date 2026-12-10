import{n as e,r as t}from"./index-sN4Vata8.js";import{c as n,g as r,h as i,m as a,n as o,o as s,r as c,u as l,v as u}from"./DocBlocks-CXBpT4su.js";var d=e(),f=[{id:`overview`,label:`Overview`},{id:`open-graph-overview`,label:`Open Graph Overview`},{id:`open-graph-fields`,label:`Open Graph Fields`},{id:`twitter-cards-overview`,label:`Twitter Cards Overview`},{id:`twitter-card-fields`,label:`Twitter Card Fields`},{id:`how-it-works`,label:`How It Works`},{id:`complete-example`,label:`Complete Example`}];function p(){let e=u()===`js`?`jsx`:`tsx`;return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsxs)(i,{id:`overview`,title:`Overview`,children:[(0,d.jsx)(a,{children:`Open Graph and Twitter Card tags control how pages look when shared on Facebook, LinkedIn, Slack, and X. Set them on the root layout for site-wide defaults, then override them on pages that need different previews. The tags are serialized into the static HTML at build time.`}),(0,d.jsx)(c,{children:(0,d.jsxs)(`ul`,{className:`list-disc space-y-2 pl-5`,children:[(0,d.jsxs)(`li`,{children:[(0,d.jsx)(`strong`,{children:`Open Graph:`}),` title, description, url, type, images, site name, locale`]}),(0,d.jsxs)(`li`,{children:[(0,d.jsx)(`strong`,{children:`Twitter Cards:`}),` card type, title, description, creator, images`]}),(0,d.jsxs)(`li`,{children:[(0,d.jsx)(`strong`,{children:`Default image:`}),` place `,(0,d.jsx)(o,{children:`public/og-image.png`}),` (1200×630 recommended) and reference it from your head tags`]}),(0,d.jsxs)(`li`,{children:[(0,d.jsx)(`strong`,{children:`Both environments:`}),` tags written by `,(0,d.jsx)(o,{children:`head`}),` or `,(0,d.jsx)(o,{children:`generateHead`}),` `,`render in dev and are injected into pre-rendered HTML by `,(0,d.jsx)(o,{children:`bini-ssg`}),` at build time`]})]})})]}),(0,d.jsxs)(i,{id:`open-graph-overview`,title:`Open Graph Overview`,children:[(0,d.jsxs)(a,{children:[`Open Graph tags control previews on Facebook, LinkedIn, and Slack. Export a `,(0,d.jsx)(o,{children:`head`}),` `,`object from the page or layout. The `,(0,d.jsx)(o,{children:`meta`}),` array holds all `,(0,d.jsx)(o,{children:`property="og:*"`}),` `,`tags.`]}),(0,d.jsx)(s,{filename:`src/app/about/page.${e}`,tsCode:`export const head = {
  title: 'About Us',
  meta: [
    { name: 'description', content: 'Learn more about our company and team' },

    { property: 'og:title', content: 'About Us - My Bini.js App' },
    { property: 'og:description', content: 'Learn more about our company and team' },
    { property: 'og:url', content: 'https://myapp.com/about' },
    { property: 'og:type', content: 'website' },
    { property: 'og:site_name', content: 'My Bini.js App' },
    { property: 'og:locale', content: 'en_US' },
    { property: 'og:image', content: '/og-image.png' },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
    { property: 'og:image:alt', content: 'About Us' },
  ],
}

export default function AboutPage() {
  return <h1>About Us</h1>
}`,jsCode:`export const head = {
  title: 'About Us',
  meta: [
    { name: 'description', content: 'Learn more about our company and team' },

    { property: 'og:title', content: 'About Us - My Bini.js App' },
    { property: 'og:description', content: 'Learn more about our company and team' },
    { property: 'og:url', content: 'https://myapp.com/about' },
    { property: 'og:type', content: 'website' },
    { property: 'og:site_name', content: 'My Bini.js App' },
    { property: 'og:locale', content: 'en_US' },
    { property: 'og:image', content: '/og-image.png' },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
    { property: 'og:image:alt', content: 'About Us' },
  ],
}

export default function AboutPage() {
  return <h1>About Us</h1>
}`}),(0,d.jsxs)(c,{children:[`Put a default image at `,(0,d.jsx)(o,{children:`public/og-image.png`}),` and reference it from your head tags. Replace it with your own 1200×630 asset. For page-specific images, use an absolute URL (e.g. `,(0,d.jsx)(o,{children:`https://myapp.com/images/blog/og.png`}),`).`]})]}),(0,d.jsxs)(i,{id:`open-graph-fields`,title:`Open Graph Fields`,children:[(0,d.jsx)(r,{headers:[`Tag`,`Example`,`Purpose`],rows:[[`og:title`,`{ property: 'og:title', content: '...' }`,`Card title`],[`og:description`,`{ property: 'og:description', content: '...' }`,`Card description`],[`og:url`,`{ property: 'og:url', content: 'https://...' }`,`Canonical URL`],[`og:type`,`{ property: 'og:type', content: 'website' }`,`Content type`],[`og:image`,`{ property: 'og:image', content: '/og-image.png' }`,`Preview image URL`],[`og:image:width`,`{ property: 'og:image:width', content: '1200' }`,`1200 recommended`],[`og:image:height`,`{ property: 'og:image:height', content: '630' }`,`630 recommended`],[`og:image:alt`,`{ property: 'og:image:alt', content: '...' }`,`Alt text`],[`og:site_name`,`{ property: 'og:site_name', content: 'My App' }`,`Site name`],[`og:locale`,`{ property: 'og:locale', content: 'en_US' }`,`Locale`]]}),(0,d.jsx)(l,{className:`mt-6 mb-4`,children:`Image attributes`}),(0,d.jsx)(r,{headers:[`Attribute`,`Recommended`,`Notes`],rows:[[`og:image`,`-`,`Image URL`],[`og:image:width`,`1200`,`Pixel width`],[`og:image:height`,`630`,`Pixel height`],[`og:image:alt`,`-`,`Alt text`]]})]}),(0,d.jsxs)(i,{id:`twitter-cards-overview`,title:`Twitter Cards Overview`,children:[(0,d.jsxs)(a,{children:[`Twitter (X) cards control how links appear in the feed. The most common types are`,` `,(0,d.jsx)(o,{children:`summary`}),` and `,(0,d.jsx)(o,{children:`summary_large_image`}),`. Add them to the `,(0,d.jsx)(o,{children:`meta`}),` array of`,` `,(0,d.jsx)(o,{children:`head`}),` on the page or root layout. For dynamic routes, use `,(0,d.jsx)(o,{children:`generateHead`}),` so the tags vary per URL.`]}),(0,d.jsx)(s,{filename:`src/app/blog/[slug]/page.${e}`,tsCode:`export function generateHead({ params }: { params: { slug: string } }) {
  const title = 'Post: ' + params.slug

  return {
    title,
    meta: [
      { name: 'description', content: 'A comprehensive guide to Bini.js' },

      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: title + ' - My Bini.js App' },
      { name: 'twitter:description', content: 'A comprehensive guide to Bini.js' },
      { name: 'twitter:creator', content: '@bini_js' },
      { name: 'twitter:image', content: '/og-image.png' },
    ],
  }
}

export default function BlogPost({ params }: { params: { slug: string } }) {
  return <h1>Post: {params.slug}</h1>
}`,jsCode:`export function generateHead({ params }) {
  const title = 'Post: ' + params.slug

  return {
    title,
    meta: [
      { name: 'description', content: 'A comprehensive guide to Bini.js' },

      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: title + ' - My Bini.js App' },
      { name: 'twitter:description', content: 'A comprehensive guide to Bini.js' },
      { name: 'twitter:creator', content: '@bini_js' },
      { name: 'twitter:image', content: '/og-image.png' },
    ],
  }
}

export default function BlogPost({ params }) {
  return <h1>Post: {params.slug}</h1>
}`})]}),(0,d.jsxs)(i,{id:`twitter-card-fields`,title:`Twitter Card Fields`,children:[(0,d.jsx)(r,{headers:[`Tag`,`Example`,`Purpose`],rows:[[`twitter:card`,`{ name: 'twitter:card', content: 'summary_large_image' }`,`Card type`],[`twitter:title`,`{ name: 'twitter:title', content: '...' }`,`Card title`],[`twitter:description`,`{ name: 'twitter:description', content: '...' }`,`Card description`],[`twitter:creator`,`{ name: 'twitter:creator', content: '@handle' }`,`Author handle`],[`twitter:image`,`{ name: 'twitter:image', content: '/og-image.png' }`,`Preview image`]]}),(0,d.jsxs)(c,{children:[(0,d.jsx)(`p`,{className:`mb-2 font-semibold text-neutral-900 dark:text-neutral-100`,children:`Card types`}),(0,d.jsxs)(`ul`,{className:`list-disc space-y-2 pl-5`,children:[(0,d.jsxs)(`li`,{children:[(0,d.jsx)(o,{children:`summary`}),` - small image`]}),(0,d.jsxs)(`li`,{children:[(0,d.jsx)(o,{children:`summary_large_image`}),` - large image (recommended)`]}),(0,d.jsxs)(`li`,{children:[(0,d.jsx)(o,{children:`app`}),` - mobile app card`]}),(0,d.jsxs)(`li`,{children:[(0,d.jsx)(o,{children:`player`}),` - video / audio`]})]})]})]}),(0,d.jsxs)(i,{id:`how-it-works`,title:`How It Works`,children:[(0,d.jsx)(a,{children:`Bini.js writes your page's head from the route file. The three documented ways to set it are:`}),(0,d.jsx)(r,{headers:[`Export / Hook`,`Best for`,`Where to use`],rows:[[`export const head`,`Static site-wide or per-page head tags`,`Any page or layout`],[`generateHead({ params })`,`Dynamic head tags per URL`,`Dynamic pages`],[`useHead({ ... })`,`Shared layouts, title templates`,`Any component, including layouts`]]}),(0,d.jsx)(c,{children:(0,d.jsxs)(`ul`,{className:`list-disc space-y-2 pl-5`,children:[(0,d.jsxs)(`li`,{children:[(0,d.jsx)(`strong`,{children:`Nearest wins:`}),` if a page exports `,(0,d.jsx)(o,{children:`head`}),` or`,` `,(0,d.jsx)(o,{children:`generateHead`}),`, it overrides the layout's head for that route. Head exports are not merged.`]}),(0,d.jsxs)(`li`,{children:[(0,d.jsx)(`strong`,{children:`Dynamic routes:`}),` use `,(0,d.jsx)(o,{children:`generateHead`}),` to compute head tags from`,` `,(0,d.jsx)(o,{children:`params`}),`. This is the documented way to vary OG/Twitter per URL.`]}),(0,d.jsxs)(`li`,{children:[(0,d.jsx)(`strong`,{children:`Dev and build:`}),` head tags render in dev and are injected into pre-rendered HTML by `,(0,d.jsx)(o,{children:`bini-ssg`}),` at build time.`]})]})})]}),(0,d.jsxs)(i,{id:`complete-example`,title:`Complete Example`,children:[(0,d.jsxs)(a,{children:[`Combined Open Graph and Twitter metadata for a blog post, computed from the route param with `,(0,d.jsx)(o,{children:`generateHead`}),`.`]}),(0,d.jsx)(s,{filename:`src/app/blog/[slug]/page.${e}`,tsCode:`export function generateStaticParams() {
  return [{ slug: 'getting-started' }, { slug: 'second-post' }]
}

export function generateHead({ params }: { params: { slug: string } }) {
  const title = 'Getting Started with Bini.js'
  const description =
    'Learn how to build native cross-platform apps with Bini.js'
  const url = 'https://myapp.com/blog/' + params.slug
  const image = 'https://myapp.com/images/blog/og.png'

  return {
    title,
    meta: [
      { name: 'description', content: description },

      // Open Graph
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:url', content: url },
      { property: 'og:type', content: 'article' },
      { property: 'og:site_name', content: 'My Bini.js App' },
      { property: 'og:locale', content: 'en_US' },
      { property: 'og:image', content: image },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:image:alt', content: title },

      // Twitter
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
      { name: 'twitter:creator', content: '@bini_js' },
      { name: 'twitter:image', content: image },
    ],
  }
}

export default function BlogPost({ params }: { params: { slug: string } }) {
  return <h1>{params.slug}</h1>
}`,jsCode:`export function generateStaticParams() {
  return [{ slug: 'getting-started' }, { slug: 'second-post' }]
}

export function generateHead({ params }) {
  const title = 'Getting Started with Bini.js'
  const description =
    'Learn how to build native cross-platform apps with Bini.js'
  const url = 'https://myapp.com/blog/' + params.slug
  const image = 'https://myapp.com/images/blog/og.png'

  return {
    title,
    meta: [
      { name: 'description', content: description },

      // Open Graph
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:url', content: url },
      { property: 'og:type', content: 'article' },
      { property: 'og:site_name', content: 'My Bini.js App' },
      { property: 'og:locale', content: 'en_US' },
      { property: 'og:image', content: image },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:image:alt', content: title },

      // Twitter
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
      { name: 'twitter:creator', content: '@bini_js' },
      { name: 'twitter:image', content: image },
    ],
  }
}

export default function BlogPost({ params }) {
  return <h1>{params.slug}</h1>
}`}),(0,d.jsxs)(c,{children:[`Use images at least 1200×630 for consistent previews across platforms. With`,` `,(0,d.jsx)(o,{children:`generateHead`}),`, the head tags are computed per URL from `,(0,d.jsx)(o,{children:`params`}),`, so each blog post gets its own `,(0,d.jsx)(o,{children:`og:url`}),`, `,(0,d.jsx)(o,{children:`og:title`}),`, and `,(0,d.jsx)(o,{children:`og:image`}),`.`]})]}),(0,d.jsxs)(`div`,{className:`mt-8 grid gap-3 sm:grid-cols-2`,children:[(0,d.jsxs)(t,{to:`/docs/metadata`,className:`group block rounded-lg border border-neutral-200 bg-white p-5 transition-colors hover:border-neutral-300 dark:border-neutral-800 dark:bg-black dark:hover:border-neutral-700`,children:[(0,d.jsx)(`h4`,{className:`mb-1 font-medium text-neutral-900 dark:text-neutral-100`,children:`Metadata`}),(0,d.jsx)(`p`,{className:`text-sm text-neutral-500 dark:text-neutral-400`,children:`Set the page's head with export const head, generateHead, or useHead.`})]}),(0,d.jsxs)(t,{to:`/docs/icons`,className:`group block rounded-lg border border-neutral-200 bg-white p-5 transition-colors hover:border-neutral-300 dark:border-neutral-800 dark:bg-black dark:hover:border-neutral-700`,children:[(0,d.jsx)(`h4`,{className:`mb-1 font-medium text-neutral-900 dark:text-neutral-100`,children:`Icons & Favicons`}),(0,d.jsx)(`p`,{className:`text-sm text-neutral-500 dark:text-neutral-400`,children:`Set icons and web manifests.`})]}),(0,d.jsxs)(t,{to:`/docs/layouts-and-pages`,className:`group block rounded-lg border border-neutral-200 bg-white p-5 transition-colors hover:border-neutral-300 dark:border-neutral-800 dark:bg-black dark:hover:border-neutral-700`,children:[(0,d.jsx)(`h4`,{className:`mb-1 font-medium text-neutral-900 dark:text-neutral-100`,children:`Layouts and Pages`}),(0,d.jsx)(`p`,{className:`text-sm text-neutral-500 dark:text-neutral-400`,children:`Create your first pages and wrap them in shared layouts.`})]}),(0,d.jsxs)(t,{to:`/docs/dynamic-routes`,className:`group block rounded-lg border border-neutral-200 bg-white p-5 transition-colors hover:border-neutral-300 dark:border-neutral-800 dark:bg-black dark:hover:border-neutral-700`,children:[(0,d.jsx)(`h4`,{className:`mb-1 font-medium text-neutral-900 dark:text-neutral-100`,children:`Dynamic Routes`}),(0,d.jsx)(`p`,{className:`text-sm text-neutral-500 dark:text-neutral-400`,children:`Match URL segments with dynamic parameters and catch-alls.`})]}),(0,d.jsxs)(t,{to:`/docs/deploying`,className:`group block rounded-lg border border-neutral-200 bg-white p-5 transition-colors hover:border-neutral-300 dark:border-neutral-800 dark:bg-black dark:hover:border-neutral-700`,children:[(0,d.jsx)(`h4`,{className:`mb-1 font-medium text-neutral-900 dark:text-neutral-100`,children:`Deployment`}),(0,d.jsx)(`p`,{className:`text-sm text-neutral-500 dark:text-neutral-400`,children:`Deploy to Node, Vercel, Netlify, Cloudflare, or Deno, or build native apps in CI.`})]}),(0,d.jsxs)(t,{to:`/docs/installation`,className:`group block rounded-lg border border-neutral-200 bg-white p-5 transition-colors hover:border-neutral-300 dark:border-neutral-800 dark:bg-black dark:hover:border-neutral-700`,children:[(0,d.jsx)(`h4`,{className:`mb-1 font-medium text-neutral-900 dark:text-neutral-100`,children:`Installation`}),(0,d.jsx)(`p`,{className:`text-sm text-neutral-500 dark:text-neutral-400`,children:`Review CLI flags and system requirements.`})]})]})]})}function m(){return(0,d.jsx)(n,{title:`Open Graph & Twitter Cards`,description:`Open Graph and Twitter Card tags via export const head or generateHead - serialized into static HTML at build time.`,url:`https://bini.js.org/docs/og-twitter`,editUrl:`https://github.com/Binidu01/bini-official/edit/main/src/app/docs/og-twitter.tsx`,toc:f,prev:{to:`/docs/metadata`,title:`Metadata`},next:{to:`/docs/icons`,title:`Icons & Favicons`},children:(0,d.jsx)(p,{})})}export{m as default};