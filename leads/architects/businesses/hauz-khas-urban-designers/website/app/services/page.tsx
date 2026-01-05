"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Building2, Trees, GraduationCap, CheckCircle, ArrowRight } from "lucide-react";

const services = [
  {
    title: "Residential Design",
    description: "Transform your living spaces with thoughtful residential architecture that balances aesthetics, functionality, and your unique lifestyle needs.",
    icon: Building2,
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
    title: "Landscape Architecture",
    description: "Design outdoor spaces that harmonize with architecture and enhance the natural environment.",
    icon: Trees,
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
    idealFor: "Clients seeking professional landscape architecture solutions",
  },
  {
    title: "Educational Spaces",
    description: "Professional educational spaces services delivered with expertise, innovation, and attention to detail that defines Hauz Khas Urban Designers.",
    icon: GraduationCap,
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

export default function ServicesPage() {
  return (
    <main className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-burgundy-900 text-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="font-heading text-4xl md:text-6xl font-bold mb-6">
              Our Services
            </h1>
            <p className="font-body text-xl text-white/90">
              From concept to completion, we deliver excellence at every stage
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16 bg-light">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center mb-12"
          >
            <p className="font-body text-lg text-burgundy-800/90 leading-relaxed">
              At Hauz Khas Urban Designers, we offer a complete range of architectural services tailored to meet diverse project requirements. With 22 years of experience and 101+ successful projects, our team delivers solutions that balance creativity, functionality, and sustainability.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Detailed Services */}
      {services.map((service, index) => (
        <section
          key={service.title}
          className={`py-20 ${index % 2 === 0 ? "bg-white" : "bg-light"}`}
        >
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-5xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="mb-12"
              >
                <div className="flex items-center mb-4">
                  <service.icon className="w-12 h-12 text-burgundy-900 mr-4" />
                  <h2 className="font-heading text-3xl md:text-4xl font-bold text-burgundy-900">
                    {service.title}
                  </h2>
                </div>
                <p className="font-body text-lg text-burgundy-800/90 leading-relaxed">
                  {service.description}
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                {/* What We Deliver */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white p-6 rounded-lg shadow-md"
                >
                  <h3 className="font-heading text-xl font-bold text-burgundy-900 mb-4">
                    What We Deliver
                  </h3>
                  <ul className="space-y-3">
                    {service.deliverables.map((item, idx) => (
                      <li key={idx} className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-burgundy-900 mr-2 mt-0.5 flex-shrink-0" />
                        <span className="font-body text-burgundy-800/90">{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>

                {/* Our Process */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  viewport={{ once: true }}
                  className="bg-white p-6 rounded-lg shadow-md"
                >
                  <h3 className="font-heading text-xl font-bold text-burgundy-900 mb-4">
                    Our Process
                  </h3>
                  <ol className="space-y-3">
                    {service.process.map((step, idx) => (
                      <li key={idx} className="flex items-start">
                        <span className="font-heading text-burgundy-900 font-bold mr-2">
                          {idx + 1}.
                        </span>
                        <span className="font-body text-burgundy-800/90">{step}</span>
                      </li>
                    ))}
                  </ol>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
                className="bg-burgundy-900 text-white p-6 rounded-lg"
              >
                <h3 className="font-heading text-xl font-bold mb-2">Ideal For</h3>
                <p className="font-body text-white/90 mb-4">{service.idealFor}</p>
                <Link
                  href="/contact"
                  className="inline-flex items-center font-body font-semibold hover:text-white/80 transition-colors"
                >
                  Discuss Your {service.title} Project
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </motion.div>
            </div>
          </div>
        </section>
      ))}

      {/* Our Approach */}
      <section className="py-20 bg-burgundy-900 text-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-3xl md:text-5xl font-bold mb-4">
              Our Approach
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {[
              {
                title: "Client-Centric Design",
                description: "Every project begins with listening. We invest time understanding your needs, preferences, and constraints.",
              },
              {
                title: "Technical Excellence",
                description: "Our team combines creative vision with technical rigor, ensuring designs are both inspiring and buildable.",
              },
              {
                title: "Collaborative Process",
                description: "We believe in transparent communication and collaborative decision-making throughout the project.",
              },
              {
                title: "Quality Assurance",
                description: "Rigorous quality checks at every stage ensure the final outcome matches our standards.",
              },
            ].map((approach, index) => (
              <motion.div
                key={approach.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <h3 className="font-heading text-xl font-bold mb-3">
                  {approach.title}
                </h3>
                <p className="font-body text-white/90">
                  {approach.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Statistics */}
      <section className="py-20 bg-light">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-burgundy-900 mb-4">
              Project Statistics
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 max-w-4xl mx-auto">
            {[
              { label: "Total Projects", value: "101+" },
              { label: "Residential", value: "40" },
              { label: "Commercial", value: "30" },
              { label: "Institutional", value: "20" },
              { label: "Total Area", value: "93,128 sq.ft" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-lg shadow-md text-center"
              >
                <div className="font-heading text-3xl font-bold text-burgundy-900 mb-2">
                  {stat.value}
                </div>
                <div className="font-body text-burgundy-800/80 text-sm">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-burgundy-900 text-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-3xl md:text-5xl font-bold mb-4">
              Ready to Begin?
            </h2>
            <p className="font-body text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Tell us about your project and let&apos;s explore how we can help bring your vision to life.
            </p>
            <Link
              href="/contact"
              className="inline-block px-8 py-4 bg-light text-burgundy-900 font-semibold rounded-lg hover:bg-light-hover transition duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              Get a Free Consultation
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
