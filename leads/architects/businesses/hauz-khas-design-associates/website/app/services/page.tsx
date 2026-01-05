"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle } from "lucide-react";
import { IconCloud } from "@/components/ui/interactive-icon-cloud";

export default function ServicesPage() {
  const services = [
    {
      title: "Residential Design",
      description: "Transform your living spaces with thoughtful residential architecture that balances aesthetics, functionality, and your unique lifestyle needs.",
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
      title: "Urban Planning",
      description: "Shape communities through strategic urban design that promotes livability, connectivity, and sustainable growth.",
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
      title: "Sustainable Architecture",
      description: "Build responsibly with green design principles that reduce environmental impact while maximizing efficiency.",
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
      title: "Educational Spaces",
      description: "Professional educational spaces services delivered with expertise, innovation, and attention to detail that defines Hauz Khas Design Associates.",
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
      idealFor: "Clients seeking professional educational spaces solutions",
    },
  ];

  // Architecture and design related icon slugs
  const iconSlugs = [
    "autocad",
    "sketchup",
    "revit",
    "rhinoceros",
    "blender",
    "adobephotoshop",
    "adobeillustrator",
    "figma",
    "sketch",
    "canva",
    "autodesk",
    "vectorworks",
    "archlinux",
    "threedotjs",
  ];

  const approaches = [
    {
      title: "Client-Centric Design",
      description: "Every project begins with listening. We invest time understanding your needs, preferences, and constraints to deliver solutions that truly work for you.",
    },
    {
      title: "Technical Excellence",
      description: "Our team combines creative vision with technical rigor, ensuring designs that are both inspiring and buildable within budget and timeline.",
    },
    {
      title: "Collaborative Process",
      description: "We believe in transparent communication and collaborative decision-making throughout the project lifecycle.",
    },
    {
      title: "Quality Assurance",
      description: "Rigorous quality checks at every stage ensure the final outcome matches our exacting standards and your expectations.",
    },
  ];

  const stats = [
    { label: "Total Projects", value: "41+" },
    { label: "Residential", value: "16 projects" },
    { label: "Commercial", value: "12 projects" },
    { label: "Institutional", value: "8 projects" },
    { label: "Total Area", value: "404199 sq.ft" },
  ];

  return (
    <div className="bg-white pt-20">
      {/* Hero Section */}
      <section className="py-24 bg-gunmetal text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-5xl md:text-6xl font-bold mb-6">
            Comprehensive Architectural Services
          </h1>
          <p className="font-body text-xl text-gray-300 max-w-3xl mx-auto">
            From concept to completion, we deliver excellence at every stage
          </p>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="font-body text-lg text-gray-700 leading-relaxed text-center">
            At Hauz Khas Design Associates, we offer a complete range of architectural services tailored to meet diverse project requirements. With 20 years of experience and 41+ successful projects, our team delivers solutions that balance creativity, functionality, and sustainability.
          </p>
        </div>
      </section>

      {/* Interactive Icon Cloud Section */}
      <section className="py-16 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-gunmetal mb-4">
              Our Design Tools & Technologies
            </h2>
            <p className="font-body text-lg text-gray-600">
              We leverage cutting-edge tools to bring your vision to life
            </p>
          </div>
          <div className="flex justify-center">
            <div className="relative flex w-full max-w-lg items-center justify-center overflow-hidden rounded-lg bg-white px-20 pb-20 pt-8">
              <IconCloud iconSlugs={iconSlugs} />
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Services */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-gunmetal text-center mb-16">
            Our Services
          </h2>
          <div className="space-y-24">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white border-2 border-secondary rounded-lg p-8 md:p-12"
              >
                <h3 className="font-heading text-3xl md:text-4xl font-bold text-gunmetal mb-4">
                  {service.title}
                </h3>
                <p className="font-body text-lg text-gray-700 mb-8">
                  {service.description}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                  <div>
                    <h4 className="font-heading text-xl font-semibold text-gunmetal mb-4">
                      What We Deliver
                    </h4>
                    <ul className="space-y-2">
                      {service.deliverables.map((item, i) => (
                        <li key={i} className="flex items-start">
                          <CheckCircle className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                          <span className="font-body text-gray-700">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-heading text-xl font-semibold text-gunmetal mb-4">
                      Our Process
                    </h4>
                    <ol className="space-y-2">
                      {service.process.map((step, i) => (
                        <li key={i} className="flex items-start">
                          <span className="flex-shrink-0 h-6 w-6 rounded-full bg-primary text-white flex items-center justify-center text-sm font-semibold mr-3">
                            {i + 1}
                          </span>
                          <span className="font-body text-gray-700">{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>

                <div className="bg-secondary p-6 rounded-lg">
                  <h4 className="font-heading text-lg font-semibold text-gunmetal mb-2">
                    Ideal For
                  </h4>
                  <p className="font-body text-gray-700">{service.idealFor}</p>
                </div>

                <div className="mt-6">
                  <Link
                    href="/contact"
                    className="inline-flex items-center text-primary hover:text-slate-dark font-body font-semibold"
                  >
                    Discuss Your {service.title} Project
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-24 bg-gunmetal text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-center mb-16">
            Our Approach
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {approaches.map((approach, index) => (
              <div key={index} className="p-8 bg-gunmetal-light rounded-lg">
                <h3 className="font-heading text-2xl font-semibold mb-4">
                  {approach.title}
                </h3>
                <p className="font-body text-gray-300">{approach.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Statistics */}
      <section className="py-24 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-gunmetal text-center mb-16">
            Project Statistics
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="font-heading text-3xl md:text-4xl font-bold text-primary mb-2">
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

      {/* CTA Section */}
      <section className="py-24 bg-primary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
            Ready to Begin?
          </h2>
          <p className="font-body text-xl mb-8">
            Tell us about your project and let's explore how we can help bring your vision to life.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-4 bg-white text-gunmetal font-body font-semibold rounded-md hover:bg-secondary transition-colors duration-200"
          >
            Get a Free Consultation
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
