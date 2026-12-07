<template>
    <BentoCard class="status-card tilt-card" :interactive="Boolean(locationUrl)" @pointermove="onPointerMove" @pointerleave="onPointerLeave">
        <img v-if="mapImage" class="card-image" :src="mapImage" alt="" width="800" height="600">
        <component
            :is="locationUrl ? 'a' : 'div'"
            class="project-link card-pad absolute inset-0 flex flex-col justify-between gap-4 text-[var(--color-text)]"
            v-bind="locationUrl ? { href: locationUrl, target: '_blank', rel: 'noopener noreferrer', 'aria-label': labels.mapLinkLabel.replace('{location}', location ?? '') } : {}"
        >
            <div class="flex items-center gap-3"><span class="status-dot" aria-hidden="true" /><CardLabel :text="labels.availabilityTitle" class="!mb-0 !text-[var(--color-text-muted)]" /></div>
            <h2 class="text-[clamp(1rem,6cqi,2.6rem)] font-normal leading-snug"><span v-for="line in lines" :key="line" class="block whitespace-nowrap">{{ line }}</span></h2>
            <p v-if="location" class="flex items-center gap-2 text-sm text-[var(--color-text-muted)]"><MapPin :size="15" aria-hidden="true" />{{ location }}</p>
        </component>
    </BentoCard>
</template>

<script setup lang="ts">
import { MapPin } from 'lucide-vue-next'
const { theme } = useTheme()
const labels = useLabels()
const { onPointerMove, onPointerLeave } = useTilt()
const props = defineProps<{ availability?: string; location?: string; locationUrl?: string; mapImageLight?: string; mapImageDark?: string }>()
const mapImage = computed(() => theme.value === 'light' ? props.mapImageLight : props.mapImageDark)
const lines = computed(() => {
    const words = (props.availability || labels.value.availabilityFallback).split(' ')
    const half = words.join(' ').length / 2
    let split = 1
    let length = 0
    words.forEach((word, i) => {
        length += word.length + 1
        if (length - word.length / 2 <= half) split = i + 1
    })
    return [words.slice(0, split).join(' '), words.slice(split).join(' ')]
})
</script>
