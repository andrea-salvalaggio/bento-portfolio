<template>
    <BentoCard interactive>
        <a :href="url" target="_blank" rel="noopener noreferrer" class="project-link card-pad absolute inset-0 flex flex-col justify-between gap-4">
            <div>
                <CardLabel :text="label" />
                <h2 class="text-[clamp(1.2rem,9cqi,1.9rem)] font-normal leading-snug">{{ title }}</h2>
            </div>
            <span class="card-arrow self-end" aria-hidden="true"><ArrowUpRight :size="18" /></span>
        </a>
    </BentoCard>
</template>

<script setup lang="ts">
import { ArrowUpRight } from 'lucide-vue-next'
defineProps<{ label: string; title: string; url: string }>()
</script>
