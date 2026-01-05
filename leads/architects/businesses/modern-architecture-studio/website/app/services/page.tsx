"use client";

import type { Metadata } from "next";
import Link from "next/link";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";
import { ArrowRight, Building2, Leaf, Home, Palette } from "lucide-react";

export default function ServicesPage() {
  const services = [
    {
      icon: Building2,
      title: "Urban Planning",
      description:
        "Shape communities through strategic urban design that promotes livability, connectivity, and sustainable growth.",
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Technical drawings and specifications",
        "Project coordination and supervision",
        "Post-completion support",
      ],
      process: [
        "Consultation: Understand your requirements, budget, and timeline",
        "Concept Development: Create initial designs and options",
        "Design Development: Refine selected concept with details",
        "Documentation: Prepare construction drawings and specs",
        "Execution Support: Coordinate with contractors and supervise",
      ],
      idealFor: "Government bodies, developers, and communities",
    },
    {
      icon: Leaf,
      title: "Sustainable Architecture",
      description:
        "Build responsibly with green design principles that reduce environmental impact while maximizing efficiency.",
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Technical drawings and specifications",
        "Project coordination and supervision",
        "Post-completion support",
      ],
      process: [
        "Consultation: Understand your requirements, budget, and timeline",
        "Concept Development: Create initial designs and options",
        "Design Development: Refine selected concept with details",
        "Documentation: Prepare construction drawings and specs",
        "Execution Support: Coordinate with contractors and supervise",
      ],
      idealFor: "Organizations committed to environmental responsibility",
    },
    {
      icon: Home,
      title: "Residential Design",
      description:
        "Transform your living spaces with thoughtful residential architecture that balances aesthetics, functionality, and your unique lifestyle needs.",
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Technical drawings and specifications",
        "Project coordination and supervision",
        "Post-completion support",
      ],
      process: [
        "Consultation: Understand your requirements, budget, and timeline",
        "Concept Development: Create initial designs and options",
        "Design Development: Refine selected concept with details",
        "Documentation: Prepare construction drawings and specs",
        "Execution Support: Coordinate with contractors and supervise",
      ],
      idealFor: "Homeowners, developers, and investors looking for bespoke living spaces",
    },
    {
      icon: Palette,
      title: "Interior Architecture",
      description:
        "Professional interior architecture services delivered with expertise, innovation, and attention to detail that defines Modern Architecture Studio.",
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Technical drawings and specifications",
        "Project coordination and supervision",
        "Post-completion support",
      ],
      process: [
        "Consultation: Understand your requirements, budget, and timeline",
        "Concept Development: Create initial designs and options",
        "Design Development: Refine selected concept with details",
        "Documentation: Prepare construction drawings and specs",
        "Execution Support: Coordinate with contractors and supervise",
      ],
      idealFor: "Clients wanting cohesive interior solutions for any space type",
    },
  ];

  const approach = [
    {
      title: "Client-Centric Design",
      description:
        "Every project begins with listening. We invest time understanding your needs, preferences, and constraints to deliver solutions that truly work for you.",
    },
    {
      title: "Technical Excellence",
      description:
        "Our team combines creative vision with technical rigor, ensuring designs that are both inspiring and buildable within budget and timeline.",
    },
    {
      title: "Collaborative Process",
      description:
        "We believe in transparent communication and collaborative decision-making throughout the project lifecycle.",
    },
    {
      title: "Quality Assurance",
      description:
        "Rigorous quality checks at every stage ensure the final outcome matches our exacting standards and your expectations.",
    },
  ];

  const stats = [
    { label: "Total Projects", value: "56+" },
    { label: "Residential", value: "22 projects" },
    { label: "Commercial", value: "16 projects" },
    { label: "Institutional", value: "11 projects" },
    { label: "Total Area", value: "97,901 sq.ft" },
  ];

  return (
    <div className="min-h-screen bg-dark">
      {/* Hero Section with Animated Grid */}
      <section className="relative py-24 bg-dark-light border-b border-amber/20 overflow-hidden">
        <AnimatedGridPattern
          numSquares={30}
          maxOpacity={0.15}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(500px_circle_at_center,white,transparent)]",
            "inset-x-0 inset-y-[-30%] h-[200%] skew-y-12 fill-amber/10 stroke-amber/10"
          )}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-5xl md:text-6xl font-bold text-white mb-6">
            Comprehensive Architectural Services
          </h1>
          <p className="font-body text-xl text-gray-400 max-w-2xl mx-auto">
            From concept to completion, we deliver excellence at every stage
          </p>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16 bg-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="font-body text-lg text-gray-300 leading-relaxed text-center">
            At Modern Architecture Studio, we offer a complete range of architectural services
            tailored to meet diverse project requirements. With 16 years of experience and 56+
            successful projects, our team delivers solutions that balance creativity, functionality,
            and sustainability.
          </p>
        </div>
      </section>

      {/* Services Detail */}
      <section className="py-24 bg-dark-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div key={index} className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                  <div>
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-amber to-gold rounded-lg mb-6">
                      <Icon className="w-8 h-8 text-dark" />
                    </div>
                    <h2 className="font-heading text-4xl font-bold text-white mb-4">
                      {service.title}
                    </h2>
                    <p className="font-body text-lg text-gray-300 mb-6 leading-relaxed">
                      {service.description}
                    </p>

                    <div className="mb-6">
                      <h3 className="font-heading text-xl font-bold text-amber mb-3">
                        What We Deliver
                      </h3>
                      <ul className="space-y-2">
                        {service.deliverables.map((item, i) => (
                          <li key={i} className="font-body text-gray-400 flex items-start">
                            <span className="text-amber mr-2">•</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-6 bg-dark border border-amber/20 rounded-lg">
                      <p className="font-body text-gray-300">
                        <span className="font-bold text-white">Ideal For:</span> {service.idealFor}
                      </p>
                    </div>
                  </div>

                  <div>
                    <div className="bg-dark border border-amber/20 rounded-lg p-8">
                      <h3 className="font-heading text-2xl font-bold text-white mb-6">
                        Our Process
                      </h3>
                      <ol className="space-y-4">
                        {service.process.map((step, i) => (
                          <li key={i} className="flex items-start">
                            <div className="flex-shrink-0 w-8 h-8 bg-amber text-dark rounded-full flex items-center justify-center font-heading font-bold mr-4">
                              {i + 1}
                            </div>
                            <p className="font-body text-gray-300 pt-1">{step}</p>
                          </li>
                        ))}
                      </ol>
                    </div>

                    <Link
                      href="/contact"
                      className="mt-6 inline-flex items-center justify-center px-6 py-3 bg-amber text-dark font-body font-bold rounded-lg hover:bg-gold transition-all duration-300"
                    >
                      Discuss Your {service.title} Project
                      <ArrowRight className="ml-2" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-24 bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-12 text-center">
            Our Approach
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {approach.map((item, index) => (
              <div
                key={index}
                className="p-8 bg-dark-light border border-amber/20 rounded-lg hover:border-amber/60 transition-all duration-300"
              >
                <h3 className="font-heading text-2xl font-bold text-white mb-4">{item.title}</h3>
                <p className="font-body text-gray-300 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Statistics */}
      <section className="py-24 bg-dark-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-12 text-center">
            Project Statistics
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="font-heading text-3xl md:text-4xl font-bold text-amber mb-2">
                  {stat.value}
                </div>
                <div className="font-body text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-amber to-gold">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-dark mb-6">
            Ready to Begin?
          </h2>
          <p className="font-body text-xl text-dark/80 mb-8">
            Tell us about your project and let's explore how we can help bring your vision to life.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-4 bg-dark text-amber font-body font-bold rounded-lg hover:bg-dark-light transition-all duration-300"
          >
            Get a Free Consultation
            <ArrowRight className="ml-2" />
          </Link>
        </div>
      </section>
    </div>
  );
}
