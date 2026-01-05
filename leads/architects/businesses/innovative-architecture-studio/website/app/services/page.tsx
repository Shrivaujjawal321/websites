"use client";

import Link from "next/link";
import { Boxes } from "@/components/ui/background-boxes";
import { ArrowRight, CheckCircle, Users, Lightbulb, FileText, Eye } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Services() {
  const services = [
    {
      title: "Educational Spaces",
      description:
        "Professional educational spaces services delivered with expertise, innovation, and attention to detail that defines Innovative Architecture Studio.",
      icon: <Lightbulb size={32} />,
      process: [
        "Consultation: Understand your requirements, budget, and timeline",
        "Concept Development: Create initial designs and options",
        "Design Development: Refine selected concept with details",
        "Documentation: Prepare construction drawings and specs",
        "Execution Support: Coordinate with contractors and supervise",
      ],
      idealFor: "Clients seeking professional educational spaces solutions",
    },
    {
      title: "Interior Architecture",
      description:
        "Professional interior architecture services delivered with expertise, innovation, and attention to detail that defines Innovative Architecture Studio.",
      icon: <Eye size={32} />,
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

  return (
    <main>
      {/* Hero Section with Background Boxes */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden bg-taupe">
        <div className="absolute inset-0 w-full h-full z-20 [mask-image:radial-gradient(transparent,white)] pointer-events-none" />
        <Boxes />
        <div className="container mx-auto px-4 md:px-6 relative z-30">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-sand-light">
              Comprehensive Architectural Services
            </h1>
            <p className="text-xl md:text-2xl font-body text-sand-light/90">
              From concept to completion, we deliver excellence at every stage
            </p>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <p className="text-lg font-body text-taupe/80 leading-relaxed">
              At Innovative Architecture Studio, we offer a complete range of architectural services tailored to meet diverse project requirements. With 15 years of experience and 129+ successful projects, our team delivers solutions that balance creativity, functionality, and sustainability.
            </p>
          </div>
        </div>
      </section>

      {/* Detailed Services */}
      <section className="py-20 md:py-32 bg-sand-light">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-6xl mx-auto space-y-20">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 md:p-12 shadow-lg border border-sand"
              >
                <div className="flex items-start gap-6 mb-6">
                  <div className="flex-shrink-0 w-16 h-16 bg-sand rounded-lg flex items-center justify-center text-taupe">
                    {service.icon}
                  </div>
                  <div>
                    <h2 className="text-3xl md:text-4xl font-heading font-bold text-taupe mb-4">
                      {service.title}
                    </h2>
                    <p className="text-lg font-body text-taupe/80 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
                  {/* What We Deliver */}
                  <div>
                    <h3 className="text-xl font-heading font-bold text-taupe mb-4">
                      What We Deliver
                    </h3>
                    <ul className="space-y-3">
                      {[
                        "Comprehensive design documentation",
                        "3D visualizations and renderings",
                        "Technical drawings and specifications",
                        "Project coordination and supervision",
                        "Post-completion support",
                      ].map((item, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <CheckCircle className="flex-shrink-0 text-sand mt-1" size={20} />
                          <span className="font-body text-taupe/80">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Our Process */}
                  <div>
                    <h3 className="text-xl font-heading font-bold text-taupe mb-4">
                      Our Process
                    </h3>
                    <ol className="space-y-3">
                      {service.process.map((step, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <span className="flex-shrink-0 w-6 h-6 bg-sand rounded-full flex items-center justify-center text-taupe font-bold text-sm">
                            {i + 1}
                          </span>
                          <span className="font-body text-taupe/80">{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>

                <div className="mt-8 p-6 bg-sand-light rounded-lg border border-sand">
                  <h4 className="font-heading font-bold text-taupe mb-2">Ideal For</h4>
                  <p className="font-body text-taupe/80">{service.idealFor}</p>
                </div>

                <div className="mt-8">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-taupe hover:bg-taupe-light transition-all duration-300 rounded-lg text-sand-light font-body font-bold"
                  >
                    Discuss Your {service.title} Project
                    <ArrowRight size={18} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-heading font-bold text-taupe mb-4">
                Our Approach
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {approach.map((item, index) => (
                <div
                  key={index}
                  className="p-8 rounded-lg bg-sand-light border border-sand hover:shadow-lg transition-all duration-300"
                >
                  <h3 className="text-2xl font-heading font-bold text-taupe mb-4">
                    {item.title}
                  </h3>
                  <p className="font-body text-taupe/80 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Project Statistics */}
      <section className="py-20 md:py-32 bg-taupe text-sand-light">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-center mb-12">
              Project Statistics
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { label: "Total Projects", value: "129+" },
                { label: "Residential", value: "51" },
                { label: "Commercial", value: "38" },
                { label: "Institutional", value: "25" },
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-4xl md:text-5xl font-heading font-bold text-sand mb-2">
                    {stat.value}
                  </div>
                  <div className="font-body opacity-90">{stat.label}</div>
                </div>
              ))}
            </div>
            <div className="text-center mt-8">
              <p className="text-xl font-body opacity-90">Total Area: 191,952 sq.ft</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-sand">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-taupe">
              Ready to Begin?
            </h2>
            <p className="text-lg md:text-xl font-body text-taupe/80">
              Tell us about your project and let's explore how we can help bring your vision to life.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-taupe hover:bg-taupe-light transition-all duration-300 rounded-lg text-sand-light font-body font-bold shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              Get a Free Consultation
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
