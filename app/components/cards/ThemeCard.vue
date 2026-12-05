<template>
    <BentoCard class="grid place-items-center">
        <button type="button" class="theme-switch" role="switch" :aria-checked="theme === 'dark'" :aria-label="labels.themeAriaLabel" @click="toggle">
            <span class="theme-switch__thumb"><Moon v-if="theme === 'dark'" :size="16" aria-hidden="true" /><Sun v-else :size="16" aria-hidden="true" /></span>
        </button>
    </BentoCard>
</template>

<script setup lang="ts">
import { Moon, Sun } from 'lucide-vue-next'
const { theme, toggle } = useTheme()
const labels = useLabels()
</script>
