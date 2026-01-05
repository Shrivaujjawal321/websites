import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CanvasReveal from '@/components/CanvasReveal';
import DottedSurface from '@/components/DottedSurface';
import AnimatedSection from '@/components/AnimatedSection';

export const metadata: Metadata = {
  title: 'About Us | Creative Design & Build - Defence Colony Architects',
  description: "Learn about Creative Design & Build's 17 years of architectural excellence in Defence Colony. 4 professionals, 30+ projects. IIA member.",
  keywords: 'about creative design & build, Defence Colony architecture firm, architects in delhi',
};

export default function About() {
  return (
    <main>
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
        <DottedSurface className="absolute inset-0" variant="light" overlay />
        <div className="absolute inset-0 bg-gradient-to-br from-sage-100 via-cream-100 to-sage-50 opacity-80" />

        <div className="container-custom relative z-10 pt-32 pb-16 text-center">
          <CanvasReveal revealFrom="top" delay={0.2}>
            <h1 className="font-heading text-sage-800 mb-6">Our Story</h1>
          </CanvasReveal>
          <AnimatedSection delay={0.4}>
            <p className="text-xl md:text-2xl text-sage-700 max-w-3xl mx-auto font-body">
              17 years of architectural excellence in Defence Colony
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection direction="left">
              <div className="relative h-96 lg:h-[500px] rounded-sm overflow-hidden shadow-2xl">
                <Image
                  src="/images/about-story.jpg"
                  alt="Creative Design & Build Office"
                  fill
                  className="object-cover"
                />
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right">
              <div className="space-y-6">
                <h2 className="font-heading text-sage-800">Building Excellence Since 2007</h2>
                <div className="space-y-4 text-sage-700 font-body leading-relaxed">
                  <p>
                    Creative Design & Build was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Defence Colony, we have spent 17 years transforming this vision into reality through thoughtful design and meticulous execution.
                  </p>
                  <p>
                    What began as a passion for creating meaningful spaces has evolved into a comprehensive architectural practice serving clients across Delhi NCR and beyond. Today, with 30+ completed projects spanning 277,468 sq.ft, we continue to push boundaries while honoring the fundamental principles of good design.
                  </p>
                  <p>
                    Our journey has been marked by continuous learning, innovation, and an unwavering commitment to excellence. Each project we undertake is an opportunity to create something unique—a space that tells a story, serves a purpose, and stands the test of time.
                  </p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Design Philosophy */}
      <section className="section-padding bg-cream-100">
        <div className="container-custom">
          <AnimatedSection className="text-center mb-16">
            <h2 className="font-heading text-sage-800 mb-4">Design Philosophy</h2>
            <p className="text-xl text-sage-700 max-w-3xl mx-auto font-heading italic">
              Human-centric design focused on user experience
            </p>
          </AnimatedSection>

          <div className="max-w-4xl mx-auto">
            <AnimatedSection>
              <p className="text-lg text-sage-700 mb-8 font-body leading-relaxed">
                At Creative Design & Build, we believe that great architecture emerges from a deep understanding of context, client needs, and the interplay between form and function. Our Sustainable Green Architecture approach ensures that every project we deliver is:
              </p>
            </AnimatedSection>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  title: 'Contextually Responsive',
                  description: 'Designed to harmonize with its surroundings'
                },
                {
                  title: 'Functionally Excellent',
                  description: 'Optimized for how spaces are actually used'
                },
                {
                  title: 'Aesthetically Refined',
                  description: 'Beautiful in its simplicity and detail'
                },
                {
                  title: 'Sustainably Conscious',
                  description: 'Mindful of environmental impact'
                },
                {
                  title: 'Technologically Current',
                  description: 'Leveraging latest tools and methods'
                },
                {
                  title: 'Client-Centered',
                  description: 'Aligned with your vision and needs'
                }
              ].map((principle, index) => (
                <AnimatedSection key={index} delay={index * 0.1}>
                  <div className="p-6 bg-cream-50 border-l-4 border-sage-600">
                    <h3 className="text-lg font-heading text-sage-800 mb-2">{principle.title}</h3>
                    <p className="text-sage-700 font-body">{principle.description}</p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <CanvasReveal revealFrom="left">
              <div className="p-12 bg-sage-700 text-cream-50 h-full flex flex-col justify-center">
                <h2 className="font-heading text-cream-50 mb-6">Our Mission</h2>
                <p className="text-lg text-cream-100 font-body leading-relaxed">
                  To deliver architectural solutions that exceed expectations, enhance lives, and contribute positively to the built environment through innovative design, technical expertise, and unwavering commitment to quality.
                </p>
              </div>
            </CanvasReveal>

            <CanvasReveal revealFrom="right" delay={0.2}>
              <div className="p-12 bg-sage-800 text-cream-50 h-full flex flex-col justify-center">
                <h2 className="font-heading text-cream-50 mb-6">Our Vision</h2>
                <p className="text-lg text-cream-100 font-body leading-relaxed">
                  To be the most trusted architecture firm in Defence Colony, known for design excellence, client satisfaction, and meaningful contribution to urban development.
                </p>
              </div>
            </CanvasReveal>
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="section-padding bg-cream-100">
        <DottedSurface className="relative" variant="light" overlay>
          <div className="container-custom">
            <AnimatedSection className="text-center mb-16">
              <h2 className="font-heading text-sage-800 mb-4">Our Journey</h2>
            </AnimatedSection>

            <div className="max-w-4xl mx-auto">
              <div className="space-y-8">
                {[
                  { year: '2007', event: 'Firm established in Defence Colony' },
                  { year: '2012', event: 'Completed 25th project milestone' },
                  { year: '2013', event: 'Became IIA Associate Member' },
                  { year: '2017', event: 'Expanded team to 4 professionals' },
                  { year: '2019', event: 'Won JK AYA Designer of the Year & A+D Spectrum Foundation Architecture Award' },
                  { year: '2019', event: 'Joined IIID as Member' },
                  { year: 'Present', event: '30+ projects completed across 277,468 sq.ft' }
                ].map((milestone, index) => (
                  <AnimatedSection key={index} delay={index * 0.1} direction="right">
                    <div className="flex items-start gap-6 group">
                      <div className="flex-shrink-0 w-24 text-right">
                        <span className="text-3xl font-heading text-sage-700 group-hover:text-sage-900 transition-colors">
                          {milestone.year}
                        </span>
                      </div>
                      <div className="flex-shrink-0 mt-3">
                        <div className="w-4 h-4 rounded-full bg-sage-600 group-hover:bg-sage-800 transition-colors" />
                      </div>
                      <div className="flex-1 pt-1">
                        <p className="text-lg text-sage-800 font-body">{milestone.event}</p>
                      </div>
                    </div>
                  </AnimatedSection>
                ))}
              </div>
            </div>
          </div>
        </DottedSurface>
      </section>

      {/* Credentials */}
      <section className="section-padding bg-sage-800 text-cream-50">
        <div className="container-custom">
          <AnimatedSection className="text-center mb-16">
            <h2 className="font-heading text-cream-50 mb-4">Credentials & Affiliations</h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-20 h-20 bg-sage-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-cream-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-heading text-xl text-cream-100 mb-2">Council of Architecture</h3>
              <p className="text-sage-200 font-body">Registration: CA/92914/2015</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-sage-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-cream-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="font-heading text-xl text-cream-100 mb-2">Professional Memberships</h3>
              <p className="text-sage-200 font-body">IIA Associate (2013) | IIID Member (2019)</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-sage-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-cream-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              </div>
              <h3 className="font-heading text-xl text-cream-100 mb-2">Awards & Recognition</h3>
              <p className="text-sage-200 font-body">JK AYA Designer 2019 | A+D Spectrum Award 2019</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-sage-700 text-cream-50">
        <div className="container-custom text-center">
          <AnimatedSection>
            <h2 className="font-heading text-cream-50 mb-4">Let's Create Something Remarkable</h2>
            <p className="text-xl text-sage-100 mb-8 max-w-2xl mx-auto font-body">
              Ready to transform your vision into reality? We'd love to hear about your project.
            </p>
            <Link href="/contact" className="inline-block px-12 py-4 bg-cream-50 text-sage-800 font-medium rounded-none hover:bg-cream-100 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 font-body uppercase tracking-wider text-sm">
              Contact Us
            </Link>
          </AnimatedSection>
        </div>
      </section>

      <Footer />
    </main>
  );
}
