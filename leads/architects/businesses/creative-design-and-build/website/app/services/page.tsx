import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CanvasReveal from '@/components/CanvasReveal';
import DottedSurface from '@/components/DottedSurface';
import AnimatedSection from '@/components/AnimatedSection';

export const metadata: Metadata = {
  title: 'Architectural Services | Creative Design & Build - Defence Colony',
  description: 'Creative Design & Build offers Hospitality Design, Urban Planning, Landscape Architecture services in Defence Colony. 17 years experience, 30+ projects. Free consultation available.',
  keywords: 'hospitality design, urban planning, landscape architecture, architecture services defence colony, creative design & build services',
};

export default function Services() {
  return (
    <main>
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
        <DottedSurface className="absolute inset-0" variant="light" overlay />
        <div className="absolute inset-0 bg-gradient-to-br from-sage-100 via-cream-100 to-sage-50 opacity-80" />

        <div className="container-custom relative z-10 pt-32 pb-16 text-center">
          <CanvasReveal revealFrom="top" delay={0.2}>
            <h1 className="font-heading text-sage-800 mb-6">Our Services</h1>
          </CanvasReveal>
          <AnimatedSection delay={0.4}>
            <p className="text-xl md:text-2xl text-sage-700 max-w-3xl mx-auto font-body">
              From concept to completion, we deliver excellence at every stage
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Services Overview */}
      <section className="section-padding">
        <div className="container-custom">
          <AnimatedSection className="max-w-4xl mx-auto text-center mb-16">
            <p className="text-lg text-sage-700 leading-relaxed font-body">
              At Creative Design & Build, we offer a complete range of architectural services tailored to meet diverse project requirements. With 17 years of experience and 30+ successful projects, our team delivers solutions that balance creativity, functionality, and sustainability.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Hospitality Design */}
      <section id="hospitality" className="section-padding bg-cream-100">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection direction="left">
              <div className="relative h-96 lg:h-[500px] rounded-sm overflow-hidden shadow-2xl">
                <Image
                  src="/images/service-hospitality.jpg"
                  alt="Hospitality Design"
                  fill
                  className="object-cover"
                />
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right">
              <div className="space-y-6">
                <div className="inline-block p-3 bg-sage-700 text-cream-50 mb-4">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>

                <h2 className="font-heading text-sage-800">Hospitality Design</h2>

                <p className="text-lg text-sage-700 font-body leading-relaxed">
                  Create memorable hospitality experiences through architecture that delights guests and drives business.
                </p>

                <div className="space-y-4">
                  <h3 className="text-xl font-heading text-sage-800">What We Deliver</h3>
                  <ul className="space-y-3">
                    {[
                      'Comprehensive design documentation',
                      '3D visualizations and renderings',
                      'Technical drawings and specifications',
                      'Project coordination and supervision',
                      'Post-completion support'
                    ].map((item, index) => (
                      <li key={index} className="flex items-start gap-3 text-sage-700 font-body">
                        <svg className="w-6 h-6 text-sage-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4">
                  <Link href="/contact" className="btn-primary">
                    Discuss Your Project
                  </Link>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Urban Planning */}
      <section id="urban-planning" className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection direction="left" className="order-2 lg:order-1">
              <div className="space-y-6">
                <div className="inline-block p-3 bg-sage-700 text-cream-50 mb-4">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                  </svg>
                </div>

                <h2 className="font-heading text-sage-800">Urban Planning</h2>

                <p className="text-lg text-sage-700 font-body leading-relaxed">
                  Shape communities through strategic urban design that promotes livability, connectivity, and sustainable growth.
                </p>

                <div className="space-y-4">
                  <h3 className="text-xl font-heading text-sage-800">Our Process</h3>
                  <ol className="space-y-4">
                    {[
                      { step: '1', title: 'Consultation', desc: 'Understand your requirements, budget, and timeline' },
                      { step: '2', title: 'Concept Development', desc: 'Create initial designs and options' },
                      { step: '3', title: 'Design Development', desc: 'Refine selected concept with details' },
                      { step: '4', title: 'Documentation', desc: 'Prepare construction drawings and specs' },
                      { step: '5', title: 'Execution Support', desc: 'Coordinate with contractors and supervise' }
                    ].map((item) => (
                      <li key={item.step} className="flex gap-4 text-sage-700">
                        <span className="flex-shrink-0 w-8 h-8 rounded-full bg-sage-700 text-cream-50 flex items-center justify-center font-heading">
                          {item.step}
                        </span>
                        <div className="flex-1 pt-1">
                          <p className="font-semibold font-body">{item.title}</p>
                          <p className="text-sm font-body text-sage-600">{item.desc}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="pt-4">
                  <Link href="/contact" className="btn-primary">
                    Discuss Your Project
                  </Link>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right" className="order-1 lg:order-2">
              <div className="relative h-96 lg:h-[500px] rounded-sm overflow-hidden shadow-2xl">
                <Image
                  src="/images/service-urban.jpg"
                  alt="Urban Planning"
                  fill
                  className="object-cover"
                />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Landscape Architecture */}
      <section id="landscape" className="section-padding bg-cream-100">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection direction="left">
              <div className="relative h-96 lg:h-[500px] rounded-sm overflow-hidden shadow-2xl">
                <Image
                  src="/images/service-landscape.jpg"
                  alt="Landscape Architecture"
                  fill
                  className="object-cover"
                />
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right">
              <div className="space-y-6">
                <div className="inline-block p-3 bg-sage-700 text-cream-50 mb-4">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>

                <h2 className="font-heading text-sage-800">Landscape Architecture</h2>

                <p className="text-lg text-sage-700 font-body leading-relaxed">
                  Design outdoor spaces that harmonize with architecture and enhance the natural environment.
                </p>

                <div className="space-y-4">
                  <h3 className="text-xl font-heading text-sage-800">Ideal For</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      'Residential Gardens',
                      'Commercial Landscapes',
                      'Public Parks',
                      'Urban Green Spaces',
                      'Heritage Sites',
                      'Campus Planning'
                    ].map((item, index) => (
                      <div key={index} className="flex items-center gap-3 text-sage-700 font-body">
                        <div className="w-2 h-2 bg-sage-600 rounded-full" />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-6 bg-sage-50 border-l-4 border-sage-700">
                  <p className="text-sage-800 font-body italic">
                    "Our landscape designs create harmonious outdoor environments that complement architecture while respecting and enhancing natural ecosystems."
                  </p>
                </div>

                <div className="pt-4">
                  <Link href="/contact" className="btn-primary">
                    Discuss Your Project
                  </Link>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="section-padding bg-sage-800 text-cream-50">
        <div className="container-custom">
          <AnimatedSection className="text-center mb-16">
            <h2 className="font-heading text-cream-50 mb-4">Our Approach</h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: 'Client-Centric Design',
                description: 'Every project begins with listening. We invest time understanding your needs, preferences, and constraints to deliver solutions that truly work for you.'
              },
              {
                title: 'Technical Excellence',
                description: 'Our team combines creative vision with technical rigor, ensuring designs that are both inspiring and buildable within budget and timeline.'
              },
              {
                title: 'Collaborative Process',
                description: 'We believe in transparent communication and collaborative decision-making throughout the project lifecycle.'
              },
              {
                title: 'Quality Assurance',
                description: 'Rigorous quality checks at every stage ensure the final outcome matches our exacting standards and your expectations.'
              }
            ].map((item, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <div className="text-center">
                  <h3 className="text-xl font-heading text-cream-100 mb-4">{item.title}</h3>
                  <p className="text-sage-200 font-body leading-relaxed">{item.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Project Statistics */}
      <section className="section-padding">
        <DottedSurface className="relative" variant="light" overlay>
          <div className="container-custom">
            <AnimatedSection className="text-center mb-16">
              <h2 className="font-heading text-sage-800 mb-4">Project Statistics</h2>
            </AnimatedSection>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { number: '30+', label: 'Total Projects' },
                { number: '12', label: 'Residential' },
                { number: '9', label: 'Commercial' },
                { number: '6', label: 'Institutional' }
              ].map((stat, index) => (
                <AnimatedSection key={index} delay={index * 0.1}>
                  <div className="text-center p-6 bg-cream-100 border-2 border-sage-200">
                    <div className="text-5xl font-heading text-sage-700 mb-2">{stat.number}</div>
                    <div className="text-sage-600 font-body uppercase text-sm tracking-wider">{stat.label}</div>
                  </div>
                </AnimatedSection>
              ))}
            </div>

            <AnimatedSection className="text-center mt-12">
              <p className="text-2xl font-heading text-sage-700">
                277,468 sq.ft of exceptional architecture delivered
              </p>
            </AnimatedSection>
          </div>
        </DottedSurface>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-sage-700 text-cream-50">
        <div className="container-custom text-center">
          <AnimatedSection>
            <h2 className="font-heading text-cream-50 mb-4">Ready to Begin?</h2>
            <p className="text-xl text-sage-100 mb-8 max-w-2xl mx-auto font-body">
              Tell us about your project and let's explore how we can help bring your vision to life.
            </p>
            <Link href="/contact" className="inline-block px-12 py-4 bg-cream-50 text-sage-800 font-medium rounded-none hover:bg-cream-100 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 font-body uppercase tracking-wider text-sm">
              Get a Free Consultation
            </Link>
          </AnimatedSection>
        </div>
      </section>

      <Footer />
    </main>
  );
}
