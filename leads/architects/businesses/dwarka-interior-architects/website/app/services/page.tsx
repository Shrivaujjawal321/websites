"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CanvasRevealEffect } from "@/components/ui/canvas-reveal-effect";
import { Building2, Leaf, Map } from "lucide-react";

const services = [
  {
    title: "Interior Architecture",
    description:
      "Professional interior architecture services delivered with expertise, innovation, and attention to detail that defines Dwarka Interior Architects.",
    icon: Building2,
    color: [[128, 128, 0]],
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
  {
    title: "Sustainable Architecture",
    description:
      "Build responsibly with green design principles that reduce environmental impact while maximizing efficiency.",
    icon: Leaf,
    color: [[107, 142, 35]],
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
    title: "Urban Planning",
    description:
      "Shape communities through strategic urban design that promotes livability, connectivity, and sustainable growth.",
    icon: Map,
    color: [[195, 176, 145]],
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
];

function ServiceCard({
  title,
  icon: Icon,
  color,
}: {
  title: string;
  icon: any;
  color: number[][];
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="border-2 border-olive/20 group/canvas-card flex items-center justify-center max-w-sm w-full mx-auto p-4 relative h-[30rem] bg-beige hover:border-olive/40 transition-colors"
    >
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="h-full w-full absolute inset-0"
          >
            <CanvasRevealEffect
              animationSpeed={3}
              containerClassName="bg-olive/10"
              colors={color}
              dotSize={2}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-20">
        <div className="text-center group-hover/canvas-card:-translate-y-4 group-hover/canvas-card:opacity-0 transition duration-200 w-full mx-auto flex items-center justify-center">
          <Icon className="w-16 h-16 text-olive" />
        </div>
        <h2 className="text-olive text-2xl opacity-0 group-hover/canvas-card:opacity-100 relative z-10 mt-4 font-libre font-bold text-center group-hover/canvas-card:-translate-y-2 transition duration-200">
          {title}
        </h2>
      </div>
    </div>
  );
}

export default function ServicesPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-khaki/30 to-beige">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-libre text-4xl md:text-5xl lg:text-6xl font-bold text-olive mb-6">
            Comprehensive Architectural Services
          </h1>
          <p className="font-rubik text-lg md:text-xl text-olive/80 max-w-3xl mx-auto">
            From concept to completion, we deliver excellence at every stage
          </p>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16 bg-beige">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="font-rubik text-olive/80 text-lg leading-relaxed text-center">
            At Dwarka Interior Architects, we offer a complete range of architectural services
            tailored to meet diverse project requirements. With 9 years of experience and 45+
            successful projects, our team delivers solutions that balance creativity, functionality,
            and sustainability.
          </p>
        </div>
      </section>

      {/* Interactive Service Cards */}
      <section className="py-20 bg-khaki/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-center gap-8 w-full">
            {services.map((service, index) => (
              <ServiceCard
                key={index}
                title={service.title}
                icon={service.icon}
                color={service.color}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Services */}
      <section className="py-20 bg-beige">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {services.map((service, index) => (
              <div key={index} className="space-y-8">
                <div className="text-center">
                  <h2 className="font-libre text-3xl md:text-4xl font-bold text-olive mb-4">
                    {service.title}
                  </h2>
                  <p className="font-rubik text-olive/80 text-lg max-w-3xl mx-auto">
                    {service.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="bg-white rounded-lg p-6 shadow-sm">
                    <h3 className="font-libre text-xl font-bold text-olive mb-4">
                      What We Deliver
                    </h3>
                    <ul className="space-y-2 font-rubik text-olive/70">
                      {service.deliverables.map((item, i) => (
                        <li key={i} className="flex items-start">
                          <span className="text-olive mr-2">•</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-white rounded-lg p-6 shadow-sm">
                    <h3 className="font-libre text-xl font-bold text-olive mb-4">Our Process</h3>
                    <ol className="space-y-2 font-rubik text-olive/70">
                      {service.process.map((step, i) => (
                        <li key={i} className="text-sm">
                          {i + 1}. {step}
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div className="bg-white rounded-lg p-6 shadow-sm flex flex-col justify-between">
                    <div>
                      <h3 className="font-libre text-xl font-bold text-olive mb-4">Ideal For</h3>
                      <p className="font-rubik text-olive/70">{service.idealFor}</p>
                    </div>
                    <Link
                      href="/contact"
                      className="inline-block mt-6 px-6 py-2 bg-olive text-beige hover:bg-olive/90 transition duration-200 rounded-md font-rubik font-medium text-center"
                    >
                      Discuss Your {service.title} Project
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-20 bg-olive text-beige">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-libre text-3xl md:text-4xl font-bold text-center mb-16">
            Our Approach
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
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
            ].map((approach, index) => (
              <div key={index} className="space-y-3">
                <h3 className="font-libre text-xl font-bold">{approach.title}</h3>
                <p className="font-rubik text-beige/80">{approach.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Statistics */}
      <section className="py-20 bg-khaki/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-libre text-3xl md:text-4xl font-bold text-center text-olive mb-12">
            Project Statistics
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
            {[
              { label: "Total Projects", value: "45+" },
              { label: "Residential", value: "18" },
              { label: "Commercial", value: "13" },
              { label: "Institutional", value: "9" },
              { label: "Total Area", value: "223,790 sq.ft" },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="font-libre text-4xl font-bold text-olive mb-2">{stat.value}</div>
                <div className="font-rubik text-olive/70">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-beige">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-libre text-3xl md:text-4xl font-bold text-olive mb-4">
            Ready to Begin?
          </h2>
          <p className="font-rubik text-olive/80 text-lg mb-8">
            Tell us about your project and let's explore how we can help bring your vision to life.
          </p>
          <Link
            href="/contact"
            className="inline-block px-8 py-3 bg-olive text-beige hover:bg-olive/90 transition duration-200 rounded-md font-rubik font-medium"
          >
            Get a Free Consultation
          </Link>
        </div>
      </section>
    </>
  );
}
