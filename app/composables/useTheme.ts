type Theme = 'dark' | 'light'

// The first call sets the initial theme: the visitor's saved choice when `remember` is true, otherwise `initial`.
export function useTheme(initial: Theme = 'dark', remember = true) {
    const cookie = useCookie<Theme | undefined>('theme', { maxAge: 60 * 60 * 24 * 365, sameSite: 'lax' })
    const theme = useState<Theme>('theme', () => remember && (cookie.value === 'light' || cookie.value === 'dark') ? cookie.value : initial)

    useHead({
        htmlAttrs: { 'data-theme': theme },
        meta: [{ name: 'theme-color', content: () => theme.value === 'light' ? '#e6e5e1' : '#202020' }],
    })

    function toggle() {
        theme.value = theme.value === 'dark' ? 'light' : 'dark'
        cookie.value = theme.value
    }

    return { theme, toggle }
}
