"use client";

import Link from "next/link";
import { Boxes } from "@/components/ui/background-boxes";
import { ArrowRight, Building2, Home, MapPin, CheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Services() {
  const services = [
    {
      id: "commercial",
      title: "Commercial Spaces",
      icon: Building2,
      description:
        "Create dynamic commercial environments that inspire productivity and reflect corporate values.",
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Technical drawings and specifications",
        "Project coordination and supervision",
        "Post-completion support",
      ],
      process: [
        {
          title: "Consultation",
          desc: "Understand your requirements, budget, and timeline",
        },
        {
          title: "Concept Development",
          desc: "Create initial designs and options",
        },
        {
          title: "Design Development",
          desc: "Refine selected concept with details",
        },
        {
          title: "Documentation",
          desc: "Prepare construction drawings and specs",
        },
        {
          title: "Execution Support",
          desc: "Coordinate with contractors and supervise",
        },
      ],
      idealFor: "Businesses seeking functional, brand-aligned workspaces",
    },
    {
      id: "interior",
      title: "Interior Architecture",
      icon: Home,
      description:
        "Professional interior architecture services delivered with expertise, innovation, and attention to detail that defines Defence Colony Design Associates.",
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Technical drawings and specifications",
        "Project coordination and supervision",
        "Post-completion support",
      ],
      process: [
        {
          title: "Consultation",
          desc: "Understand your requirements, budget, and timeline",
        },
        {
          title: "Concept Development",
          desc: "Create initial designs and options",
        },
        {
          title: "Design Development",
          desc: "Refine selected concept with details",
        },
        {
          title: "Documentation",
          desc: "Prepare construction drawings and specs",
        },
        {
          title: "Execution Support",
          desc: "Coordinate with contractors and supervise",
        },
      ],
      idealFor: "Clients wanting cohesive interior solutions for any space type",
    },
    {
      id: "urban",
      title: "Urban Planning",
      icon: MapPin,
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
        {
          title: "Consultation",
          desc: "Understand your requirements, budget, and timeline",
        },
        {
          title: "Concept Development",
          desc: "Create initial designs and options",
        },
        {
          title: "Design Development",
          desc: "Refine selected concept with details",
        },
        {
          title: "Documentation",
          desc: "Prepare construction drawings and specs",
        },
        {
          title: "Execution Support",
          desc: "Coordinate with contractors and supervise",
        },
      ],
      idealFor: "Government bodies, developers, and communities",
    },
  ];

  const stats = [
    { label: "Total Projects", value: "70+" },
    { label: "Residential", value: "28" },
    { label: "Commercial", value: "21" },
    { label: "Institutional", value: "14" },
    { label: "Total Area", value: "346,732 sq.ft" },
  ];

  return (
    <>
      {/* Hero Section with Background Boxes */}
      <section className="relative min-h-[60vh] w-full overflow-hidden bg-graphite-900 flex flex-col items-center justify-center">
        <div className="absolute inset-0 w-full h-full bg-graphite-900 z-20 [mask-image:radial-gradient(transparent,white)] pointer-events-none" />
        <Boxes />
        <div className="relative z-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
          <h1 className={cn("font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-ash-light mb-6")}>
            Comprehensive Architectural Services
          </h1>
          <p className="font-body text-xl text-ash-medium max-w-2xl mx-auto">
            From concept to completion, we deliver excellence at every stage
          </p>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-ash-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none text-center mb-16">
            <p className="font-body text-lg text-graphite-700 leading-relaxed">
              At Defence Colony Design Associates, we offer a complete range of architectural services tailored to
              meet diverse project requirements. With 10 years of experience and 70+ successful projects, our team
              delivers solutions that balance creativity, functionality, and sustainability.
            </p>
          </div>
        </div>
      </section>

      {/* Services Detail */}
      {services.map((service, index) => {
        const Icon = service.icon;
        return (
          <section
            key={service.id}
            id={service.id}
            className={index % 2 === 0 ? "py-20 bg-white" : "py-20 bg-graphite-50"}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="mb-12">
                <div className="flex items-center mb-6">
                  <Icon className="w-12 h-12 text-graphite mr-4" />
                  <h2 className="font-heading text-3xl md:text-4xl font-bold text-graphite">{service.title}</h2>
                </div>
                <p className="font-body text-lg text-ash-dark leading-relaxed max-w-4xl">
                  {service.description}
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* What We Deliver */}
                <div className="bg-white p-8 border-l-4 border-graphite">
                  <h3 className="font-heading text-xl font-bold text-graphite mb-4">What We Deliver</h3>
                  <ul className="space-y-3">
                    {service.deliverables.map((item, i) => (
                      <li key={i} className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-graphite mr-3 mt-0.5 flex-shrink-0" />
                        <span className="font-body text-ash-dark">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Our Process */}
                <div className="bg-white p-8 border-l-4 border-graphite">
                  <h3 className="font-heading text-xl font-bold text-graphite mb-4">Our Process</h3>
                  <ol className="space-y-4">
                    {service.process.map((step, i) => (
                      <li key={i}>
                        <div className="flex items-start">
                          <span className="font-heading text-2xl font-bold text-graphite-300 mr-3">
                            {i + 1}
                          </span>
                          <div>
                            <h4 className="font-heading font-semibold text-graphite">{step.title}</h4>
                            <p className="font-body text-sm text-ash-dark">{step.desc}</p>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Ideal For & CTA */}
                <div className="bg-graphite p-8 text-ash-light">
                  <h3 className="font-heading text-xl font-bold mb-4">Ideal For</h3>
                  <p className="font-body text-ash-medium mb-8">{service.idealFor}</p>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-ash-light text-graphite font-heading font-semibold rounded-none hover:bg-ash-medium hover:text-white transition-all duration-300 group"
                  >
                    Discuss Your Project
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* Our Approach */}
      <section className="py-20 bg-graphite text-ash-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-4">Our Approach</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Client-Centric Design",
                desc: "Every project begins with listening. We invest time understanding your needs, preferences, and constraints to deliver solutions that truly work for you.",
              },
              {
                title: "Technical Excellence",
                desc: "Our team combines creative vision with technical rigor, ensuring designs that are both inspiring and buildable within budget and timeline.",
              },
              {
                title: "Collaborative Process",
                desc: "We believe in transparent communication and collaborative decision-making throughout the project lifecycle.",
              },
              {
                title: "Quality Assurance",
                desc: "Rigorous quality checks at every stage ensure the final outcome matches our exacting standards and your expectations.",
              },
            ].map((item, index) => (
              <div key={index} className="bg-graphite-800 p-6 border-t-4 border-ash-light">
                <h3 className="font-heading text-xl font-bold mb-3">{item.title}</h3>
                <p className="font-body text-ash-medium">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Statistics */}
      <section className="py-20 bg-ash-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-graphite mb-4">
              Project Statistics
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="font-heading text-4xl md:text-5xl font-bold text-graphite mb-2">{stat.value}</div>
                <div className="font-body text-ash-dark">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-graphite mb-6">
            Ready to Begin?
          </h2>
          <p className="font-body text-lg text-ash-dark mb-10 max-w-2xl mx-auto">
            Tell us about your project and let's explore how we can help bring your vision to life.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-10 py-5 bg-graphite text-ash-light font-heading font-semibold text-lg rounded-none hover:bg-graphite-700 transition-all duration-300 group"
          >
            Get a Free Consultation
            <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </>
  );
}
