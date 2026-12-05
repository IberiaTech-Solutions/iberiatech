import HeroSection from '@/components/HeroSection'
import ReviewSection from '@/components/ReviewSection'
import CheckTeaser from '@/components/CheckTeaser'
import ServicesSection from '@/components/ServicesSection'
import PortfolioSection from '@/components/PortfolioSection'
import AboutSection from '@/components/AboutSection'
import HomeFaq from '@/components/HomeFaq'
import Testimonials from '@/components/Testimonials'
import NextSteps from '@/components/NextSteps'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ReviewSection />
      <CheckTeaser />
      <PortfolioSection featuredOnly showCta layout="grid" slugs={['llm-audit', 'standshot', 'axis']} />
      <ServicesSection />
      <Testimonials />
      <AboutSection />
      <HomeFaq />
      <NextSteps />
    </>
  )
}
