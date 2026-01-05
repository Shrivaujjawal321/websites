import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CanvasReveal from '@/components/CanvasReveal';
import DottedSurface from '@/components/DottedSurface';
import AnimatedSection from '@/components/AnimatedSection';
import ProjectCard from '@/components/ProjectCard';

export const metadata: Metadata = {
  title: 'Portfolio | Creative Design & Build - Architecture Projects Defence Colony',
  description: "Explore Creative Design & Build's portfolio of 30+ projects including residential, commercial, and institutional architecture in Defence Colony and Delhi NCR.",
  keywords: 'creative design & build projects, architecture portfolio delhi, Defence Colony building designs',
};

const projects = [
  {
    title: 'Modern Residence',
    category: 'Residential',
    location: 'Defence Colony, Delhi',
    image: '/images/project-1.jpg',
  },
  {
    title: 'Urban Office Complex',
    category: 'Commercial',
    location: 'Connaught Place, Delhi',
    image: '/images/project-2.jpg',
  },
  {
    title: 'Heritage Restoration',
    category: 'Institutional',
    location: 'Old Delhi',
    image: '/images/project-3.jpg',
  },
  {
    title: 'Landscape Garden',
    category: 'Landscape',
    location: 'Lodhi Gardens, Delhi',
    image: '/images/project-4.jpg',
  },
  {
    title: 'Contemporary Villa',
    category: 'Residential',
    location: 'Greater Kailash, Delhi',
    image: '/images/project-5.jpg',
  },
  {
    title: 'Boutique Hotel',
    category: 'Hospitality',
    location: 'Hauz Khas, Delhi',
    image: '/images/project-6.jpg',
  },
  {
    title: 'Educational Campus',
    category: 'Institutional',
    location: 'South Delhi',
    image: '/images/project-7.jpg',
  },
  {
    title: 'Retail Showroom',
    category: 'Commercial',
    location: 'Khan Market, Delhi',
    image: '/images/project-8.jpg',
  },
];

export default function Portfolio() {
  return (
    <main>
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
        <DottedSurface className="absolute inset-0" variant="light" overlay />
        <div className="absolute inset-0 bg-gradient-to-br from-sage-100 via-cream-100 to-sage-50 opacity-80" />

        <div className="container-custom relative z-10 pt-32 pb-16 text-center">
          <CanvasReveal revealFrom="top" delay={0.2}>
            <h1 className="font-heading text-sage-800 mb-6">Our Portfolio</h1>
          </CanvasReveal>
          <AnimatedSection delay={0.4}>
            <p className="text-xl md:text-2xl text-sage-700 max-w-3xl mx-auto font-body">
              Transforming visions into iconic structures across Delhi NCR
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Portfolio Stats */}
      <section className="section-padding bg-sage-800 text-cream-50">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: '30+', label: 'Projects Completed' },
              { number: '17', label: 'Years Experience' },
              { number: '277K', label: 'Sq.ft Delivered' },
              { number: '2', label: 'Industry Awards' }
            ].map((stat, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <div className="text-center">
                  <div className="text-5xl font-heading text-sage-300 mb-2">{stat.number}</div>
                  <div className="text-sage-200 font-body uppercase text-sm tracking-wider">{stat.label}</div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* All Projects Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <AnimatedSection className="text-center mb-16">
            <h2 className="font-heading text-sage-800 mb-4">Featured Projects</h2>
            <p className="text-lg text-sage-700 max-w-2xl mx-auto font-body">
              Explore our diverse portfolio showcasing excellence across residential, commercial, institutional, and landscape architecture
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <AnimatedSection key={index} delay={index * 0.05}>
                <ProjectCard
                  title={project.title}
                  category={project.category}
                  location={project.location}
                  image={project.image}
                  href="#"
                />
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Project Categories */}
      <section className="section-padding bg-cream-100">
        <DottedSurface className="relative" variant="light" overlay>
          <div className="container-custom">
            <AnimatedSection className="text-center mb-16">
              <h2 className="font-heading text-sage-800 mb-4">Project Categories</h2>
            </AnimatedSection>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  category: 'Residential',
                  count: '12 Projects',
                  description: 'Private homes, villas, and apartment complexes designed for modern living',
                  icon: (
                    <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    </svg>
                  )
                },
                {
                  category: 'Commercial',
                  count: '9 Projects',
                  description: 'Office buildings, retail spaces, and mixed-use developments',
                  icon: (
                    <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  )
                },
                {
                  category: 'Institutional',
                  count: '6 Projects',
                  description: 'Educational facilities, cultural centers, and public buildings',
                  icon: (
                    <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  )
                },
                {
                  category: 'Hospitality',
                  count: '3+ Projects',
                  description: 'Hotels, resorts, and restaurants creating memorable experiences',
                  icon: (
                    <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                    </svg>
                  )
                },
                {
                  category: 'Urban Planning',
                  count: 'Multiple Projects',
                  description: 'Master planning and community development initiatives',
                  icon: (
                    <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                    </svg>
                  )
                },
                {
                  category: 'Landscape',
                  count: 'Multiple Projects',
                  description: 'Gardens, parks, and outdoor spaces that enhance environments',
                  icon: (
                    <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  )
                }
              ].map((item, index) => (
                <AnimatedSection key={index} delay={index * 0.1}>
                  <div className="p-8 bg-cream-50 border-2 border-sage-200 hover:border-sage-600 transition-all duration-300 group">
                    <div className="text-sage-700 mb-4 group-hover:text-sage-900 transition-colors">
                      {item.icon}
                    </div>
                    <h3 className="text-2xl font-heading text-sage-800 mb-2">{item.category}</h3>
                    <p className="text-sage-600 font-body text-sm mb-4 uppercase tracking-wider">{item.count}</p>
                    <p className="text-sage-700 font-body leading-relaxed">{item.description}</p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </DottedSurface>
      </section>

      {/* Design Philosophy */}
      <section className="section-padding bg-sage-800 text-cream-50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <AnimatedSection>
              <h2 className="font-heading text-cream-50 mb-6">Our Design Philosophy</h2>
              <p className="text-xl text-sage-100 mb-8 font-heading italic">
                Human-centric design focused on user experience
              </p>
              <p className="text-lg text-sage-200 leading-relaxed font-body">
                Every project in our portfolio reflects our commitment to creating architecture that is contextually responsive, functionally excellent, and aesthetically refined. We believe in sustainable green architecture that enhances lives while respecting the environment.
              </p>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-sage-700 text-cream-50">
        <div className="container-custom text-center">
          <AnimatedSection>
            <h2 className="font-heading text-cream-50 mb-4">Start Your Project</h2>
            <p className="text-xl text-sage-100 mb-8 max-w-2xl mx-auto font-body">
              Ready to create something extraordinary? Let's discuss how we can bring your vision to life.
            </p>
            <Link href="/contact" className="inline-block px-12 py-4 bg-cream-50 text-sage-800 font-medium rounded-none hover:bg-cream-100 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 font-body uppercase tracking-wider text-sm">
              Contact Us Today
            </Link>
          </AnimatedSection>
        </div>
      </section>

      <Footer />
    </main>
  );
}
