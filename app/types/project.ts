import type { I18nCollectionItem, ProjectsCollectionItem } from '@nuxt/content'

export type PortfolioProject = ProjectsCollectionItem & NonNullable<I18nCollectionItem['projects']>[string]
