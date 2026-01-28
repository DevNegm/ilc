import { createClient } from "next-sanity"

export const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "lvxtk30j",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  apiVersion: "2026-01-28",
  useCdn: process.env.NODE_ENV === "production",
})

// GROQ Queries
export const queries = {
  siteSettings: `*[_type == "siteSettings"][0]{
    siteName,
    logo,
    "logoUrl": logo.asset->url,
    heroTitle,
    heroSubtitle,
    heroCTA,
    heroImage,
    "heroImageUrl": heroImage.asset->url
  }`,
  
  aboutSection: `*[_type == "aboutSection"][0]{
    title,
    description,
    vision,
    visionDescription,
    visionImage,
    "visionImageUrl": visionImage.asset->url,
    mission,
    missionDescription,
    missionImage,
    "missionImageUrl": missionImage.asset->url,
    values,
    valuesDescription,
    valuesImage,
    "valuesImageUrl": valuesImage.asset->url
  }`,
  
  services: `*[_type == "service"] | order(order asc){
    _id,
    title,
    description,
    icon
  }`,
  
  stats: `*[_type == "stat"] | order(order asc){
    _id,
    "number": value,
    label,
    suffix
  }`,
  
  programs: `*[_type == "program"] | order(order asc){
    _id,
    title,
    description,
    image,
    "imageUrl": image.asset->url,
    category,
    featured
  }`,
  
  testimonials: `*[_type == "testimonial"]{
    _id,
    name,
    role,
    content,
    avatar,
    "avatarUrl": avatar.asset->url
  }`,
  
  consultants: `*[_type == "consultant"] | order(order asc){
    _id,
    name,
    title,
    image,
    "imageUrl": image.asset->url
  }`,
  
  contactInfo: `*[_type == "contactInfo"][0]{
    email,
    phone,
    address,
    socialLinks
  }`,
  
  navigation: `*[_type == "navigation"][0]{
    items[]{
      label,
      href
    }
  }`
}

// Fetch functions
export async function getSiteSettings() {
  return client.fetch(queries.siteSettings)
}

export async function getAboutSection() {
  return client.fetch(queries.aboutSection)
}

export async function getServices() {
  return client.fetch(queries.services)
}

export async function getStats() {
  return client.fetch(queries.stats)
}

export async function getPrograms() {
  return client.fetch(queries.programs)
}

export async function getTestimonials() {
  return client.fetch(queries.testimonials)
}

export async function getConsultants() {
  return client.fetch(queries.consultants)
}

export async function getContactInfo() {
  return client.fetch(queries.contactInfo)
}

export async function getNavigation() {
  return client.fetch(queries.navigation)
}

export async function getAllPageData() {
  const [
    siteSettings,
    aboutSection,
    services,
    stats,
    programs,
    testimonials,
    consultants,
    contactInfo,
    navigation
  ] = await Promise.all([
    getSiteSettings(),
    getAboutSection(),
    getServices(),
    getStats(),
    getPrograms(),
    getTestimonials(),
    getConsultants(),
    getContactInfo(),
    getNavigation()
  ])
  
  return {
    siteSettings,
    aboutSection,
    services,
    stats,
    programs,
    testimonials,
    consultants,
    contactInfo,
    navigation
  }
}
