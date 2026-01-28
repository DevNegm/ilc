import { getAllPageData } from "@/lib/sanity"
import { fallbackData } from "@/lib/fallback-data"
import { Header } from "@/components/landing/header"
import { Hero } from "@/components/landing/hero"
import { About } from "@/components/landing/about"
import { Services } from "@/components/landing/services"
import { UpcomingPrograms } from "@/components/landing/upcoming-programs"
import { Stats } from "@/components/landing/stats"
import { Programs } from "@/components/landing/programs"
import { Testimonials } from "@/components/landing/testimonials"
import { Consultants } from "@/components/landing/consultants"
import { Contact } from "@/components/landing/contact"
import { Footer } from "@/components/landing/footer"

export default async function Home() {
  let data = fallbackData

  // Try to fetch from Sanity, fallback to default data if not connected
  try {
    const sanityData = await getAllPageData()
    // Merge Sanity data with fallback data (use fallback for null values)
    data = {
      siteSettings: sanityData.siteSettings || fallbackData.siteSettings,
      aboutSection: sanityData.aboutSection || fallbackData.aboutSection,
      services: sanityData.services?.length ? sanityData.services : fallbackData.services,
      stats: sanityData.stats?.length ? sanityData.stats : fallbackData.stats,
      programs: sanityData.programs?.length ? sanityData.programs : fallbackData.programs,
      testimonials: sanityData.testimonials?.length ? sanityData.testimonials : fallbackData.testimonials,
      consultants: sanityData.consultants?.length ? sanityData.consultants : fallbackData.consultants,
      contactInfo: sanityData.contactInfo || fallbackData.contactInfo,
      navigation: sanityData.navigation || fallbackData.navigation
    }
  } catch (error) {
    console.log("[v0] Sanity not connected, using fallback data")
  }

  const navItems = data.navigation?.items || fallbackData.navigation!.items

  return (
    <div dir="rtl" className="min-h-screen">
      <Header
        siteName={data.siteSettings?.siteName || "ILC MENA"}
        logoUrl={data.siteSettings?.logoUrl}
        navItems={navItems}
      />

      <main>
        <Hero
          title={data.siteSettings?.heroTitle || fallbackData.siteSettings!.heroTitle}
          subtitle={data.siteSettings?.heroSubtitle || fallbackData.siteSettings!.heroSubtitle}
          cta={data.siteSettings?.heroCTA || fallbackData.siteSettings!.heroCTA}
          imageUrl={data.siteSettings?.heroImageUrl}
        />

        <About data={data.aboutSection || fallbackData.aboutSection!} />

        <Services services={data.services} />

        <UpcomingPrograms />

        <Stats stats={data.stats} />

        <Programs programs={data.programs} />

        <Testimonials testimonials={data.testimonials} />

        <Consultants consultants={data.consultants} />

        <Contact contactInfo={data.contactInfo || fallbackData.contactInfo!} />
      </main>

      <Footer
        siteName={data.siteSettings?.siteName || "ILC MENA"}
        contactInfo={data.contactInfo || fallbackData.contactInfo!}
        navItems={navItems}
      />
    </div>
  )
}
