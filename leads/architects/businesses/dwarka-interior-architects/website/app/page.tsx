"use client";

import Link from "next/link";
import { Vortex } from "@/components/ui/vortex";
import { Award, Users, Building2, Sparkles } from "lucide-react";

export default function HomePage() {
  return (
    <>
      {/* Hero Section with Vortex */}
      <section className="h-screen w-full">
        <Vortex
          backgroundColor="#f5f5dc"
          baseHue={60}
          particleCount={500}
          rangeY={800}
          className="flex items-center flex-col justify-center px-4 md:px-10 py-4 w-full h-full"
        >
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h1 className="font-libre text-4xl md:text-6xl lg:text-7xl font-bold text-olive">
              Dwarka Interior Architects
            </h1>
            <p className="font-libre text-xl md:text-2xl text-olive/80 italic">
              Creating Timeless Spaces
            </p>
            <p className="font-rubik text-base md:text-lg text-olive/70 max-w-2xl mx-auto">
              With 9 years of architectural excellence in Mayur Vihar, we transform visions into
              iconic structures. Specializing in Interior Architecture, Sustainable Architecture,
              and Urban Planning.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link
                href="/contact"
                className="px-8 py-3 bg-olive text-beige hover:bg-olive/90 transition duration-200 rounded-md font-rubik font-medium"
              >
                Start Your Project
              </Link>
              <Link
                href="/portfolio"
                className="px-8 py-3 border-2 border-olive text-olive hover:bg-olive hover:text-beige transition duration-200 rounded-md font-rubik font-medium"
              >
                View Portfolio
              </Link>
            </div>
          </div>
        </Vortex>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-khaki/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-libre text-3xl md:text-4xl font-bold text-olive mb-4">
              Why Dwarka Interior Architects?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center space-y-4">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-olive/10 rounded-full">
                <Building2 className="w-8 h-8 text-olive" />
              </div>
              <h3 className="font-libre text-xl font-bold text-olive">9+ Years Experience</h3>
              <p className="font-rubik text-olive/70">
                Proven track record with 45+ successful projects across Mayur Vihar and beyond.
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-olive/10 rounded-full">
                <Award className="w-8 h-8 text-olive" />
              </div>
              <h3 className="font-libre text-xl font-bold text-olive">Award-Winning Design</h3>
              <p className="font-rubik text-olive/70">
                Recognized with industry awards for design excellence and innovation.
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-olive/10 rounded-full">
                <Users className="w-8 h-8 text-olive" />
              </div>
              <h3 className="font-libre text-xl font-bold text-olive">Expert Team</h3>
              <p className="font-rubik text-olive/70">
                15 dedicated professionals including 4 licensed architects working on your project.
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-olive/10 rounded-full">
                <Sparkles className="w-8 h-8 text-olive" />
              </div>
              <h3 className="font-libre text-xl font-bold text-olive">Client-Centric Approach</h3>
              <p className="font-rubik text-olive/70">
                Innovative solutions for modern living challenges.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-beige">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-libre text-3xl md:text-4xl font-bold text-olive mb-4">
              What We Do
            </h2>
            <p className="font-rubik text-olive/70 max-w-2xl mx-auto">
              Comprehensive architectural services tailored to your needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg p-8 shadow-sm hover:shadow-md transition-shadow">
              <h3 className="font-libre text-2xl font-bold text-olive mb-4">
                Interior Architecture
              </h3>
              <p className="font-rubik text-olive/70 mb-6">
                Professional interior architecture services delivered with expertise and attention
                to detail.
              </p>
              <Link
                href="/services"
                className="font-rubik text-olive hover:text-olive/70 font-medium"
              >
                Learn More →
              </Link>
            </div>

            <div className="bg-white rounded-lg p-8 shadow-sm hover:shadow-md transition-shadow">
              <h3 className="font-libre text-2xl font-bold text-olive mb-4">
                Sustainable Architecture
              </h3>
              <p className="font-rubik text-olive/70 mb-6">
                Build responsibly with green design principles that reduce environmental impact
                while maximizing efficiency.
              </p>
              <Link
                href="/services"
                className="font-rubik text-olive hover:text-olive/70 font-medium"
              >
                Learn More →
              </Link>
            </div>

            <div className="bg-white rounded-lg p-8 shadow-sm hover:shadow-md transition-shadow">
              <h3 className="font-libre text-2xl font-bold text-olive mb-4">Urban Planning</h3>
              <p className="font-rubik text-olive/70 mb-6">
                Shape communities through strategic urban design that promotes livability,
                connectivity, and sustainable growth.
              </p>
              <Link
                href="/services"
                className="font-rubik text-olive hover:text-olive/70 font-medium"
              >
                Learn More →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-20 bg-olive text-beige">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-libre text-3xl md:text-4xl font-bold mb-8">
            What Our Clients Say
          </h2>
          <blockquote className="text-xl md:text-2xl font-rubik italic mb-6">
            "Working with Dwarka Interior Architects was an exceptional experience. Their attention
            to detail and understanding of our vision resulted in a space that exceeded our
            expectations."
          </blockquote>
          <p className="font-rubik font-medium">Satisfied Client</p>
          <p className="font-rubik text-beige/80 text-sm">Residential Project, Mayur Vihar</p>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 bg-khaki">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-libre text-3xl md:text-4xl font-bold text-olive mb-4">
            Ready to Start Your Project?
          </h2>
          <p className="font-rubik text-olive/80 text-lg mb-8">
            Let's discuss your vision and bring it to life with exceptional architecture.
          </p>
          <Link
            href="/contact"
            className="inline-block px-8 py-3 bg-olive text-beige hover:bg-olive/90 transition duration-200 rounded-md font-rubik font-medium"
          >
            Schedule a Consultation
          </Link>
        </div>
      </section>
    </>
  );
}
