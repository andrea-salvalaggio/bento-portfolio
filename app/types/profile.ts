import type { I18nCollectionItem, SiteCollectionItem } from '@nuxt/content'

export type PortfolioProfile = SiteCollectionItem['profile'] & I18nCollectionItem['profile']
export type SocialLink = SiteCollectionItem['socials'][number]
export type StackItem = NonNullable<SiteCollectionItem['stackIcons']>[number]
