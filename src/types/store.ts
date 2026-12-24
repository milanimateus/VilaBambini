export type HighlightIconName = 'sparkles' | 'gift' | 'heart-hand' | 'car'

export interface BrandInfo {
  name: string
  subtitle: string
  fullName: string
  slogan: string
  tagline: string
  logoSrc: string
  logoAlt: string
  copyrightName: string
}

export interface StoreContact {
  whatsappNumber: string
  whatsappDefaultMessage: string
  instagramHandle: string
  instagramUrl: string
  googleMapsUrl: string
  wazeUrl: string
  googleMapsEmbedUrl: string
  googleReviewUrl: string
}

export interface NavItem {
  label: string
  href: string
}

export interface ImageAsset {
  src: string
  alt: string
  caption?: string
}

export interface HeroContent {
  badge: string
  title: string
  subtitle: string
  primaryCtaLabel: string
  secondaryCtaLabel: string
  secondaryCtaHref: string
  image: ImageAsset
}

export interface HighlightItem {
  id: string
  icon: HighlightIconName
  title: string
  description: string
}

export interface GalleryPhoto extends ImageAsset {
  id: string
  caption: string
  featured?: boolean
}

export interface StoreGalleryContent {
  id: string
  eyebrow: string
  title: string
  paragraphs: string[]
  photos: GalleryPhoto[]
}

export interface ToyCategory {
  id: string
  title: string
  description: string
  image: ImageAsset
}

export interface CategoriesContent {
  id: string
  eyebrow: string
  title: string
  subtitle: string
  items: ToyCategory[]
  whatsappPrompt: string
  whatsappLinkLabel: string
  whatsappMessage: string
}

export interface FamilyContent {
  id: string
  eyebrow: string
  title: string
  paragraphs: string[]
  signature: string
  image: ImageAsset
}

export interface CustomerReview {
  id: string
  author: string
  context: string
  rating: 1 | 2 | 3 | 4 | 5
  comment: string
  photo: ImageAsset
}

export interface ReviewsContent {
  id: string
  eyebrow: string
  title: string
  subtitle: string
  items: CustomerReview[]
  googleInviteText: string
  googleInviteLinkLabel: string
}

export interface OpeningHour {
  days: string
  time: string
}

export interface LocationContent {
  id: string
  eyebrow: string
  title: string
  subtitle: string
  placeName: string
  addressLine1: string
  addressLine2: string
  hoursTitle: string
  hours: OpeningHour[]
  holidayNotice: string
  whatsappButtonLabel: string
  googleMapsButtonLabel: string
  wazeButtonLabel: string
  mapTitle: string
}

export interface FooterContent {
  tagline: string
  instagramLabel: string
  backToTopLabel: string
}

export interface StoreData {
  brand: BrandInfo
  contact: StoreContact
  navigation: NavItem[]
  hero: HeroContent
  highlights: HighlightItem[]
  gallery: StoreGalleryContent
  categories: CategoriesContent
  family: FamilyContent
  reviews: ReviewsContent
  location: LocationContent
  footer: FooterContent
}
