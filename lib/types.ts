export interface SiteSettings {
  siteName: string
  logoUrl?: string
  heroTitle: string
  heroSubtitle: string
  heroCTA: string
  heroImageUrl?: string
}

export interface AboutSection {
  title: string
  description: string
  vision: string
  visionDescription: string
  visionImageUrl?: string
  mission: string
  missionDescription: string
  missionImageUrl?: string
  values: string
  valuesDescription: string
  valuesImageUrl?: string
}

export interface Service {
  _id: string
  title: string
  description: string
  icon: string
}

export interface Stat {
  _id: string
  number: number
  label: string
}

export interface Program {
  _id: string
  title: string
  description: string
  imageUrl?: string
  images?: string[]
  category: string
  featured: boolean
  duration?: string
  location?: string
}

export interface Testimonial {
  _id: string
  name: string
  role: string
  content: string
  avatarUrl?: string
}

export interface Consultant {
  _id: string
  name: string
  title: string
  imageUrl?: string
}

export interface ContactInfo {
  email: string
  phone: string
  address: string
  socialLinks?: {
    facebook?: string
    twitter?: string
    linkedin?: string
    instagram?: string
  }
}

export interface NavItem {
  label: string
  href: string
}

export interface Navigation {
  items: NavItem[]
}

export interface PageData {
  siteSettings: SiteSettings | null
  aboutSection: AboutSection | null
  services: Service[]
  stats: Stat[]
  programs: Program[]
  testimonials: Testimonial[]
  consultants: Consultant[]
  contactInfo: ContactInfo | null
  navigation: Navigation | null
}
