"use client";

import Link from "next/link";
import { Vortex } from "@/components/ui/vortex";
import { ArrowRight, Award, Users, Building2, CheckCircle } from "lucide-react";

export default function Home() {
  return (
    <>
      {/* Hero Section with Vortex */}
      <section className="relative min-h-screen w-full overflow-hidden">
        <Vortex
          backgroundColor="#3d3d3d"
          rangeY={800}
          particleCount={500}
          baseHue={0}
          className="flex items-center flex-col justify-center px-4 md:px-10 py-4 w-full h-full"
          containerClassName="h-screen"
        >
          <div className="max-w-4xl mx-auto text-center pt-20">
            <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold text-ash-light mb-6 animate-fade-in">
              Defence Colony Design Associates
            </h1>
            <p className="font-heading text-xl md:text-2xl text-ash-medium mb-4 animate-slide-up">
              Your Vision, Our Expertise
            </p>
            <p className="font-body text-base md:text-lg text-ash-light/90 max-w-3xl mx-auto mb-12 leading-relaxed">
              With 10 years of architectural excellence in Model Town, we transform visions into iconic structures.
              Specializing in Commercial Spaces, Interior Architecture, Urban Planning, we create spaces that inspire,
              function flawlessly, and stand the test of time.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="px-8 py-4 bg-ash-light text-graphite font-heading font-semibold rounded-none hover:bg-ash-medium hover:text-white transition-all duration-300 flex items-center gap-2 group"
              >
                Start Your Project
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/portfolio"
                className="px-8 py-4 border-2 border-ash-light text-ash-light font-heading font-semibold rounded-none hover:bg-ash-light hover:text-graphite transition-all duration-300"
              >
                View Portfolio
              </Link>
            </div>
          </div>
        </Vortex>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-24 bg-ash-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-graphite mb-4">
              Why Defence Colony Design Associates?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-8 border-l-4 border-graphite hover:shadow-xl transition-shadow duration-300">
              <Building2 className="w-12 h-12 text-graphite mb-4" />
              <h3 className="font-heading text-xl font-bold text-graphite mb-3">
                10+ Years Experience
              </h3>
              <p className="font-body text-ash-dark leading-relaxed">
                Proven track record with 70+ successful projects across Model Town and beyond.
              </p>
            </div>

            <div className="bg-white p-8 border-l-4 border-graphite hover:shadow-xl transition-shadow duration-300">
              <Award className="w-12 h-12 text-graphite mb-4" />
              <h3 className="font-heading text-xl font-bold text-graphite mb-3">
                Award-Winning Design
              </h3>
              <p className="font-body text-ash-dark leading-relaxed">
                Recognized with 4 industry awards for design excellence and innovation.
              </p>
            </div>

            <div className="bg-white p-8 border-l-4 border-graphite hover:shadow-xl transition-shadow duration-300">
              <Users className="w-12 h-12 text-graphite mb-4" />
              <h3 className="font-heading text-xl font-bold text-graphite mb-3">
                Expert Team
              </h3>
              <p className="font-body text-ash-dark leading-relaxed">
                15 dedicated professionals including 3 licensed architects working on your project.
              </p>
            </div>

            <div className="bg-white p-8 border-l-4 border-graphite hover:shadow-xl transition-shadow duration-300">
              <CheckCircle className="w-12 h-12 text-graphite mb-4" />
              <h3 className="font-heading text-xl font-bold text-graphite mb-3">
                Client-Centric Approach
              </h3>
              <p className="font-body text-ash-dark leading-relaxed">
                Creating spaces that blend functionality with aesthetic appeal
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-graphite mb-4">
              What We Do
            </h2>
            <p className="font-body text-lg text-ash-dark max-w-2xl mx-auto">
              Comprehensive architectural services tailored to your needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="group relative overflow-hidden bg-graphite-50 p-8 hover:bg-graphite transition-colors duration-300">
              <h3 className="font-heading text-2xl font-bold text-graphite mb-4 group-hover:text-ash-light transition-colors">
                Commercial Spaces
              </h3>
              <p className="font-body text-ash-dark leading-relaxed group-hover:text-ash-medium transition-colors">
                Create dynamic commercial environments that inspire productivity and reflect corporate values.
              </p>
            </div>

            <div className="group relative overflow-hidden bg-graphite-50 p-8 hover:bg-graphite transition-colors duration-300">
              <h3 className="font-heading text-2xl font-bold text-graphite mb-4 group-hover:text-ash-light transition-colors">
                Interior Architecture
              </h3>
              <p className="font-body text-ash-dark leading-relaxed group-hover:text-ash-medium transition-colors">
                Professional interior architecture services delivered with expertise and attention to detail.
              </p>
            </div>

            <div className="group relative overflow-hidden bg-graphite-50 p-8 hover:bg-graphite transition-colors duration-300">
              <h3 className="font-heading text-2xl font-bold text-graphite mb-4 group-hover:text-ash-light transition-colors">
                Urban Planning
              </h3>
              <p className="font-body text-ash-dark leading-relaxed group-hover:text-ash-medium transition-colors">
                Shape communities through strategic urban design that promotes livability, connectivity, and sustainable growth.
              </p>
            </div>
          </div>

          <div className="text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-8 py-4 bg-graphite text-ash-light font-heading font-semibold rounded-none hover:bg-graphite-700 transition-all duration-300 group"
            >
              Explore All Services
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-24 bg-graphite text-ash-light">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-8">
              What Our Clients Say
            </h2>
          </div>

          <blockquote className="relative">
            <div className="text-6xl text-ash-medium mb-4">"</div>
            <p className="font-body text-xl md:text-2xl text-ash-light leading-relaxed mb-8 italic">
              Working with Defence Colony Design Associates was an exceptional experience. Their attention to detail
              and understanding of our vision resulted in a space that exceeded our expectations.
            </p>
            <footer className="font-body text-ash-medium">
              <div className="font-semibold text-ash-light">Satisfied Client</div>
              <div className="text-sm">Residential Project, Model Town</div>
            </footer>
          </blockquote>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-ash-light">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-graphite mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="font-body text-lg text-ash-dark mb-10 max-w-2xl mx-auto">
            Let's discuss your vision and bring it to life with exceptional architecture.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-10 py-5 bg-graphite text-ash-light font-heading font-semibold text-lg rounded-none hover:bg-graphite-700 transition-all duration-300 group"
          >
            Schedule a Consultation
            <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </>
  );
}
