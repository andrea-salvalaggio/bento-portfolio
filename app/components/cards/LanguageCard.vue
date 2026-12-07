<template>
    <BentoCard class="card-pad flex items-center justify-center">
        <div class="flex items-baseline gap-[0.4em] text-[clamp(1.5rem,9cqi,2.5rem)] font-normal leading-none" role="group" :aria-label="t.labels.languageAriaLabel">
            <template v-for="(item, code, i) in translations" :key="code">
                <span v-if="i" class="size-[0.18em] self-center rounded-full bg-[var(--color-text-subtle)]" aria-hidden="true" />
                <button type="button" class="lang-option" :lang="code" :aria-label="item.name" :aria-pressed="code === lang" @click="select(code)">{{ code }}</button>
            </template>
        </div>
    </BentoCard>
</template>

<script setup lang="ts">
const { translations, lang, t, setLang } = useLocale()

// Texts that change with the language, anywhere in the grid.
const TEXT_SELECTOR = '.bento-grid :is(h1, h2, p), .sweep-button > span'
let restore: Array<() => void> = []

function unsplit() {
    restore.forEach(undo => undo())
    restore = []
}

// Wraps every word of el in a clipping box and returns the inner spans to animate.
function splitWords(el: HTMLElement) {
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT)
    const nodes: Text[] = []
    while (walker.nextNode()) nodes.push(walker.currentNode as Text)
    const words: HTMLElement[] = []
    for (const node of nodes) {
        if (!node.data.trim()) continue
        // Plain nodes, no wrapper: Chrome hides a space at the start of a display: contents wrapper.
        const parts: Node[] = []
        for (const part of node.data.split(/(\s+)/)) {
            if (!part) continue
            if (/^\s+$/.test(part)) {
                parts.push(document.createTextNode(part))
                continue
            }
            const clip = document.createElement('span')
            const word = document.createElement('span')
            clip.className = 'word-clip'
            word.className = 'word'
            word.textContent = part
            clip.append(word)
            parts.push(clip)
            words.push(word)
        }
        node.replaceWith(...parts)
        restore.push(() => {
            if (!parts[0]?.isConnected) return
            parts[0].parentNode!.insertBefore(node, parts[0])
            parts.forEach(part => part.parentNode?.removeChild(part))
        })
    }
    return words
}

async function select(code: string) {
    if (code === lang.value) return
    unsplit()
    setLang(code)
    await nextTick()
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const animations = [...document.querySelectorAll<HTMLElement>(TEXT_SELECTOR)].flatMap((el, i) =>
        splitWords(el).map((word, w) => word.animate(
            [{ transform: 'translateY(110%)', filter: 'blur(6px)', opacity: 0 }, { transform: 'none', filter: 'blur(0)', opacity: 1 }],
            { duration: 750, delay: Math.min(i * 40, 320) + Math.min(w * 25, 400), easing: 'cubic-bezier(0.33, 1, 0.68, 1)', fill: 'backwards' },
        )))
    const current = restore
    await Promise.allSettled(animations.map(animation => animation.finished))
    if (current === restore) unsplit()
}
</script>
