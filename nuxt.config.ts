import * as simpleIcons from 'simple-icons'

export default defineNuxtConfig({
    srcDir: 'app/',
    modules: ['@nuxtjs/tailwindcss', '@nuxt/content'],
    content: {
        experimental: { sqliteConnector: 'native' },
    },
    hooks: {
        // Turn the simple-icons slugs in content/site.yml into icon data at build time, so the icon set is never shipped to the browser.
        'content:file:afterParse'({ collection, content }) {
            if (collection.name !== 'site') return
            content.stackIcons = (content.stack as string[]).flatMap((slug) => {
                const icon = (simpleIcons as Record<string, { title: string; path: string; hex: string }>)[`si${slug[0]!.toUpperCase()}${slug.slice(1)}`]
                if (!icon) console.warn(`[content] Unknown simple-icons slug "${slug}" in content/site.yml`)
                return icon ? [{ name: icon.title, path: icon.path, hex: icon.hex }] : []
            })
        },
    },
    components: [
        { path: '~/components', pathPrefix: false },
    ],
    css: ['~/assets/scss/main.scss'],
    app: {
        head: {
            link: [
                { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
                { rel: 'icon', href: '/favicon.ico', sizes: '32x32' },
                { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
                { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: 'anonymous' },
                { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&display=swap', media: 'print', onload: "this.media='all'" },
            ],
            meta: [
                { name: 'viewport', content: 'width=device-width, initial-scale=1' },
            ],
        },
    },
    typescript: { strict: true },
    compatibilityDate: '2024-11-01',
})
