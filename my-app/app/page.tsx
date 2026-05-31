import Navbar from '@/components/Navbar/Navbar'
import Hero from '@/components/hero/Hero'
import Trust from '@/components/trust/Trust'
import Products from '@/components/products/Product'
import About from '@/components/about/About'
import Partner from '@/components/partner/Partner'
import Testimonials from '@/components/testimonial/Testimonial'
import CTA from '@/components/cta/CTA'
import Footer from '@/components/footer/Footer'

export default function HomePage() {
  return (
    <main className="bg-background text-foreground overflow-hidden">
      <Navbar />
      <Hero />
      <Trust />
      <Products />
      <About />
      <Partner />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  )
}