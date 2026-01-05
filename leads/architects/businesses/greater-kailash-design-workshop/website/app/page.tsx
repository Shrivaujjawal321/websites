"use client";

import Link from "next/link";
import { Boxes } from "@/components/ui/background-boxes";
import { ArrowRight, Award, Users, Building2, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

export default function HomePage() {
  const services = [
    {
      title: "Landscape Architecture",
      description: "Design outdoor spaces that harmonize with architecture and enhance the natural environment.",
      icon: Building2,
    },
    {
      title: "Healthcare Architecture",
      description: "Professional healthcare architecture services delivered with expertise and attention to detail.",
      icon: Building2,
    },
    {
      title: "Residential Design",
      description: "Transform your living spaces with thoughtful residential architecture that balances aesthetics, functionality, and your unique lifestyle needs.",
      icon: Building2,
    },
  ];

  const stats = [
    { value: "16+", label: "Years Experience" },
    { value: "67+", label: "Projects Completed" },
    { value: "344K+", label: "Sq.ft Designed" },
    { value: "4", label: "Industry Awards" },
  ];

  return (
    <>
      {/* Hero Section with Background Boxes */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-dark-500">
        <div className="absolute inset-0 w-full h-full bg-dark-500 z-20 [mask-image:radial-gradient(transparent,white)] pointer-events-none" />
        <Boxes />

        <div className="relative z-30 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className={cn(
            "text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-white",
            "animate-fade-in"
          )}>
            Greater Kailash Design Workshop
          </h1>
          <p className="text-xl md:text-2xl text-mustard-500 font-heading mb-8">
            Architecture Beyond Imagination
          </p>
          <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto mb-10 leading-relaxed">
            With 16 years of architectural excellence in Defence Colony, we transform visions into iconic structures. Specializing in Landscape Architecture, Healthcare Architecture, and Residential Design.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/contact"
              className="group px-8 py-4 bg-mustard-500 text-dark-500 font-semibold rounded-lg hover:bg-ochre-500 transition-all duration-300 hover:scale-105 flex items-center gap-2"
            >
              Start Your Project
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/portfolio"
              className="px-8 py-4 border-2 border-mustard-500 text-mustard-500 font-semibold rounded-lg hover:bg-mustard-500 hover:text-dark-500 transition-all duration-300"
            >
              View Portfolio
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-dark-500/50 border-y border-mustard-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-mustard-500 mb-2">
                  {stat.value}
                </div>
                <div className="text-sm md:text-base text-white/70">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-dark-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              What We Do
            </h2>
            <p className="text-lg text-white/70 max-w-2xl mx-auto">
              Comprehensive architectural services tailored to your needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="group p-8 bg-dark-500 border border-mustard-500/20 rounded-xl hover:border-mustard-500/50 transition-all duration-300 hover:transform hover:scale-105"
              >
                <service.icon className="w-12 h-12 text-mustard-500 mb-4" />
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-mustard-500 transition-colors">
                  {service.title}
                </h3>
                <p className="text-white/70 leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-mustard-500 font-semibold hover:text-ochre-500 transition-colors"
            >
              Explore All Services
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-dark-500/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Why Greater Kailash Design Workshop?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex items-start gap-4">
              <CheckCircle2 className="w-6 h-6 text-mustard-500 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-bold text-white mb-2">16+ Years Experience</h3>
                <p className="text-white/70">
                  Proven track record with 67+ successful projects across Defence Colony and beyond.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Award className="w-6 h-6 text-mustard-500 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Award-Winning Design</h3>
                <p className="text-white/70">
                  Recognized with 4 industry awards for design excellence and innovation.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Users className="w-6 h-6 text-mustard-500 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Expert Team</h3>
                <p className="text-white/70">
                  3 dedicated professionals including 3 licensed architects working on your project.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <CheckCircle2 className="w-6 h-6 text-mustard-500 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Client-Centric Approach</h3>
                <p className="text-white/70">
                  Creating spaces that blend functionality with aesthetic appeal.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-20 bg-dark-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-12">
            What Our Clients Say
          </h2>
          <blockquote className="text-xl md:text-2xl text-white/90 italic leading-relaxed mb-8">
            &quot;Working with Greater Kailash Design Workshop was an exceptional experience. Their attention to detail and understanding of our vision resulted in a space that exceeded our expectations.&quot;
          </blockquote>
          <div className="text-mustard-500 font-semibold">
            <p>Satisfied Client</p>
            <p className="text-sm text-white/60 mt-1">Residential Project, Defence Colony</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-b from-dark-500 to-dark-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Start Your Project?
          </h2>
          <p className="text-lg text-white/70 mb-8">
            Let&apos;s discuss your vision and bring it to life with exceptional architecture.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-mustard-500 text-dark-500 font-semibold rounded-lg hover:bg-ochre-500 transition-all duration-300 hover:scale-105"
          >
            Schedule a Consultation
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </>
  );
}
