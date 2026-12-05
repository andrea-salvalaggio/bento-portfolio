<template>
    <BentoCard class="tilt-card" @pointermove="onPointerMove" @pointerleave="onPointerLeave">
        <img v-if="profile.profileImage" :src="profile.profileImage" class="card-image" :alt="labels.portraitAlt.replace('{name}', profile.name)" width="600" height="600" fetchpriority="high">
    </BentoCard>
</template>

<script setup lang="ts">
import type { PortfolioProfile } from '~/types/profile'
defineProps<{ profile: PortfolioProfile }>()
const { onPointerMove, onPointerLeave } = useTilt()
const labels = useLabels()
</script>
