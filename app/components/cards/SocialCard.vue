<template>
    <nav class="area-social social-grid" aria-label="Social profiles">
        <IconLink v-for="item in socials" :key="item.label" :item="item" />
    </nav>
</template>

<script setup lang="ts">
import type { SocialLink } from '~/types/profile'
defineProps<{ socials: SocialLink[] }>()
</script>
