"use client";

import { Metadata } from "next";
import Link from "next/link";
import { Boxes } from "@/components/ui/background-boxes";
import { cn } from "@/lib/utils";
import { ArrowRight, Building2, GraduationCap, Palette, Hotel, CheckCircle2 } from "lucide-react";

export default function ServicesPage() {
  const services = [
    {
      icon: Building2,
      title: "Urban Planning",
      description: "Shape communities through strategic urban design that promotes livability, connectivity, and sustainable growth.",
      idealFor: "Government bodies, developers, and communities",
    },
    {
      icon: GraduationCap,
      title: "Educational Spaces",
      description: "Professional educational spaces services delivered with expertise, innovation, and attention to detail that defines Green Park Urban Designers.",
      idealFor: "Clients seeking professional educational spaces solutions",
    },
    {
      icon: Palette,
      title: "Interior Architecture",
      description: "Professional interior architecture services delivered with expertise, innovation, and attention to detail that defines Green Park Urban Designers.",
      idealFor: "Clients wanting cohesive interior solutions for any space type",
    },
    {
      icon: Hotel,
      title: "Hospitality Design",
      description: "Create memorable hospitality experiences through architecture that delights guests and drives business.",
      idealFor: "Clients seeking professional hospitality design solutions",
    },
  ];

  const process = [
    {
      step: "01",
      title: "Consultation",
      description: "Understand your requirements, budget, and timeline",
    },
    {
      step: "02",
      title: "Concept Development",
      description: "Create initial designs and options",
    },
    {
      step: "03",
      title: "Design Development",
      description: "Refine selected concept with details",
    },
    {
      step: "04",
      title: "Documentation",
      description: "Prepare construction drawings and specs",
    },
    {
      step: "05",
      title: "Execution Support",
      description: "Coordinate with contractors and supervise",
    },
  ];

  return (
    <>
      {/* Hero Section with Background Boxes */}
      <section className="relative h-96 w-full overflow-hidden bg-gradient-to-br from-lavender-900 to-violet-dark flex flex-col items-center justify-center pt-20">
        <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-lavender-900 to-violet-dark z-20 [mask-image:radial-gradient(transparent,white)] pointer-events-none" />
        <Boxes />
        <div className="relative z-20 text-center px-4">
          <h1 className={cn("text-5xl md:text-6xl font-heading font-bold text-white mb-4")}>
            Comprehensive Architectural Services
          </h1>
          <p className="text-xl text-lavender-100 font-body max-w-2xl mx-auto">
            From concept to completion, we deliver excellence at every stage
          </p>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-16">
            <p className="text-lg text-lavender-700 font-body leading-relaxed">
              At Green Park Urban Designers, we offer a complete range of architectural services tailored to meet diverse project requirements. With 13 years of experience and 114+ successful projects, our team delivers solutions that balance creativity, functionality, and sustainability.
            </p>
          </div>

          <div className="space-y-20">
            {services.map((service, index) => (
              <div
                key={index}
                className={cn(
                  "grid md:grid-cols-2 gap-12 items-center",
                  index % 2 === 1 && "md:grid-flow-dense"
                )}
              >
                <div className={cn(index % 2 === 1 && "md:col-start-2")}>
                  <div className="w-16 h-16 bg-gradient-to-br from-lavender-600 to-violet rounded-xl flex items-center justify-center mb-6">
                    <service.icon className="text-white" size={32} />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-heading font-bold text-lavender-900 mb-4">
                    {service.title}
                  </h2>
                  <p className="text-lg text-lavender-700 font-body leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <div className="bg-lavender-50 p-6 rounded-xl border border-lavender-200 mb-6">
                    <div className="font-heading font-bold text-lavender-900 mb-2">Ideal For:</div>
                    <p className="text-lavender-700 font-body">{service.idealFor}</p>
                  </div>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 text-violet font-body font-semibold hover:gap-3 transition-all duration-200"
                  >
                    Discuss Your {service.title} Project
                    <ArrowRight size={20} />
                  </Link>
                </div>
                <div className={cn(index % 2 === 1 && "md:col-start-1 md:row-start-1")}>
                  <div className="aspect-square bg-gradient-to-br from-lavender-100 to-lavender-200 rounded-2xl border-2 border-lavender-300 flex items-center justify-center">
                    <service.icon className="text-lavender-600" size={120} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What We Deliver */}
      <section className="py-20 bg-gradient-to-br from-lavender-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-lavender-900 mb-4">
              What We Deliver
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              "Comprehensive design documentation",
              "3D visualizations and renderings",
              "Technical drawings and specifications",
              "Project coordination and supervision",
              "Post-completion support",
              "Budget and timeline management",
            ].map((item, index) => (
              <div
                key={index}
                className="flex items-start gap-3 p-4 bg-white rounded-lg border border-lavender-200"
              >
                <CheckCircle2 className="text-violet flex-shrink-0 mt-1" size={20} />
                <span className="text-lavender-700 font-body">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-lavender-900 mb-4">
              Our Process
            </h2>
            <p className="text-lg text-lavender-600 font-body max-w-2xl mx-auto">
              A systematic approach ensuring quality and transparency
            </p>
          </div>

          <div className="grid md:grid-cols-5 gap-8">
            {process.map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-lavender-600 to-violet rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-heading font-bold text-white">
                    {item.step}
                  </span>
                </div>
                <h3 className="text-lg font-heading font-bold text-lavender-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-lavender-600 font-body">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-20 bg-gradient-to-br from-lavender-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Client-Centric Design",
                description: "Every project begins with listening. We invest time understanding your needs, preferences, and constraints.",
              },
              {
                title: "Technical Excellence",
                description: "Our team combines creative vision with technical rigor, ensuring designs that are both inspiring and buildable.",
              },
              {
                title: "Collaborative Process",
                description: "We believe in transparent communication and collaborative decision-making throughout the project lifecycle.",
              },
              {
                title: "Quality Assurance",
                description: "Rigorous quality checks at every stage ensure the final outcome matches our exacting standards.",
              },
            ].map((approach, index) => (
              <div
                key={index}
                className="p-6 bg-white rounded-xl border border-lavender-200 hover:shadow-lg transition-shadow duration-300"
              >
                <h3 className="text-xl font-heading font-bold text-lavender-900 mb-3">
                  {approach.title}
                </h3>
                <p className="text-lavender-600 font-body leading-relaxed">
                  {approach.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Statistics */}
      <section className="py-20 bg-gradient-to-br from-lavender-600 to-violet text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
              Our Track Record
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-5xl font-heading font-bold mb-2">114+</div>
              <div className="text-lavender-200 font-body">Total Projects</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-heading font-bold mb-2">45</div>
              <div className="text-lavender-200 font-body">Residential</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-heading font-bold mb-2">34</div>
              <div className="text-lavender-200 font-body">Commercial</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-heading font-bold mb-2">22</div>
              <div className="text-lavender-200 font-body">Institutional</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-lavender-900 mb-6">
            Ready to Begin?
          </h2>
          <p className="text-lg text-lavender-600 mb-8 font-body max-w-2xl mx-auto">
            Tell us about your project and let's explore how we can help bring your vision to life.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-lavender-600 to-violet text-white font-body font-semibold rounded-lg hover:shadow-2xl hover:scale-105 transition-all duration-200"
          >
            Get a Free Consultation
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </>
  );
}
