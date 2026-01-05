"use client";

import { Vortex } from "@/components/ui/vortex";
import Link from "next/link";
import { ArrowRight, Award, Users, Building2, Leaf } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section with Vortex */}
      <section className="h-screen w-full">
        <Vortex
          backgroundColor="#353935"
          rangeY={800}
          particleCount={500}
          baseHue={180}
          className="flex items-center flex-col justify-center px-4 md:px-10 py-4 w-full h-full"
        >
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-7xl font-heading font-bold text-white mb-6">
              Design That Defines Living
            </h1>
            <p className="text-lg md:text-2xl text-white/90 mb-8 font-body max-w-2xl mx-auto">
              With 12 years of architectural excellence in Model Town, we transform visions into iconic structures that inspire, function flawlessly, and stand the test of time.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="px-8 py-4 bg-white text-onyx rounded-lg font-body font-semibold hover:bg-light-gray transition-all duration-300 flex items-center gap-2 shadow-lg hover:shadow-xl"
              >
                Start Your Project
                <ArrowRight size={20} />
              </Link>
              <Link
                href="/portfolio"
                className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg font-body font-semibold hover:bg-white hover:text-onyx transition-all duration-300"
              >
                View Portfolio
              </Link>
            </div>
          </div>
        </Vortex>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-onyx mb-4">
              Why Modern Architectural Services?
            </h2>
            <p className="text-lg text-charcoal/70 font-body max-w-2xl mx-auto">
              Proven excellence in architectural design and execution
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-8 rounded-xl bg-light hover:shadow-xl transition-shadow duration-300">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-onyx rounded-full mb-6">
                <Award className="text-white" size={28} />
              </div>
              <h3 className="text-2xl font-heading font-bold text-onyx mb-3">
                12+ Years Experience
              </h3>
              <p className="text-charcoal/70 font-body">
                Proven track record with 106+ successful projects across Model Town and beyond.
              </p>
            </div>

            <div className="text-center p-8 rounded-xl bg-light hover:shadow-xl transition-shadow duration-300">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-onyx rounded-full mb-6">
                <Award className="text-white" size={28} />
              </div>
              <h3 className="text-2xl font-heading font-bold text-onyx mb-3">
                Award-Winning Design
              </h3>
              <p className="text-charcoal/70 font-body">
                Recognized with 3 industry awards for design excellence and innovation.
              </p>
            </div>

            <div className="text-center p-8 rounded-xl bg-light hover:shadow-xl transition-shadow duration-300">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-onyx rounded-full mb-6">
                <Users className="text-white" size={28} />
              </div>
              <h3 className="text-2xl font-heading font-bold text-onyx mb-3">
                Expert Team
              </h3>
              <p className="text-charcoal/70 font-body">
                10 dedicated professionals including 4 licensed architects working on your project.
              </p>
            </div>

            <div className="text-center p-8 rounded-xl bg-light hover:shadow-xl transition-shadow duration-300">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-onyx rounded-full mb-6">
                <Leaf className="text-white" size={28} />
              </div>
              <h3 className="text-2xl font-heading font-bold text-onyx mb-3">
                Client-Centric Approach
              </h3>
              <p className="text-charcoal/70 font-body">
                Human-centric design focused on user experience and satisfaction.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview Section */}
      <section className="py-24 bg-onyx text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
              What We Do
            </h2>
            <p className="text-lg text-white/80 font-body max-w-2xl mx-auto">
              Comprehensive architectural services tailored to your needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="p-8 rounded-xl bg-charcoal hover:bg-charcoal-light transition-all duration-300">
              <Building2 size={40} className="mb-6 text-white" />
              <h3 className="text-2xl font-heading font-bold mb-4">
                Commercial Spaces
              </h3>
              <p className="text-white/80 font-body mb-6">
                Create dynamic commercial environments that inspire productivity and reflect corporate values.
              </p>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-white hover:text-white/80 font-body font-semibold transition-colors"
              >
                Learn More <ArrowRight size={18} />
              </Link>
            </div>

            <div className="p-8 rounded-xl bg-charcoal hover:bg-charcoal-light transition-all duration-300">
              <Building2 size={40} className="mb-6 text-white" />
              <h3 className="text-2xl font-heading font-bold mb-4">
                Healthcare Architecture
              </h3>
              <p className="text-white/80 font-body mb-6">
                Professional healthcare architecture services delivered with expertise and attention to detail.
              </p>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-white hover:text-white/80 font-body font-semibold transition-colors"
              >
                Learn More <ArrowRight size={18} />
              </Link>
            </div>

            <div className="p-8 rounded-xl bg-charcoal hover:bg-charcoal-light transition-all duration-300">
              <Leaf size={40} className="mb-6 text-white" />
              <h3 className="text-2xl font-heading font-bold mb-4">
                Sustainable Architecture
              </h3>
              <p className="text-white/80 font-body mb-6">
                Build responsibly with green design principles that reduce environmental impact while maximizing efficiency.
              </p>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-white hover:text-white/80 font-body font-semibold transition-colors"
              >
                Learn More <ArrowRight size={18} />
              </Link>
            </div>
          </div>

          <div className="text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-onyx rounded-lg font-body font-semibold hover:bg-light-gray transition-all duration-300"
            >
              Explore All Services
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-5xl md:text-6xl font-heading font-bold text-onyx mb-2">
                106+
              </div>
              <p className="text-charcoal/70 font-body text-lg">
                Projects Completed
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl md:text-6xl font-heading font-bold text-onyx mb-2">
                12
              </div>
              <p className="text-charcoal/70 font-body text-lg">
                Years Experience
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl md:text-6xl font-heading font-bold text-onyx mb-2">
                3
              </div>
              <p className="text-charcoal/70 font-body text-lg">
                Industry Awards
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl md:text-6xl font-heading font-bold text-onyx mb-2">
                487K
              </div>
              <p className="text-charcoal/70 font-body text-lg">
                Sq.ft Designed
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-charcoal text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl text-white/80 font-body mb-8 max-w-2xl mx-auto">
            Let's discuss your vision and bring it to life with exceptional architecture.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-onyx rounded-lg font-body font-semibold hover:bg-light-gray transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Schedule a Consultation
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
}
