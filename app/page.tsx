import HeroSection from '@/components/sections/HeroSection'
import StatsBar from '@/components/sections/StatsBar'
import AboutSection from '@/components/sections/AboutSection'
import ServicesSection from '@/components/sections/ServicesSection'
import FeaturedProjects from '@/components/sections/FeaturedProjects'

export default function Home() {
  return (
    <div style={{ background: '#0a0a0a' }}>
      <HeroSection />
      <StatsBar />
      <AboutSection />
      <ServicesSection />
      <FeaturedProjects />
    </div>
  )
}
