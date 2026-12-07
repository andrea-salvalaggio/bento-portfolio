import { defineCollection, defineContentConfig, z } from '@nuxt/content'

const slots = ['intro', 'project-a', 'project-b', 'project-c', 'social', 'profile', 'about', 'portfolio', 'status', 'stack', 'theme', 'language', 'contact'] as const
const cardTypes = ['intro', 'project', 'social', 'profile', 'about', 'portfolio', 'status', 'stack', 'theme', 'language', 'contact'] as const

export default defineContentConfig({
    collections: {
        site: defineCollection({
            type: 'data',
            source: 'site.yml',
            schema: z.object({
                // Default language: the name of a file in content/lang.
                lang: z.string().default('en'),
                theme: z.object({
                    // The toggle is shown only when a block of type "theme" is in the layout.
                    default: z.enum(['dark', 'light']).default('dark'),
                }),
                profile: z.object({
                    name: z.string(),
                    email: z.string(),
                    locationUrl: z.string().optional(),
                    // Background of the availability card, one image per theme.
                    mapImageLight: z.string().optional().editor({ input: 'media' }),
                    mapImageDark: z.string().optional().editor({ input: 'media' }),
                    avatarImage: z.string().optional().editor({ input: 'media' }),
                    profileImage: z.string().optional().editor({ input: 'media' }),
                }),
                portfolio: z.object({
                    url: z.string(),
                }),
                socials: z.array(z.object({
                    label: z.string(),
                    url: z.string(),
                    icon: z.enum(['github', 'linkedin', 'instagram', 'mail']),
                })),
                // simple-icons slugs, see https://simpleicons.org
                stack: z.array(z.string()),
                // Filled at build time from `stack` (see nuxt.config.ts).
                stackIcons: z.array(z.object({ name: z.string(), path: z.string(), hex: z.string() })).default([]).editor({ hidden: true }),
                blocks: z.array(z.object({
                    slot: z.enum(slots),
                    type: z.enum(cardTypes),
                    // File name in content/projects, without extension. Only for type "project".
                    project: z.string().optional(),
                })),
            }),
        }),
        projects: defineCollection({
            type: 'data',
            source: 'projects/*.yml',
            schema: z.object({
                title: z.string(),
                image: z.string().optional().editor({ input: 'media' }),
                projectUrl: z.string().optional(),
            }),
        }),
        // One file per language, named with its code (en.json, it.json...). Holds every text that changes with the language.
        i18n: defineCollection({
            type: 'data',
            source: 'lang/*.json',
            schema: z.object({
                // Shown in the language switcher.
                name: z.string(),
                seo: z.object({
                    title: z.string(),
                    description: z.string().editor({ input: 'textarea' }),
                    ogDescription: z.string().optional(),
                }),
                profile: z.object({
                    role: z.string(),
                    introduction: z.string().editor({ input: 'textarea' }),
                    location: z.string().optional(),
                    availability: z.string().optional(),
                }),
                about: z.string().editor({ input: 'textarea' }),
                portfolio: z.object({
                    label: z.string(),
                    title: z.string(),
                }),
                // Keyed by the file name in content/projects.
                projects: z.record(z.string(), z.object({
                    description: z.string().optional(),
                    imageAlt: z.string().optional(),
                })).default({}),
                    // Fixed texts of the cards. {name}, {title} and {location} are replaced with the real values.
                    labels: z.object({
                        greeting: z.string(),
                        portraitAlt: z.string(),
                        aboutTitle: z.string(),
                        contactTitle: z.string(),
                        copyEmail: z.string(),
                        emailCopied: z.string(),
                        copyFailed: z.string(),
                        stackTitle: z.string(),
                        stackAriaLabel: z.string(),
                        availabilityTitle: z.string(),
                        availabilityFallback: z.string(),
                        mapLinkLabel: z.string(),
                        projectLinkLabel: z.string(),
                        socialAriaLabel: z.string(),
                        themeAriaLabel: z.string(),
                        languageAriaLabel: z.string(),
                        opensInNewTab: z.string(),
                    }),
                }),
        }),
    },
})
