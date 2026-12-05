export function useLabels() {
    const { t } = useLocale()
    return computed(() => t.value.labels)
}
