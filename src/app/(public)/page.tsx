import { ApplicationTimeline } from "@/components/home/ApplicationTimeline";
import { FAQSection } from "@/components/home/FAQSection";
import { FeaturedUniversities } from "@/components/home/FeaturedUniversities";
import { GalleryPreview } from "@/components/home/GalleryPreview";
import { HeroSection } from "@/components/home/HeroSection";
import { LatestBlogs } from "@/components/home/LatestBlogs";
import { PopularCourses } from "@/components/home/PopularCourses";
import { ServicesSection } from "@/components/home/ServicesSection";
import { StudyCostOverview } from "@/components/home/StudyCostOverview";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { UniversitySearch } from "@/components/home/UniversitySearch";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { WhyCyprusSection } from "@/components/home/WhyCyprusSection";
import { CtaSection } from "@/components/shared/CtaSection";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Study in Cyprus from Bangladesh",
  siteConfig.description,
  "/",
);

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <UniversitySearch />
      <WhyCyprusSection />
      <FeaturedUniversities />
      <PopularCourses />
      <StudyCostOverview />
      <ServicesSection />
      <WhyChooseUs />
      <ApplicationTimeline />
      <TestimonialsSection />
      <LatestBlogs />
      <GalleryPreview />
      <FAQSection />
      <CtaSection />
    </>
  );
}
