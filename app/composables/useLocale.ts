import type { I18nCollectionItem } from '@nuxt/content'

// `translations` and `defaultLang` are kept in sync by pages/index.vue from content/lang and content/site.yml.
export function useLocale() {
    const translations = useState<Record<string, I18nCollectionItem>>('translations', () => ({}))
    const defaultLang = useState('defaultLang', () => 'en')
    const cookie = useCookie<string | undefined>('lang', { maxAge: 60 * 60 * 24 * 365, sameSite: 'lax' })
    const saved = useState('lang', () => cookie.value)
    // The visitor's choice wins only while its translation file still exists.
    const lang = computed(() => saved.value && translations.value[saved.value] ? saved.value : defaultLang.value)
    const t = computed(() => translations.value[lang.value]!)

    function setLang(code: string) {
        saved.value = code
        cookie.value = code
    }

    return { translations, defaultLang, lang, t, setLang }
}
