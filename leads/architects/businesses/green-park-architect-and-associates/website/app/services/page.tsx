"use client";

import { motion } from "framer-motion";
import { Building2, Home, Heart, GraduationCap, ArrowRight, CheckCircle } from "lucide-react";
import Link from "next/link";

const services = [
  {
    title: "Heritage Conservation",
    description: "Preserve architectural heritage while adapting historic structures for contemporary use and relevance.",
    icon: Building2,
    features: [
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
    idealFor: "Property owners of historic buildings and conservation bodies",
  },
  {
    title: "Residential Design",
    description: "Transform your living spaces with thoughtful residential architecture that balances aesthetics, functionality, and your unique lifestyle needs.",
    icon: Home,
    features: [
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
    title: "Healthcare Architecture",
    description: "Professional healthcare architecture services delivered with expertise, innovation, and attention to detail that defines Green Park Architect & Associates.",
    icon: Heart,
    features: [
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
    idealFor: "Clients seeking professional healthcare architecture solutions",
  },
  {
    title: "Educational Spaces",
    description: "Professional educational spaces services delivered with expertise, innovation, and attention to detail that defines Green Park Architect & Associates.",
    icon: GraduationCap,
    features: [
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
  { label: "Total Projects", value: "148+" },
  { label: "Residential", value: "59" },
  { label: "Commercial", value: "44" },
  { label: "Institutional", value: "29" },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-primary to-forest text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6 font-montserrat">
              Comprehensive Architectural Services
            </h1>
            <p className="text-xl text-white/90 font-source">
              From concept to completion, we deliver excellence at every stage
            </p>
          </motion.div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-lg text-gray-700 text-center font-source leading-relaxed"
          >
            At Green Park Architect & Associates, we offer a complete range of architectural services
            tailored to meet diverse project requirements. With 17 years of experience and 148+ successful
            projects, our team delivers solutions that balance creativity, functionality, and sustainability.
          </motion.p>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-primary-light">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="space-y-20">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden"
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                  <div className="p-8 lg:p-12">
                    <service.icon className="h-12 w-12 text-primary mb-6" />
                    <h2 className="text-3xl font-bold text-gray-900 mb-4 font-montserrat">
                      {service.title}
                    </h2>
                    <p className="text-gray-600 mb-6 font-source leading-relaxed">
                      {service.description}
                    </p>

                    <h3 className="text-xl font-semibold text-gray-900 mb-4 font-montserrat">
                      What We Deliver
                    </h3>
                    <ul className="space-y-2 mb-6">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-gray-600 font-source">
                          <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-semibold font-source"
                    >
                      Discuss Your {service.title} Project
                      <ArrowRight className="h-5 w-5" />
                    </Link>
                  </div>

                  <div className="bg-gradient-to-br from-primary to-forest text-white p-8 lg:p-12">
                    <h3 className="text-2xl font-semibold mb-6 font-montserrat">Our Process</h3>
                    <ol className="space-y-4 mb-8">
                      {service.process.map((step, idx) => (
                        <li key={idx} className="flex gap-4 font-source">
                          <span className="flex-shrink-0 w-8 h-8 bg-white/20 rounded-full flex items-center justify-center font-bold">
                            {idx + 1}
                          </span>
                          <span className="pt-1">{step}</span>
                        </li>
                      ))}
                    </ol>

                    <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg">
                      <h4 className="text-lg font-semibold mb-2 font-montserrat">Ideal For</h4>
                      <p className="text-white/90 font-source">{service.idealFor}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4 font-montserrat">
              Our Approach
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {approaches.map((approach, index) => (
              <motion.div
                key={approach.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-primary-light p-8 rounded-lg"
              >
                <h3 className="text-2xl font-semibold text-primary mb-4 font-montserrat">
                  {approach.title}
                </h3>
                <p className="text-gray-700 font-source leading-relaxed">
                  {approach.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Statistics */}
      <section className="py-20 bg-gradient-to-br from-primary to-forest text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4 font-montserrat">
              Project Statistics
            </h2>
            <p className="text-white/90 font-source">Total Area: 165,004 sq.ft</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-5xl md:text-6xl font-bold mb-2 font-montserrat">
                  {stat.value}
                </div>
                <div className="text-white/80 font-source">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6 font-montserrat">
              Ready to Begin?
            </h2>
            <p className="text-lg text-gray-600 mb-8 font-source">
              Tell us about your project and let's explore how we can help bring your vision to life.
            </p>
            <Link
              href="/contact"
              className="inline-block px-8 py-4 bg-primary text-white hover:bg-primary/90 transition duration-300 rounded-md font-semibold text-lg shadow-lg font-source"
            >
              Get a Free Consultation
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
