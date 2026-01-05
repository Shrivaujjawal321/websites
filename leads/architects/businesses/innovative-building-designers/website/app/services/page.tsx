"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Check, Leaf, Heart, Building, Home } from "lucide-react";

const services = [
  {
    title: "Sustainable Architecture",
    icon: <Leaf className="w-12 h-12" />,
    description: "Build responsibly with green design principles that reduce environmental impact while maximizing efficiency.",
    idealFor: "Organizations committed to environmental responsibility",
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
  },
  {
    title: "Healthcare Architecture",
    icon: <Heart className="w-12 h-12" />,
    description: "Professional healthcare architecture services delivered with expertise, innovation, and attention to detail that defines Innovative Building Designers.",
    idealFor: "Clients seeking professional healthcare architecture solutions",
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
  },
  {
    title: "Heritage Conservation",
    icon: <Building className="w-12 h-12" />,
    description: "Preserve architectural heritage while adapting historic structures for contemporary use and relevance.",
    idealFor: "Property owners of historic buildings and conservation bodies",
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
  },
  {
    title: "Residential Design",
    icon: <Home className="w-12 h-12" />,
    description: "Transform your living spaces with thoughtful residential architecture that balances aesthetics, functionality, and your unique lifestyle needs.",
    idealFor: "Homeowners, developers, and investors looking for bespoke living spaces",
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
  },
];

export default function Services() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-cerise-50 to-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold font-heading text-cherry-700 mb-6">
              Our Services
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 font-body mb-8">
              From concept to completion, we deliver excellence at every stage
            </p>
            <p className="text-lg text-gray-600 font-body">
              At Innovative Building Designers, we offer a complete range of architectural services tailored to meet diverse project requirements. With 15 years of experience and 147+ successful projects, our team delivers solutions that balance creativity, functionality, and sustainability.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Detail */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="space-y-20">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="bg-white rounded-3xl shadow-xl overflow-hidden border border-cerise-100"
              >
                <div className="grid md:grid-cols-2 gap-8">
                  {/* Left Column - Service Info */}
                  <div className="p-8 md:p-12 bg-gradient-to-br from-cerise-50 to-cherry-50">
                    <div className="text-cerise-600 mb-4">{service.icon}</div>
                    <h3 className="text-3xl md:text-4xl font-bold font-heading text-cherry-700 mb-4">
                      {service.title}
                    </h3>
                    <p className="text-lg text-gray-700 font-body mb-6">
                      {service.description}
                    </p>
                    <div className="bg-white/70 rounded-xl p-6 mb-6">
                      <h4 className="font-semibold text-lg font-heading text-cherry-700 mb-2">
                        Ideal For
                      </h4>
                      <p className="text-gray-700 font-body">{service.idealFor}</p>
                    </div>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 bg-cerise-600 text-white px-6 py-3 rounded-full font-semibold font-body hover:bg-cherry-700 transition-all"
                    >
                      Discuss Your {service.title} Project
                      <ArrowRight size={18} />
                    </Link>
                  </div>

                  {/* Right Column - Details */}
                  <div className="p-8 md:p-12">
                    <div className="mb-8">
                      <h4 className="text-2xl font-bold font-heading text-cherry-700 mb-4">
                        What We Deliver
                      </h4>
                      <ul className="space-y-3">
                        {service.deliverables.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <Check className="w-5 h-5 text-cerise-600 flex-shrink-0 mt-1" />
                            <span className="text-gray-700 font-body">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-2xl font-bold font-heading text-cherry-700 mb-4">
                        Our Process
                      </h4>
                      <ol className="space-y-3">
                        {service.process.map((step, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <span className="w-6 h-6 bg-cerise-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                              {idx + 1}
                            </span>
                            <span className="text-gray-700 font-body pt-0.5">{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-20 bg-cerise-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold font-heading text-cherry-700 mb-12 text-center">
              Our Approach
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              {[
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
              ].map((approach, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white p-6 rounded-xl shadow-lg border border-cerise-100"
                >
                  <h3 className="text-xl font-bold font-heading text-cherry-700 mb-3">
                    {approach.title}
                  </h3>
                  <p className="text-gray-700 font-body">{approach.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Project Statistics */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold font-heading text-cherry-700 mb-12 text-center">
              Project Statistics
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
              {[
                { number: "147+", label: "Total Projects" },
                { number: "58", label: "Residential" },
                { number: "44", label: "Commercial" },
                { number: "29", label: "Institutional" },
                { number: "306,776", label: "Total Area (sq.ft)" },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="text-4xl md:text-5xl font-bold font-heading text-cerise-600 mb-2">
                    {stat.number}
                  </div>
                  <div className="text-gray-600 font-body">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-cerise-600 to-cherry-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold font-heading mb-4">
              Ready to Begin?
            </h2>
            <p className="text-xl font-body mb-8 max-w-2xl mx-auto">
              Tell us about your project and let's explore how we can help bring your vision to life.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-white text-cerise-600 px-8 py-4 rounded-full font-semibold font-body text-lg hover:bg-cerise-50 transition-all shadow-lg hover:shadow-xl"
            >
              Get a Free Consultation
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
