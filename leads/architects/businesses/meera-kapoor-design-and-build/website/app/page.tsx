"use client";

import Link from "next/link";
import { ArrowRight, Award, Users, Building2, CheckCircle } from "lucide-react";
import { Boxes } from "@/components/ui/background-boxes";
import { cn } from "@/lib/utils";

export default function Home() {
  return (
    <div className="bg-dark">
      {/* Hero Section with Background Boxes */}
      <section className="relative min-h-screen w-full overflow-hidden bg-dark flex flex-col items-center justify-center pt-16">
        <div className="absolute inset-0 w-full h-full bg-dark z-20 [mask-image:radial-gradient(transparent,white)] pointer-events-none" />

        <Boxes />

        <div className="relative z-20 container mx-auto px-4 md:px-6 text-center">
          <h1 className={cn("text-5xl md:text-7xl lg:text-8xl font-heading font-bold text-white mb-6")}>
            Meera Kapoor Design & Build
          </h1>
          <p className="text-xl md:text-2xl text-aquamarine mb-4 font-heading">
            Where Vision Meets Structure
          </p>
          <p className="text-base md:text-lg text-white/80 max-w-3xl mx-auto mb-8 leading-relaxed">
            With 15 years of architectural excellence in Janakpuri, we transform visions into iconic structures.
            Specializing in Hospitality Design and Educational Spaces, we create spaces that inspire, function flawlessly,
            and stand the test of time.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/contact"
              className="px-8 py-4 bg-cyan text-dark font-semibold rounded-lg hover:bg-aquamarine transition-all duration-300 hover:scale-105 flex items-center gap-2 shadow-lg shadow-cyan/50"
            >
              Start Your Project <ArrowRight size={20} />
            </Link>
            <Link
              href="/portfolio"
              className="px-8 py-4 bg-transparent border-2 border-cyan text-cyan font-semibold rounded-lg hover:bg-cyan/10 transition-all duration-300 flex items-center gap-2"
            >
              View Portfolio
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 animate-bounce">
          <div className="w-6 h-10 border-2 border-cyan/50 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-cyan rounded-full animate-pulse" />
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-dark-800 relative">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-cyan mb-4">
              Why Meera Kapoor Design & Build?
            </h2>
            <p className="text-white/70 text-lg max-w-2xl mx-auto">
              Excellence in every detail, innovation in every project
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Building2 size={40} />,
                title: "15+ Years Experience",
                description: "Proven track record with 144+ successful projects across Janakpuri and beyond.",
              },
              {
                icon: <Award size={40} />,
                title: "Award-Winning Design",
                description: "Recognized with 5 industry awards for design excellence and innovation.",
              },
              {
                icon: <Users size={40} />,
                title: "Expert Team",
                description: "10 dedicated professionals including 4 licensed architects working on your project.",
              },
              {
                icon: <CheckCircle size={40} />,
                title: "Client-Centric Approach",
                description: "Creating spaces that blend functionality with aesthetic appeal",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-dark-700 border border-cyan/20 rounded-lg p-6 hover:border-cyan/50 transition-all duration-300 hover:-translate-y-2 group"
              >
                <div className="text-cyan mb-4 group-hover:text-aquamarine transition-colors">
                  {item.icon}
                </div>
                <h3 className="text-xl font-heading font-bold text-white mb-3">
                  {item.title}
                </h3>
                <p className="text-white/70 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview Section */}
      <section className="py-20 bg-dark">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-cyan mb-4">
              What We Do
            </h2>
            <p className="text-white/70 text-lg max-w-2xl mx-auto">
              Comprehensive architectural services tailored to your needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {[
              {
                title: "Hospitality Design",
                description: "Create memorable hospitality experiences through architecture that delights guests and drives business.",
              },
              {
                title: "Educational Spaces",
                description: "Professional educational spaces services delivered with expertise and attention to detail.",
              },
            ].map((service, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-dark-700 to-dark-800 border border-aquamarine/20 rounded-lg p-8 hover:border-aquamarine/50 transition-all duration-300 hover:shadow-xl hover:shadow-aquamarine/10"
              >
                <h3 className="text-2xl font-heading font-bold text-aquamarine mb-4">
                  {service.title}
                </h3>
                <p className="text-white/70 leading-relaxed mb-6">{service.description}</p>
                <Link
                  href="/services"
                  className="text-cyan hover:text-aquamarine transition-colors flex items-center gap-2 font-semibold"
                >
                  Learn More <ArrowRight size={18} />
                </Link>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-8 py-4 bg-transparent border-2 border-aquamarine text-aquamarine font-semibold rounded-lg hover:bg-aquamarine/10 transition-all duration-300"
            >
              Explore All Services <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-dark-800">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "15+", label: "Years Experience" },
              { number: "144+", label: "Projects Completed" },
              { number: "306K+", label: "Sq.Ft Designed" },
              { number: "10", label: "Team Members" },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-heading font-bold text-cyan mb-2">
                  {stat.number}
                </div>
                <div className="text-white/70">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-cyan/10 to-aquamarine/10 relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">
            Ready to Start Your Project?
          </h2>
          <p className="text-white/80 text-lg max-w-2xl mx-auto mb-8">
            Let's discuss your vision and bring it to life with exceptional architecture.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-10 py-5 bg-cyan text-dark font-bold text-lg rounded-lg hover:bg-aquamarine transition-all duration-300 hover:scale-105 shadow-2xl shadow-cyan/30"
          >
            Schedule a Consultation <ArrowRight size={24} />
          </Link>
        </div>
      </section>
    </div>
  );
}
