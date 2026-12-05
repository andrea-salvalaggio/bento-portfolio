<template>
    <BentoCard class="card-pad flex items-center justify-center">
        <div class="flex items-baseline gap-[0.4em] text-[clamp(1.5rem,9cqi,2.5rem)] font-normal leading-none" role="group" :aria-label="t.labels.languageAriaLabel">
            <template v-for="(item, code, i) in translations" :key="code">
                <span v-if="i" class="size-[0.18em] self-center rounded-full bg-[var(--color-text-subtle)]" aria-hidden="true" />
                <button type="button" class="lang-option" :lang="code" :aria-label="item.name" :aria-pressed="code === lang" @click="setLang(code)">{{ code }}</button>
            </template>
        </div>
    </BentoCard>
</template>

<script setup lang="ts">
const { translations, lang, t, setLang } = useLocale()
</script>
