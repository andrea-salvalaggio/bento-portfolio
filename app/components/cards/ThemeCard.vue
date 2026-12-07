<template>
    <BentoCard class="grid place-items-center">
        <button type="button" class="theme-switch" role="switch" :aria-checked="theme === 'dark'" :aria-label="labels.themeAriaLabel" @click="switchTheme">
            <span class="theme-switch__thumb"><Moon v-if="theme === 'dark'" :size="16" aria-hidden="true" /><Sun v-else :size="16" aria-hidden="true" /></span>
        </button>
    </BentoCard>
</template>

<script setup lang="ts">
import { Moon, Sun } from 'lucide-vue-next'
const { theme, toggle } = useTheme()
const labels = useLabels()

const FEATHER = 120 // Must match the fade width of the mask in _components.scss.

async function switchTheme(event: MouseEvent) {
    const root = document.documentElement
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return toggle()
    const track = (event.currentTarget as HTMLElement).getBoundingClientRect()
    const thumb = (event.currentTarget as HTMLElement).querySelector('.theme-switch__thumb')!.getBoundingClientRect()
    // The circle grows from where the thumb lands: the opposite end of the track.
    const x = track.left + track.right - (thumb.left + thumb.width / 2)
    const y = thumb.top + thumb.height / 2
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + FEATHER
    root.style.setProperty('--reveal-x', `${x}px`)
    root.style.setProperty('--reveal-y', `${y}px`)
    root.classList.add('theme-changing')
    const transition = document.startViewTransition(() => {
        toggle()
        // useHead writes the attribute later; the new snapshot must already have it.
        root.dataset.theme = theme.value
    })
    try {
        await transition.ready
        // Starts as the thumb (420ms slide) is about to land, then bursts out of it and slows down.
        await root.animate({ '--reveal-r': ['0px', `${radius}px`] }, { duration: 1000, delay: 180, easing: 'cubic-bezier(0.3, 0.7, 0.4, 1)', fill: 'both', pseudoElement: '::view-transition-new(root)' }).finished
    }
    catch {
        // The browser skipped the transition: the theme is already switched.
    }
    finally {
        await transition.finished.catch(() => {})
        root.classList.remove('theme-changing')
    }
}
</script>
