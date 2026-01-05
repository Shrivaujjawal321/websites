"use client";

import { Boxes } from "@/components/ui/background-boxes";
import Link from "next/link";
import { ArrowRight, CheckCircle2, FileText, Image, Wrench, HeadphonesIcon } from "lucide-react";

const services = [
  {
    title: "Interior Architecture",
    description:
      "Professional interior architecture services delivered with expertise, innovation, and attention to detail that defines Neha Agarwal Design & Build.",
    idealFor: "Clients wanting cohesive interior solutions for any space type",
  },
  {
    title: "Heritage Conservation",
    description:
      "Preserve architectural heritage while adapting historic structures for contemporary use and relevance.",
    idealFor: "Property owners of historic buildings and conservation bodies",
  },
  {
    title: "Hospitality Design",
    description:
      "Create memorable hospitality experiences through architecture that delights guests and drives business.",
    idealFor: "Clients seeking professional hospitality design solutions",
  },
  {
    title: "Commercial Spaces",
    description:
      "Create dynamic commercial environments that inspire productivity and reflect corporate values.",
    idealFor: "Businesses seeking functional, brand-aligned workspaces",
  },
];

const deliverables = [
  { icon: FileText, text: "Comprehensive design documentation" },
  { icon: Image, text: "3D visualizations and renderings" },
  { icon: FileText, text: "Technical drawings and specifications" },
  { icon: Wrench, text: "Project coordination and supervision" },
  { icon: HeadphonesIcon, text: "Post-completion support" },
];

const process = [
  {
    step: "1",
    title: "Consultation",
    description: "Understand your requirements, budget, and timeline",
  },
  {
    step: "2",
    title: "Concept Development",
    description: "Create initial designs and options",
  },
  {
    step: "3",
    title: "Design Development",
    description: "Refine selected concept with details",
  },
  {
    step: "4",
    title: "Documentation",
    description: "Prepare construction drawings and specs",
  },
  {
    step: "5",
    title: "Execution Support",
    description: "Coordinate with contractors and supervise",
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

export default function Services() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-dark via-dark-800 to-dark">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <h1 className="font-heading text-4xl md:text-6xl text-marigold mb-6">
            Comprehensive Architectural Services
          </h1>
          <p className="font-body text-xl text-saffron max-w-2xl mx-auto">
            From concept to completion, we deliver excellence at every stage
          </p>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-dark-900">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <p className="font-body text-lg text-neutral-200 leading-relaxed text-center">
            At Neha Agarwal Design & Build, we offer a complete range of
            architectural services tailored to meet diverse project requirements.
            With 20 years of experience and 124+ successful projects, our team
            delivers solutions that balance creativity, functionality, and
            sustainability.
          </p>
        </div>
      </section>

      {/* Services with Background Boxes */}
      <section className="relative w-full overflow-hidden bg-dark py-20">
        <div className="absolute inset-0 w-full h-full bg-dark z-20 [mask-image:radial-gradient(transparent,white)] pointer-events-none" />
        <Boxes />
        <div className="relative z-30 max-w-7xl mx-auto px-6 lg:px-8">
          <div className="space-y-16">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-dark-900/80 backdrop-blur-sm border border-marigold/20 rounded-lg p-8 hover:border-marigold/50 transition-all"
              >
                <h2 className="font-heading text-3xl text-marigold mb-4">
                  {service.title}
                </h2>
                <p className="font-body text-lg text-neutral-200 mb-6">
                  {service.description}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
                  <div>
                    <h3 className="font-heading text-lg text-saffron mb-4">
                      What We Deliver
                    </h3>
                    <ul className="space-y-2">
                      {deliverables.map((item, idx) => {
                        const Icon = item.icon;
                        return (
                          <li
                            key={idx}
                            className="flex items-center gap-2 font-body text-neutral-300"
                          >
                            <Icon className="h-4 w-4 text-marigold flex-shrink-0" />
                            {item.text}
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-heading text-lg text-saffron mb-4">
                      Our Process
                    </h3>
                    <ol className="space-y-2">
                      {process.map((step, idx) => (
                        <li
                          key={idx}
                          className="font-body text-neutral-300 text-sm"
                        >
                          <span className="font-semibold text-marigold">
                            {step.step}.
                          </span>{" "}
                          <span className="font-semibold">{step.title}:</span>{" "}
                          {step.description}
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>

                <div className="bg-dark/50 border border-marigold/10 rounded p-4">
                  <p className="font-body text-sm text-neutral-300">
                    <span className="font-semibold text-saffron">
                      Ideal For:
                    </span>{" "}
                    {service.idealFor}
                  </p>
                </div>

                <div className="mt-6">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-marigold hover:bg-marigold-600 transition duration-200 rounded-lg text-dark font-semibold"
                  >
                    Discuss Your {service.title} Project
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-20 bg-dark-900">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 className="font-heading text-3xl md:text-4xl text-marigold mb-12 text-center">
            Our Approach
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {approach.map((item, index) => (
              <div
                key={index}
                className="bg-dark border border-marigold/20 rounded-lg p-6"
              >
                <h3 className="font-heading text-xl text-saffron mb-3">
                  {item.title}
                </h3>
                <p className="font-body text-neutral-300">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Statistics */}
      <section className="py-20 bg-dark">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 className="font-heading text-3xl md:text-4xl text-marigold mb-12 text-center">
            Project Statistics
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: "Total Projects", value: "124+" },
              { label: "Residential", value: "49" },
              { label: "Commercial", value: "37" },
              { label: "Institutional", value: "24" },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="font-heading text-4xl md:text-5xl text-marigold mb-2">
                  {stat.value}
                </div>
                <div className="font-body text-neutral-400">{stat.label}</div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <p className="font-body text-xl text-saffron">
              Total Area: 160,492 sq.ft
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-marigold via-saffron to-marigold">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl md:text-4xl text-dark mb-6">
            Ready to Begin?
          </h2>
          <p className="font-body text-lg text-dark-800 mb-8">
            Tell us about your project and let&apos;s explore how we can help
            bring your vision to life.
          </p>
          <Link
            href="/contact"
            className="inline-block px-8 py-4 bg-dark hover:bg-dark-800 transition duration-200 rounded-lg text-marigold font-semibold shadow-xl"
          >
            Get a Free Consultation
          </Link>
        </div>
      </section>
    </>
  );
}
