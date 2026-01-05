"use client";

import Link from "next/link";
import Image from "next/image";
import { Boxes } from "@/components/ui/background-boxes";
import { cn } from "@/lib/utils";
import { ArrowRight, Building2, GraduationCap } from "lucide-react";

export default function HomePage() {
  return (
    <>
      {/* Hero Section with Background Boxes */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white">
        <div className="absolute inset-0 w-full h-full bg-white z-20 [mask-image:radial-gradient(transparent,white)] pointer-events-none" />

        <Boxes />

        <div className="relative z-30 container mx-auto px-4 md:px-6 lg:px-8 text-center">
          <h1 className="font-unna text-5xl md:text-7xl lg:text-8xl font-bold text-forest mb-6 animate-fade-up">
            Modern Space Designers
          </h1>
          <p className="font-poppins text-xl md:text-2xl text-forest/80 mb-8 max-w-3xl mx-auto animate-fade-up" style={{ animationDelay: "0.1s" }}>
            Designing Spaces That Inspire
          </p>
          <p className="font-poppins text-base md:text-lg text-forest/70 mb-12 max-w-2xl mx-auto animate-fade-up" style={{ animationDelay: "0.2s" }}>
            Timeless architecture rooted in contextual sensitivity. 23 years of excellence in Defence Colony.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up" style={{ animationDelay: "0.3s" }}>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 px-8 py-4 bg-sage text-white font-poppins font-medium rounded-lg hover:bg-eucalyptus transition-all duration-300 hover:shadow-xl hover:scale-105"
            >
              View Portfolio
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 border-2 border-sage text-sage font-poppins font-medium rounded-lg hover:bg-sage hover:text-white transition-all duration-300 hover:shadow-xl"
            >
              Contact Us
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 animate-bounce">
          <div className="w-6 h-10 border-2 border-sage rounded-full flex items-start justify-center p-2">
            <div className="w-1.5 h-2 bg-sage rounded-full" />
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="space-y-6">
              <h2 className="font-unna text-4xl md:text-5xl lg:text-6xl font-bold text-forest">
                About Modern Space Designers
              </h2>
              <p className="font-poppins text-lg text-forest/80 leading-relaxed">
                With 23 years of architectural excellence in Defence Colony, we transform visions into iconic structures. Specializing in Residential Design and Educational Spaces, we create spaces that inspire, function flawlessly, and stand the test of time.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-6 py-3 bg-sage text-white font-poppins font-medium rounded-lg hover:bg-eucalyptus transition-all duration-300 group"
              >
                Learn More
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
            <div className="relative h-[400px] lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80"
                alt="Modern architectural design"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-white to-sage/5">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-unna text-4xl md:text-5xl lg:text-6xl font-bold text-forest mb-4">
              Our Services
            </h2>
            <p className="font-poppins text-lg text-forest/70 max-w-2xl mx-auto">
              Comprehensive architectural services tailored to meet your unique requirements
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-sage/10">
              <div className="w-14 h-14 bg-sage/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-sage group-hover:scale-110 transition-all duration-300">
                <Building2 className="w-7 h-7 text-sage group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-unna text-2xl font-bold text-forest mb-4">
                Residential Design
              </h3>
              <p className="font-poppins text-forest/70 leading-relaxed mb-6">
                Professional residential design services delivered with expertise, innovation, and attention to detail.
              </p>
              <ul className="space-y-2 font-poppins text-sm text-forest/80">
                <li className="flex items-start gap-2">
                  <span className="text-sage mt-1">•</span>
                  Comprehensive design documentation
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-sage mt-1">•</span>
                  3D visualizations and renderings
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-sage mt-1">•</span>
                  Project coordination and supervision
                </li>
              </ul>
            </div>

            <div className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-sage/10">
              <div className="w-14 h-14 bg-sage/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-sage group-hover:scale-110 transition-all duration-300">
                <GraduationCap className="w-7 h-7 text-sage group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-unna text-2xl font-bold text-forest mb-4">
                Educational Spaces
              </h3>
              <p className="font-poppins text-forest/70 leading-relaxed mb-6">
                Professional educational spaces services delivered with expertise, innovation, and attention to detail.
              </p>
              <ul className="space-y-2 font-poppins text-sm text-forest/80">
                <li className="flex items-start gap-2">
                  <span className="text-sage mt-1">•</span>
                  Comprehensive design documentation
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-sage mt-1">•</span>
                  3D visualizations and renderings
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-sage mt-1">•</span>
                  Project coordination and supervision
                </li>
              </ul>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-6 py-3 bg-sage text-white font-poppins font-medium rounded-lg hover:bg-eucalyptus transition-all duration-300 group"
            >
              All Services
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-unna text-4xl md:text-5xl lg:text-6xl font-bold text-forest mb-4">
              Featured Projects
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Modern Residence",
                category: "Residential",
                location: "Defence Colony",
                image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
              },
              {
                title: "Corporate Office",
                category: "Commercial",
                location: "Delhi",
                image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
              },
              {
                title: "Luxury Villa",
                category: "Residential",
                location: "Gurgaon",
                image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
              },
            ].map((project, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer"
              >
                <div className="relative h-80">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-2 group-hover:translate-y-0 transition-transform">
                  <h3 className="font-unna text-2xl font-bold mb-2">
                    {project.title}
                  </h3>
                  <p className="font-poppins text-sm text-white/90">
                    {project.category} • {project.location}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 px-6 py-3 bg-sage text-white font-poppins font-medium rounded-lg hover:bg-eucalyptus transition-all duration-300 group"
            >
              View All Projects
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-sage to-eucalyptus text-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 text-center">
          <h2 className="font-unna text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="font-poppins text-xl md:text-2xl mb-12 max-w-3xl mx-auto text-white/90">
            Let's discuss your vision and bring it to life with exceptional architecture.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-sage font-poppins font-semibold rounded-lg hover:bg-forest hover:text-white transition-all duration-300 hover:shadow-2xl hover:scale-105"
          >
            Get in Touch
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </>
  );
}
