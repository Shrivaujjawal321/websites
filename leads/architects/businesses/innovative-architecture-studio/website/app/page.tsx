"use client";

import Link from "next/link";
import { Vortex } from "@/components/ui/vortex";
import { ArrowRight, Award, Users, Building, CheckCircle } from "lucide-react";

export default function Home() {
  return (
    <main>
      {/* Hero Section with Vortex */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <Vortex
          backgroundColor="#faf8f5"
          rangeY={800}
          particleCount={500}
          baseHue={35}
          className="flex items-center flex-col justify-center px-4 md:px-10 py-4 w-full h-full"
        >
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-taupe leading-tight">
              Innovative Architecture Studio
            </h1>
            <p className="text-xl md:text-2xl font-body text-taupe/80 max-w-2xl mx-auto">
              Designing Your Dreams
            </p>
            <p className="text-base md:text-lg font-body text-taupe/70 max-w-3xl mx-auto leading-relaxed">
              With 15 years of architectural excellence in Janakpuri, we transform visions into iconic structures. Specializing in Educational Spaces and Interior Architecture, we create spaces that inspire, function flawlessly, and stand the test of time.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link
                href="/contact"
                className="px-8 py-4 bg-sand hover:bg-sand-dark transition-all duration-300 rounded-lg text-taupe font-body font-bold shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex items-center gap-2"
              >
                Start Your Project
                <ArrowRight size={20} />
              </Link>
              <Link
                href="/portfolio"
                className="px-8 py-4 border-2 border-taupe text-taupe hover:bg-taupe hover:text-sand-light transition-all duration-300 rounded-lg font-body font-bold flex items-center gap-2"
              >
                View Portfolio
              </Link>
            </div>
          </div>
        </Vortex>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-heading font-bold text-taupe mb-4">
                Why Innovative Architecture Studio?
              </h2>
              <p className="text-lg text-taupe/70 font-body max-w-2xl mx-auto">
                Excellence, innovation, and client satisfaction at every step
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="p-6 rounded-lg bg-sand-light border border-sand hover:shadow-lg transition-all duration-300">
                <div className="w-12 h-12 bg-sand rounded-lg flex items-center justify-center mb-4">
                  <Award className="text-taupe" size={24} />
                </div>
                <h3 className="text-xl font-heading font-bold text-taupe mb-2">
                  15+ Years Experience
                </h3>
                <p className="text-taupe/70 font-body text-sm">
                  Proven track record with 129+ successful projects across Janakpuri and beyond.
                </p>
              </div>

              <div className="p-6 rounded-lg bg-sand-light border border-sand hover:shadow-lg transition-all duration-300">
                <div className="w-12 h-12 bg-sand rounded-lg flex items-center justify-center mb-4">
                  <CheckCircle className="text-taupe" size={24} />
                </div>
                <h3 className="text-xl font-heading font-bold text-taupe mb-2">
                  Award-Winning Design
                </h3>
                <p className="text-taupe/70 font-body text-sm">
                  Recognized with 3 industry awards for design excellence and innovation.
                </p>
              </div>

              <div className="p-6 rounded-lg bg-sand-light border border-sand hover:shadow-lg transition-all duration-300">
                <div className="w-12 h-12 bg-sand rounded-lg flex items-center justify-center mb-4">
                  <Users className="text-taupe" size={24} />
                </div>
                <h3 className="text-xl font-heading font-bold text-taupe mb-2">
                  Expert Team
                </h3>
                <p className="text-taupe/70 font-body text-sm">
                  10 dedicated professionals including 6 licensed architects working on your project.
                </p>
              </div>

              <div className="p-6 rounded-lg bg-sand-light border border-sand hover:shadow-lg transition-all duration-300">
                <div className="w-12 h-12 bg-sand rounded-lg flex items-center justify-center mb-4">
                  <Building className="text-taupe" size={24} />
                </div>
                <h3 className="text-xl font-heading font-bold text-taupe mb-2">
                  Client-Centric Approach
                </h3>
                <p className="text-taupe/70 font-body text-sm">
                  Timeless architecture rooted in contextual sensitivity
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview Section */}
      <section className="py-20 md:py-32 bg-taupe text-sand-light">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">
                What We Do
              </h2>
              <p className="text-lg opacity-90 font-body max-w-2xl mx-auto">
                Comprehensive architectural services tailored to your needs
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div className="p-8 rounded-lg bg-taupe-light border border-sand/20 hover:border-sand transition-all duration-300">
                <h3 className="text-2xl font-heading font-bold text-sand mb-4">
                  Educational Spaces
                </h3>
                <p className="font-body opacity-90 leading-relaxed mb-6">
                  Professional educational spaces services delivered with expertise and attention to detail.
                </p>
                <Link
                  href="/services"
                  className="text-sand font-body font-bold hover:underline inline-flex items-center gap-2"
                >
                  Learn More
                  <ArrowRight size={16} />
                </Link>
              </div>

              <div className="p-8 rounded-lg bg-taupe-light border border-sand/20 hover:border-sand transition-all duration-300">
                <h3 className="text-2xl font-heading font-bold text-sand mb-4">
                  Interior Architecture
                </h3>
                <p className="font-body opacity-90 leading-relaxed mb-6">
                  Professional interior architecture services delivered with expertise and attention to detail.
                </p>
                <Link
                  href="/services"
                  className="text-sand font-body font-bold hover:underline inline-flex items-center gap-2"
                >
                  Learn More
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            <div className="text-center">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 px-8 py-4 bg-sand hover:bg-sand-dark transition-all duration-300 rounded-lg text-taupe font-body font-bold"
              >
                Explore All Services
                <ArrowRight size={20} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-taupe mb-12">
              What Our Clients Say
            </h2>
            <blockquote className="text-xl md:text-2xl font-body text-taupe/80 italic leading-relaxed mb-8">
              "Working with Innovative Architecture Studio was an exceptional experience. Their attention to detail and understanding of our vision resulted in a space that exceeded our expectations."
            </blockquote>
            <div className="font-body text-taupe">
              <p className="font-bold">Satisfied Client</p>
              <p className="text-sm text-taupe/70">Residential Project, Janakpuri</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-sand">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-taupe">
              Ready to Start Your Project?
            </h2>
            <p className="text-lg md:text-xl font-body text-taupe/80">
              Let's discuss your vision and bring it to life with exceptional architecture.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-taupe hover:bg-taupe-light transition-all duration-300 rounded-lg text-sand-light font-body font-bold shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              Schedule a Consultation
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
