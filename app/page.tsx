import { Navigation } from "@/components/biodata/navigation"
import { HeroSection } from "@/components/biodata/hero-section"
import { AboutSection } from "@/components/biodata/about-section"
import { PersonalDetails } from "@/components/biodata/personal-details"
import { EducationCareer } from "@/components/biodata/education-career"
import { FamilyDetails } from "@/components/biodata/family-details"
import { PhotoGallery } from "@/components/biodata/photo-gallery"
import { ContactSection } from "@/components/biodata/contact-section"
import { DownloadButton } from "@/components/biodata/download-button"
import { Footer } from "@/components/biodata/footer"

export default function BiodataPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <PersonalDetails />
      <EducationCareer />
      <FamilyDetails />
      <PhotoGallery />
      <ContactSection />
      <Footer />
      <DownloadButton />
    </main>
  )
}
