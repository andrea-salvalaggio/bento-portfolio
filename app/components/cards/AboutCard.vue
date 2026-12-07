<template>
    <BentoCard id="about" class="card-pad flex flex-col justify-center">
        <CardLabel :text="labels.aboutTitle" />
        <p class="text-[clamp(1.35rem,6.4cqi,2.5rem)] font-normal leading-[1.2]">{{ text }}</p>
    </BentoCard>
</template>

<script setup lang="ts">
defineProps<{ text: string }>()
const labels = useLabels()
</script>
