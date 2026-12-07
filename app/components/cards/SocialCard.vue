<template>
    <nav class="social-grid" :aria-label="labels.socialAriaLabel">
        <IconLink v-for="item in socials" :key="item.label" :item="item" />
    </nav>
</template>

<script setup lang="ts">
import type { SocialLink } from '~/types/profile'
defineProps<{ socials: SocialLink[] }>()
const labels = useLabels()
</script>
