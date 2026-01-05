import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CanvasReveal from '@/components/CanvasReveal';
import DottedSurface from '@/components/DottedSurface';
import AnimatedSection from '@/components/AnimatedSection';
import ProjectCard from '@/components/ProjectCard';
import ServiceCard from '@/components/ServiceCard';

export default function Home() {
  return (
    <main>
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <DottedSurface className="absolute inset-0" variant="light" overlay />

        <div className="absolute inset-0 bg-gradient-to-br from-cream-50 via-cream-100 to-sage-100 opacity-60" />

        <div className="container-custom relative z-10 pt-24 pb-16">
          <div className="max-w-4xl mx-auto text-center">
            <CanvasReveal revealFrom="left" delay={0.2}>
              <h1 className="font-heading text-sage-800 mb-6">
                Creative Design & Build
              </h1>
            </CanvasReveal>

            <CanvasReveal revealFrom="right" delay={0.4}>
              <p className="text-2xl md:text-3xl font-heading text-sage-700 mb-4">
                Architectural Visionaries
              </p>
            </CanvasReveal>

            <AnimatedSection delay={0.6} direction="up">
              <p className="text-lg md:text-xl text-sage-700 mb-8 max-w-3xl mx-auto leading-relaxed font-body">
                With 17 years of architectural excellence in Defence Colony, Creative Design & Build transforms visions into iconic structures. Specializing in Hospitality Design, Urban Planning, Landscape Architecture, we create spaces that inspire, function flawlessly, and stand the test of time.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.8} direction="up">
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link href="/contact" className="btn-primary">
                  Start Your Project
                </Link>
                <Link href="/portfolio" className="btn-secondary">
                  View Portfolio
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-sage-600 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-sage-600 rounded-full animate-pulse" />
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="section-padding bg-cream-100">
        <div className="container-custom">
          <AnimatedSection className="text-center mb-16">
            <h2 className="font-heading text-sage-800 mb-4">What We Do</h2>
            <p className="text-lg text-sage-700 max-w-2xl mx-auto font-body">
              Comprehensive architectural services tailored to your needs
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ServiceCard
              icon={
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              }
              title="Hospitality Design"
              description="Create memorable hospitality experiences through architecture that delights guests and drives business."
              href="/services#hospitality"
            />

            <ServiceCard
              icon={
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                </svg>
              }
              title="Urban Planning"
              description="Shape communities through strategic urban design that promotes livability, connectivity, and sustainable growth."
              href="/services#urban-planning"
            />

            <ServiceCard
              icon={
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              }
              title="Landscape Architecture"
              description="Design outdoor spaces that harmonize with architecture and enhance the natural environment."
              href="/services#landscape"
            />
          </div>

          <div className="text-center mt-12">
            <Link href="/services" className="btn-primary">
              Explore All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="section-padding">
        <DottedSurface className="relative" variant="light" overlay>
          <div className="container-custom">
            <AnimatedSection className="text-center mb-16">
              <h2 className="font-heading text-sage-800 mb-4">Our Latest Work</h2>
              <p className="text-lg text-sage-700 max-w-2xl mx-auto font-body">
                Explore our recent projects showcasing innovation and excellence
              </p>
            </AnimatedSection>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
              <ProjectCard
                title="Modern Residence"
                category="Residential"
                location="Defence Colony, Delhi"
                image="/images/project-1.jpg"
                href="/portfolio"
              />
              <ProjectCard
                title="Urban Office Complex"
                category="Commercial"
                location="Connaught Place, Delhi"
                image="/images/project-2.jpg"
                href="/portfolio"
              />
              <ProjectCard
                title="Heritage Restoration"
                category="Institutional"
                location="Old Delhi"
                image="/images/project-3.jpg"
                href="/portfolio"
              />
              <ProjectCard
                title="Landscape Garden"
                category="Landscape"
                location="Lodhi Gardens, Delhi"
                image="/images/project-4.jpg"
                href="/portfolio"
              />
            </div>

            <div className="text-center mt-12">
              <Link href="/portfolio" className="btn-secondary">
                View All Projects
              </Link>
            </div>
          </div>
        </DottedSurface>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-sage-800 text-cream-50">
        <div className="container-custom">
          <AnimatedSection className="text-center mb-16">
            <h2 className="font-heading text-cream-50 mb-4">Why Creative Design & Build?</h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-5xl font-heading text-sage-300 mb-4">17+</div>
              <h3 className="text-xl font-heading text-cream-100 mb-2">Years Experience</h3>
              <p className="text-sage-200 font-body">Proven track record with 30+ successful projects across Defence Colony and beyond.</p>
            </div>

            <div className="text-center">
              <div className="text-5xl font-heading text-sage-300 mb-4">2</div>
              <h3 className="text-xl font-heading text-cream-100 mb-2">Award-Winning Design</h3>
              <p className="text-sage-200 font-body">Recognized with industry awards for design excellence and innovation.</p>
            </div>

            <div className="text-center">
              <div className="text-5xl font-heading text-sage-300 mb-4">4</div>
              <h3 className="text-xl font-heading text-cream-100 mb-2">Expert Team</h3>
              <p className="text-sage-200 font-body">Dedicated professionals including 2 licensed architects working on your project.</p>
            </div>

            <div className="text-center">
              <div className="text-5xl font-heading text-sage-300 mb-4">30+</div>
              <h3 className="text-xl font-heading text-cream-100 mb-2">Projects Completed</h3>
              <p className="text-sage-200 font-body">Human-centric design focused on user experience across diverse project types.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="section-padding bg-cream-100">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <AnimatedSection>
              <div className="mb-8">
                <svg className="w-16 h-16 text-sage-400 mx-auto" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
              </div>
              <blockquote className="text-2xl font-heading text-sage-800 mb-6 leading-relaxed">
                "Working with Creative Design & Build was an exceptional experience. Their attention to detail and understanding of our vision resulted in a space that exceeded our expectations."
              </blockquote>
              <div className="font-body">
                <p className="font-semibold text-sage-800">Satisfied Client</p>
                <p className="text-sage-600">Residential Project, Defence Colony</p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-sage-700 text-cream-50">
        <div className="container-custom text-center">
          <AnimatedSection>
            <h2 className="font-heading text-cream-50 mb-4">Ready to Start Your Project?</h2>
            <p className="text-xl text-sage-100 mb-8 max-w-2xl mx-auto font-body">
              Let's discuss your vision and bring it to life with exceptional architecture.
            </p>
            <Link href="/contact" className="inline-block px-12 py-4 bg-cream-50 text-sage-800 font-medium rounded-none hover:bg-cream-100 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 font-body uppercase tracking-wider text-sm">
              Schedule a Consultation
            </Link>
          </AnimatedSection>
        </div>
      </section>

      <Footer />
    </main>
  );
}
