"use client";

import Link from "next/link";
import { Boxes } from "@/components/ui/background-boxes";
import { cn } from "@/lib/utils";
import { ArrowRight, Award, Users, CheckCircle2, Building2 } from "lucide-react";

export default function Home() {
  const services = [
    {
      title: "Urban Planning",
      description:
        "Shape communities through strategic urban design that promotes livability, connectivity, and sustainable growth.",
    },
    {
      title: "Sustainable Architecture",
      description:
        "Build responsibly with green design principles that reduce environmental impact while maximizing efficiency.",
    },
    {
      title: "Residential Design",
      description:
        "Transform your living spaces with thoughtful residential architecture that balances aesthetics, functionality, and your unique lifestyle needs.",
    },
    {
      title: "Interior Architecture",
      description:
        "Professional interior architecture services delivered with expertise and attention to detail.",
    },
  ];

  const stats = [
    { icon: Building2, label: "Years Experience", value: "16+" },
    { icon: CheckCircle2, label: "Projects Completed", value: "56+" },
    { icon: Award, label: "Industry Awards", value: "5" },
    { icon: Users, label: "Expert Team", value: "12" },
  ];

  return (
    <div className="relative">
      {/* Hero Section with Background Boxes */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-dark">
        <div className="absolute inset-0 w-full h-full bg-dark z-20 [mask-image:radial-gradient(transparent,white)] pointer-events-none" />
        <Boxes />

        <div className="relative z-30 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6">
            Modern Architecture Studio
          </h1>
          <p className="font-heading text-2xl md:text-3xl text-amber mb-8">
            Creating Timeless Spaces
          </p>
          <p className="font-body text-lg md:text-xl text-gray-300 mb-12 max-w-3xl mx-auto">
            With 16 years of architectural excellence in Karol Bagh, Modern Architecture Studio
            transforms visions into iconic structures. Specializing in Urban Planning, Sustainable
            Architecture, Residential Design, we create spaces that inspire, function flawlessly,
            and stand the test of time.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-amber to-gold text-dark font-body font-bold rounded-lg hover:shadow-lg hover:shadow-amber/50 transition-all duration-300 group"
            >
              Start Your Project
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/portfolio"
              className="inline-flex items-center justify-center px-8 py-4 border-2 border-amber text-amber font-body font-bold rounded-lg hover:bg-amber hover:text-dark transition-all duration-300"
            >
              View Portfolio
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-dark-light border-y border-amber/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center">
                  <Icon className="w-12 h-12 text-amber mx-auto mb-4" />
                  <div className="font-heading text-4xl font-bold text-white mb-2">
                    {stat.value}
                  </div>
                  <div className="font-body text-gray-400">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">
              What We Do
            </h2>
            <p className="font-body text-xl text-gray-400 max-w-2xl mx-auto">
              Comprehensive architectural services tailored to your needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="group p-8 bg-dark-light border border-amber/20 rounded-lg hover:border-amber/60 transition-all duration-300 hover:shadow-lg hover:shadow-amber/10"
              >
                <h3 className="font-heading text-2xl font-bold text-white mb-4 group-hover:text-amber transition-colors">
                  {service.title}
                </h3>
                <p className="font-body text-gray-400 leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center justify-center px-8 py-4 bg-amber text-dark font-body font-bold rounded-lg hover:bg-gold transition-all duration-300"
            >
              Explore All Services
              <ArrowRight className="ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-24 bg-dark-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">
              Why Modern Architecture Studio?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-amber to-gold rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="font-heading text-3xl font-bold text-dark">16+</span>
              </div>
              <h3 className="font-heading text-xl font-bold text-white mb-2">Years Experience</h3>
              <p className="font-body text-gray-400">
                Proven track record with 56+ successful projects across Karol Bagh and beyond.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-amber to-gold rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-10 h-10 text-dark" />
              </div>
              <h3 className="font-heading text-xl font-bold text-white mb-2">Award-Winning Design</h3>
              <p className="font-body text-gray-400">
                Recognized with 5 industry awards for design excellence and innovation.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-amber to-gold rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-10 h-10 text-dark" />
              </div>
              <h3 className="font-heading text-xl font-bold text-white mb-2">Expert Team</h3>
              <p className="font-body text-gray-400">
                12 dedicated professionals including 2 licensed architects working on your project.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-amber to-gold rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-10 h-10 text-dark" />
              </div>
              <h3 className="font-heading text-xl font-bold text-white mb-2">Client-Centric Approach</h3>
              <p className="font-body text-gray-400">
                Sustainable design that respects environment and culture
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-24 bg-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-12">
            What Our Clients Say
          </h2>
          <blockquote className="relative">
            <div className="text-6xl text-amber mb-4">"</div>
            <p className="font-body text-xl md:text-2xl text-gray-300 mb-8 italic">
              Working with Modern Architecture Studio was an exceptional experience. Their attention
              to detail and understanding of our vision resulted in a space that exceeded our
              expectations.
            </p>
            <footer className="font-body text-gray-400">
              <div className="font-bold text-white">Satisfied Client</div>
              <div>Residential Project, Karol Bagh</div>
            </footer>
          </blockquote>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-amber to-gold">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-dark mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="font-body text-xl text-dark/80 mb-8">
            Let's discuss your vision and bring it to life with exceptional architecture.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-4 bg-dark text-amber font-body font-bold rounded-lg hover:bg-dark-light transition-all duration-300"
          >
            Schedule a Consultation
            <ArrowRight className="ml-2" />
          </Link>
        </div>
      </section>
    </div>
  );
}
