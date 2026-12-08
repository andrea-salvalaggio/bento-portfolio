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
if (!data.value?.[0]) throw createError({ statusCode: 500, statusMessage: 'Missing content/site.yml', fatal: true })
// Computed, not copied: Nuxt Studio refreshes `data` on every edit to show it live.
const site = computed(() => data.value![0]!)
const projects = computed(() => data.value?.[1] ?? [])

const baseName = (stem: string) => stem.split('/').pop()!
const { translations, defaultLang, lang, t } = useLocale()
watch(data, () => {
    translations.value = Object.fromEntries((data.value?.[2] ?? []).map(file => [baseName(file.stem), file]))
    defaultLang.value = site.value.lang ?? 'en'
}, { immediate: true })
if (!translations.value[defaultLang.value]) throw createError({ statusCode: 500, statusMessage: `Missing content/lang/${defaultLang.value}.json`, fatal: true })

const cards: Record<typeof site.value.blocks[number]['type'], Component> = {
    intro: IntroCard, project: ProjectCard, social: SocialCard, profile: ProfileCard, about: AboutCard, portfolio: PortfolioCard,
    status: StatusCard, stack: StackCard, theme: ThemeCard, language: LanguageCard, contact: ContactCard,
}

for (const block of site.value.blocks) {
    if (block.type === 'project' && !projects.value.some(p => baseName(p.stem) === block.project)) {
        console.warn(`[blocks] Project "${block.project}" not found in content/projects (slot "${block.slot}")`)
    }
}

const blocks = computed(() => {
    const profile = { ...site.value.profile, ...t.value.profile }
    return site.value.blocks.flatMap((block) => {
        const file = projects.value.find(p => baseName(p.stem) === block.project)
        if (block.type === 'project' && !file) return []
        const props = {
            intro: { profile },
            project: { project: file && { ...file, ...t.value.projects?.[block.project!] } },
            social: { socials: site.value.socials },
            profile: { profile },
            about: { text: t.value.about },
            portfolio: { ...t.value.portfolio, url: site.value.portfolio.url },
            status: { availability: profile.availability, location: profile.location, locationUrl: profile.locationUrl, mapImageLight: profile.mapImageLight, mapImageDark: profile.mapImageDark },
            stack: { stack: site.value.stackIcons },
            theme: {},
            language: {},
            contact: { profile },
        }[block.type]
        return [{ slot: block.slot, card: cards[block.type], props }]
    })
})

useHead({ htmlAttrs: { lang } })
useTheme(site.value.theme.default, site.value.blocks.some(block => block.type === 'theme'))

useSeoMeta({
    title: () => t.value.seo.title,
    description: () => t.value.seo.description,
    ogTitle: () => t.value.seo.title,
    ogDescription: () => t.value.seo.ogDescription ?? t.value.seo.description,
    ogType: 'website',
})
</script>
