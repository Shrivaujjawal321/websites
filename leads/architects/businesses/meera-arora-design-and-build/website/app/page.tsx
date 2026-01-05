"use client";

import { Vortex } from "@/components/ui/vortex";
import Link from "next/link";
import { ArrowRight, Building2, Users, Award, CheckCircle2 } from "lucide-react";

export default function Home() {
  return (
    <main>
      {/* Hero Section with Vortex */}
      <section className="min-h-screen w-full">
        <Vortex
          backgroundColor="#1a0f1e"
          rangeY={800}
          particleCount={500}
          baseHue={280}
          className="flex items-center flex-col justify-center px-4 md:px-10 py-4 w-full h-full"
          containerClassName="h-screen"
        >
          <div className="max-w-5xl mx-auto text-center pt-20">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold text-wisteria-light mb-6 animate-fade-in">
              Meera Arora Design & Build
            </h1>
            <p className="text-xl md:text-2xl lg:text-3xl text-wisteria-light/90 mb-8 max-w-3xl mx-auto">
              Where Vision Meets Structure
            </p>
            <p className="text-lg md:text-xl text-wisteria-light/80 mb-12 max-w-3xl mx-auto">
              With 25 years of architectural excellence in Defence Colony, we transform visions into iconic structures through sustainable green architecture.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/portfolio"
                className="group bg-wisteria-primary hover:bg-wisteria-deep text-wisteria-dark px-8 py-4 rounded-full font-body font-semibold text-lg transition-all hover:scale-105 flex items-center gap-2 shadow-lg shadow-wisteria-primary/50"
              >
                View Portfolio
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
              </Link>
              <Link
                href="/contact"
                className="border-2 border-wisteria-primary text-wisteria-light hover:bg-wisteria-primary/10 px-8 py-4 rounded-full font-body font-semibold text-lg transition-all hover:scale-105"
              >
                Start Your Project
              </Link>
            </div>
          </div>
        </Vortex>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-b from-wisteria-dark to-wisteria-dark/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-5xl md:text-6xl font-heading font-bold text-wisteria-primary mb-2">
                25+
              </div>
              <div className="text-lg text-wisteria-light/80">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-5xl md:text-6xl font-heading font-bold text-wisteria-primary mb-2">
                41+
              </div>
              <div className="text-lg text-wisteria-light/80">Projects Completed</div>
            </div>
            <div className="text-center">
              <div className="text-5xl md:text-6xl font-heading font-bold text-wisteria-primary mb-2">
                112K+
              </div>
              <div className="text-lg text-wisteria-light/80">Sq.ft Designed</div>
            </div>
            <div className="text-center">
              <div className="text-5xl md:text-6xl font-heading font-bold text-wisteria-primary mb-2">
                5
              </div>
              <div className="text-lg text-wisteria-light/80">Expert Team</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-wisteria-dark/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-wisteria-primary mb-4">
              What We Do
            </h2>
            <p className="text-xl text-wisteria-light/80 max-w-3xl mx-auto">
              Comprehensive architectural services tailored to your needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Educational Spaces",
                description: "Professional educational spaces services delivered with expertise and attention to detail.",
                icon: Building2,
              },
              {
                title: "Interior Architecture",
                description: "Professional interior architecture solutions for any space type.",
                icon: Users,
              },
              {
                title: "Residential Design",
                description: "Transform living spaces with thoughtful residential architecture.",
                icon: Award,
              },
              {
                title: "Hospitality Design",
                description: "Create memorable hospitality experiences through architecture.",
                icon: CheckCircle2,
              },
            ].map((service, index) => (
              <div
                key={index}
                className="group bg-wisteria-dark/60 backdrop-blur-sm border border-wisteria-primary/20 rounded-2xl p-6 hover:border-wisteria-primary/60 transition-all hover:scale-105 hover:shadow-xl hover:shadow-wisteria-primary/20"
              >
                <div className="bg-wisteria-primary/10 w-16 h-16 rounded-full flex items-center justify-center mb-4 group-hover:bg-wisteria-primary/20 transition-colors">
                  <service.icon className="text-wisteria-primary" size={32} />
                </div>
                <h3 className="text-2xl font-heading font-bold text-wisteria-light mb-3">
                  {service.title}
                </h3>
                <p className="text-wisteria-light/70">{service.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-wisteria-primary hover:text-wisteria-light transition-colors text-lg font-semibold"
            >
              Explore All Services
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-gradient-to-b from-wisteria-dark/50 to-wisteria-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-wisteria-primary mb-4">
              Why Meera Arora Design & Build?
            </h2>
            <p className="text-xl text-wisteria-light/80 max-w-3xl mx-auto">
              Excellence in every detail
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              {
                title: "25+ Years Experience",
                description: "Proven track record with 41+ successful projects across Defence Colony and beyond.",
              },
              {
                title: "Award-Winning Design",
                description: "Recognized with industry awards for design excellence and innovation.",
              },
              {
                title: "Expert Team",
                description: "5 dedicated professionals including 4 licensed architects working on your project.",
              },
              {
                title: "Client-Centric Approach",
                description: "Innovative solutions for modern living challenges with sustainable green architecture.",
              },
            ].map((item, index) => (
              <div key={index} className="flex gap-4">
                <CheckCircle2 className="text-wisteria-primary flex-shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="text-xl font-heading font-bold text-wisteria-light mb-2">
                    {item.title}
                  </h3>
                  <p className="text-wisteria-light/70">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-wisteria-dark/80 border-t border-wisteria-primary/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-wisteria-primary mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl text-wisteria-light/80 mb-8 max-w-2xl mx-auto">
            Let's discuss your vision and bring it to life with exceptional architecture.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-wisteria-primary hover:bg-wisteria-deep text-wisteria-dark px-8 py-4 rounded-full font-body font-semibold text-lg transition-all hover:scale-105 shadow-lg shadow-wisteria-primary/50"
          >
            Schedule a Consultation
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </main>
  );
}
