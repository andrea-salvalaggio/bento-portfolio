<template>
    <PortfolioShell>
        <PortfolioGrid>
            <component :is="block.card" v-for="block in blocks" :key="block.slot" :class="`area-${block.slot}`" v-bind="block.props" />
        </PortfolioGrid>
    </PortfolioShell>
</template>

<script setup lang="ts">
import type { Component } from 'vue'
import { AboutCard, ContactCard, IntroCard, LanguageCard, PortfolioCard, ProfileCard, ProjectCard, SocialCard, StackCard, StatusCard, ThemeCard } from '#components'

const { data } = await useAsyncData('portfolio', () => Promise.all([
    queryCollection('site').first(),
    queryCollection('projects').all(),
    queryCollection('i18n').all(),
]))
const [site, projects = [], i18n = []] = data.value ?? []
if (!site) throw createError({ statusCode: 500, statusMessage: 'Missing content/site.yml', fatal: true })

const baseName = (stem: string) => stem.split('/').pop()!
const { translations, defaultLang, lang, t } = useLocale()
translations.value = Object.fromEntries(i18n.map(file => [baseName(file.stem), file]))
defaultLang.value = site.lang ?? 'en'
if (!translations.value[defaultLang.value]) throw createError({ statusCode: 500, statusMessage: `Missing content/i18n/${defaultLang.value}.json`, fatal: true })

const cards: Record<typeof site.blocks[number]['type'], Component> = {
    intro: IntroCard, project: ProjectCard, social: SocialCard, profile: ProfileCard, about: AboutCard, portfolio: PortfolioCard,
    status: StatusCard, stack: StackCard, theme: ThemeCard, language: LanguageCard, contact: ContactCard,
}

for (const block of site.blocks) {
    if (block.type === 'project' && !projects.some(p => baseName(p.stem) === block.project)) {
        console.warn(`[blocks] Project "${block.project}" not found in content/projects (slot "${block.slot}")`)
    }
}

const blocks = computed(() => {
    const profile = { ...site.profile, ...t.value.profile }
    return site.blocks.flatMap((block) => {
        const file = projects.find(p => baseName(p.stem) === block.project)
        if (block.type === 'project' && !file) return []
        const props = {
            intro: { profile },
            project: { project: file && { ...file, ...t.value.projects?.[block.project!] } },
            social: { socials: site.socials },
            profile: { profile },
            about: { text: t.value.about },
            portfolio: { ...t.value.portfolio, url: site.portfolio.url },
            status: { availability: profile.availability, location: profile.location, locationUrl: profile.locationUrl, mapImageLight: profile.mapImageLight, mapImageDark: profile.mapImageDark },
            stack: { stack: site.stackIcons },
            theme: {},
            language: {},
            contact: { profile },
        }[block.type]
        return [{ slot: block.slot, card: cards[block.type], props }]
    })
})

useHead({ htmlAttrs: { lang } })
useTheme(site.theme.default, site.blocks.some(block => block.type === 'theme'))

useSeoMeta({
    title: () => t.value.seo.title,
    description: () => t.value.seo.description,
    ogTitle: () => t.value.seo.title,
    ogDescription: () => t.value.seo.ogDescription ?? t.value.seo.description,
    ogType: 'website',
})
</script>
