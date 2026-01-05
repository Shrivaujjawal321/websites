"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Target, Lightbulb, CheckCircle, Home, Building2, School } from "lucide-react";

export default function ServicesPage() {
  const services = [
    {
      icon: Target,
      title: "Sustainable Architecture",
      description:
        "Build responsibly with green design principles that reduce environmental impact while maximizing efficiency.",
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
      idealFor: "Organizations committed to environmental responsibility",
    },
    {
      icon: Lightbulb,
      title: "Hospitality Design",
      description:
        "Create memorable hospitality experiences through architecture that delights guests and drives business.",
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
      idealFor: "Clients seeking professional hospitality design solutions",
    },
  ];

  const stats = [
    { icon: Home, label: "Residential", value: "18", description: "projects" },
    { icon: Building2, label: "Commercial", value: "14", description: "projects" },
    { icon: School, label: "Institutional", value: "9", description: "projects" },
    { icon: Target, label: "Total Area", value: "191739", description: "sq.ft" },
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
    <main className="min-h-screen pt-20">
      {/* Hero */}
      <section className="py-20 bg-gradient-to-br from-mauve-900 via-mauve-800 to-mauve-900 text-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-heading font-bold text-mauve-50 mb-6">
              Our Services
            </h1>
            <p className="text-xl md:text-2xl text-mauve-200 max-w-3xl mx-auto">
              From concept to completion, we deliver excellence at every stage
            </p>
          </motion.div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <p className="text-lg text-mauve-700 leading-relaxed">
              At Contemporary Planning Consultants, we offer a complete range of architectural services tailored to meet diverse project requirements. With 24 years of experience and 47+ successful projects, our team delivers solutions that balance creativity, functionality, and sustainability.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Detail */}
      {services.map((service, index) => (
        <section
          key={index}
          className={`py-20 ${index % 2 === 0 ? "bg-mauve-50" : "bg-white"}`}
        >
          <div className="container mx-auto px-4 md:px-6 max-w-6xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12 text-center"
            >
              <service.icon className="w-16 h-16 text-mauve-700 mx-auto mb-6" />
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-mauve-900 mb-6">
                {service.title}
              </h2>
              <p className="text-xl text-mauve-700 max-w-3xl mx-auto">
                {service.description}
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* What We Deliver */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-lg p-8 shadow-md"
              >
                <h3 className="text-2xl font-heading font-semibold text-mauve-900 mb-6">
                  What We Deliver
                </h3>
                <ul className="space-y-4">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-mauve-600 mt-1 flex-shrink-0" />
                      <span className="text-mauve-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Our Process */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-lg p-8 shadow-md"
              >
                <h3 className="text-2xl font-heading font-semibold text-mauve-900 mb-6">
                  Our Process
                </h3>
                <ol className="space-y-4">
                  {service.process.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="flex-shrink-0 w-8 h-8 bg-mauve-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                        {idx + 1}
                      </span>
                      <span className="text-mauve-700 mt-1">{step}</span>
                    </li>
                  ))}
                </ol>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-12 text-center"
            >
              <div className="bg-mauve-900 text-white rounded-lg p-8 inline-block">
                <h4 className="text-xl font-heading font-semibold mb-2">
                  Ideal For
                </h4>
                <p className="text-mauve-200">{service.idealFor}</p>
              </div>
              <div className="mt-8">
                <Link href="/contact/">
                  <Button size="lg" className="bg-mauve-800 hover:bg-mauve-900">
                    Discuss Your {service.title} Project
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      ))}

      {/* Our Approach */}
      <section className="py-20 bg-mauve-900 text-white">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-mauve-50 mb-4">
              Our Approach
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {approach.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-mauve-800 rounded-lg p-8"
              >
                <h3 className="text-2xl font-heading font-semibold text-mauve-50 mb-4">
                  {item.title}
                </h3>
                <p className="text-mauve-200">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Statistics */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-mauve-900 mb-4">
              Project Statistics
            </h2>
            <p className="text-xl text-mauve-600">
              47+ projects delivered with excellence
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center bg-mauve-50 rounded-lg p-8"
              >
                <stat.icon className="w-12 h-12 text-mauve-700 mx-auto mb-4" />
                <div className="text-4xl font-heading font-bold text-mauve-900 mb-2">
                  {stat.value}
                </div>
                <div className="text-mauve-700 font-semibold mb-1">{stat.label}</div>
                <div className="text-mauve-600 text-sm">{stat.description}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-mauve-100">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-mauve-900 mb-6">
              Ready to Begin?
            </h2>
            <p className="text-xl text-mauve-700 mb-10 max-w-2xl mx-auto">
              Tell us about your project and let's explore how we can help bring your vision to life.
            </p>
            <Link href="/contact/">
              <Button size="lg" className="text-lg px-10 py-6 bg-mauve-800 hover:bg-mauve-900">
                Get a Free Consultation
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
