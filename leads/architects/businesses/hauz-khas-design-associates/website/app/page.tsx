"use client";

import Link from "next/link";
import { ArrowRight, Award, Users, Building2, CheckCircle } from "lucide-react";
import { Boxes } from "@/components/ui/background-boxes";
import { cn } from "@/lib/utils";

export default function HomePage() {
  const services = [
    {
      title: "Residential Design",
      description: "Transform your living spaces with thoughtful residential architecture that balances aesthetics, functionality, and your unique lifestyle needs.",
      icon: Building2,
    },
    {
      title: "Urban Planning",
      description: "Shape communities through strategic urban design that promotes livability, connectivity, and sustainable growth.",
      icon: Users,
    },
    {
      title: "Sustainable Architecture",
      description: "Build responsibly with green design principles that reduce environmental impact while maximizing efficiency.",
      icon: CheckCircle,
    },
    {
      title: "Educational Spaces",
      description: "Professional educational spaces services delivered with expertise and attention to detail.",
      icon: Award,
    },
  ];

  const stats = [
    { label: "Years Experience", value: "20+" },
    { label: "Projects Completed", value: "41+" },
    { label: "Team Members", value: "8" },
    { label: "Industry Awards", value: "5" },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section with Background Boxes */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gunmetal">
        <div className="absolute inset-0 w-full h-full bg-gunmetal z-20 [mask-image:radial-gradient(transparent,white)] pointer-events-none" />
        <Boxes />

        <div className="relative z-30 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
          <h1 className="font-heading text-5xl md:text-7xl font-bold text-white mb-6">
            Hauz Khas Design Associates
          </h1>
          <p className="font-heading text-2xl md:text-3xl text-slate-light mb-8">
            Building With Passion
          </p>
          <p className="font-body text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-12">
            With 20 years of architectural excellence in Model Town, Hauz Khas Design Associates transforms visions into iconic structures. Specializing in Residential Design, Urban Planning, Sustainable Architecture, we create spaces that inspire, function flawlessly, and stand the test of time.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-4 bg-primary text-white font-body font-semibold rounded-md hover:bg-slate-light transition-colors duration-200"
            >
              Start Your Project
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link
              href="/portfolio"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-gunmetal font-body font-semibold rounded-md hover:bg-secondary transition-colors duration-200"
            >
              View Portfolio
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="font-heading text-4xl md:text-5xl font-bold text-primary mb-2">
                  {stat.value}
                </div>
                <div className="font-body text-gunmetal text-sm md:text-base">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-gunmetal mb-4">
              What We Do
            </h2>
            <p className="font-body text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive architectural services tailored to your needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="group p-8 bg-white border-2 border-secondary hover:border-primary transition-all duration-300 rounded-lg"
              >
                <service.icon className="h-12 w-12 text-primary mb-4" />
                <h3 className="font-heading text-2xl font-semibold text-gunmetal mb-3">
                  {service.title}
                </h3>
                <p className="font-body text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center text-primary hover:text-slate-dark font-body font-semibold text-lg"
            >
              Explore All Services
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-24 bg-gunmetal text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
              Why Hauz Khas Design Associates?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <h3 className="font-heading text-xl font-semibold mb-3">
                20+ Years Experience
              </h3>
              <p className="font-body text-gray-300">
                Proven track record with 41+ successful projects across Model Town and beyond.
              </p>
            </div>
            <div className="text-center">
              <h3 className="font-heading text-xl font-semibold mb-3">
                Award-Winning Design
              </h3>
              <p className="font-body text-gray-300">
                Recognized with 5 industry awards for design excellence and innovation.
              </p>
            </div>
            <div className="text-center">
              <h3 className="font-heading text-xl font-semibold mb-3">
                Expert Team
              </h3>
              <p className="font-body text-gray-300">
                8 dedicated professionals including 4 licensed architects working on your project.
              </p>
            </div>
            <div className="text-center">
              <h3 className="font-heading text-xl font-semibold mb-3">
                Client-Centric Approach
              </h3>
              <p className="font-body text-gray-300">
                Innovative solutions for modern living challenges
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-24 bg-secondary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-gunmetal mb-12">
            What Our Clients Say
          </h2>
          <blockquote className="text-xl md:text-2xl font-body text-gray-700 italic mb-8">
            "Working with Hauz Khas Design Associates was an exceptional experience. Their attention to detail and understanding of our vision resulted in a space that exceeded our expectations."
          </blockquote>
          <div className="font-body text-gunmetal">
            <p className="font-semibold">Satisfied Client</p>
            <p className="text-gray-600">Residential Project, Model Town</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="font-body text-xl mb-8">
            Let's discuss your vision and bring it to life with exceptional architecture.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-4 bg-white text-gunmetal font-body font-semibold rounded-md hover:bg-secondary transition-colors duration-200"
          >
            Schedule a Consultation
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
