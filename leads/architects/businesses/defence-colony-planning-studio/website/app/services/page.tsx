"use client";

import { motion } from "framer-motion";
import { Building2, Trees, Landmark, CheckCircle2, Users, Target, Lightbulb, Shield, ArrowRight } from "lucide-react";
import Link from "next/link";

const services = [
  {
    icon: Building2,
    title: "Interior Architecture",
    description: "Professional interior architecture services delivered with expertise, innovation, and attention to detail that defines Defence Colony Planning Studio.",
    deliverables: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Technical drawings and specifications",
      "Project coordination and supervision",
      "Post-completion support",
    ],
    process: [
      { step: "Consultation", detail: "Understand your requirements, budget, and timeline" },
      { step: "Concept Development", detail: "Create initial designs and options" },
      { step: "Design Development", detail: "Refine selected concept with details" },
      { step: "Documentation", detail: "Prepare construction drawings and specs" },
      { step: "Execution Support", detail: "Coordinate with contractors and supervise" },
    ],
    idealFor: "Clients wanting cohesive interior solutions for any space type",
  },
  {
    icon: Trees,
    title: "Landscape Architecture",
    description: "Design outdoor spaces that harmonize with architecture and enhance the natural environment.",
    deliverables: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Technical drawings and specifications",
      "Project coordination and supervision",
      "Post-completion support",
    ],
    process: [
      { step: "Consultation", detail: "Understand your requirements, budget, and timeline" },
      { step: "Concept Development", detail: "Create initial designs and options" },
      { step: "Design Development", detail: "Refine selected concept with details" },
      { step: "Documentation", detail: "Prepare construction drawings and specs" },
      { step: "Execution Support", detail: "Coordinate with contractors and supervise" },
    ],
    idealFor: "Clients seeking professional landscape architecture solutions",
  },
  {
    icon: Landmark,
    title: "Heritage Conservation",
    description: "Preserve architectural heritage while adapting historic structures for contemporary use and relevance.",
    deliverables: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Technical drawings and specifications",
      "Project coordination and supervision",
      "Post-completion support",
    ],
    process: [
      { step: "Consultation", detail: "Understand your requirements, budget, and timeline" },
      { step: "Concept Development", detail: "Create initial designs and options" },
      { step: "Design Development", detail: "Refine selected concept with details" },
      { step: "Documentation", detail: "Prepare construction drawings and specs" },
      { step: "Execution Support", detail: "Coordinate with contractors and supervise" },
    ],
    idealFor: "Property owners of historic buildings and conservation bodies",
  },
];

const approach = [
  {
    icon: Users,
    title: "Client-Centric Design",
    description: "Every project begins with listening. We invest time understanding your needs, preferences, and constraints to deliver solutions that truly work for you.",
  },
  {
    icon: Target,
    title: "Technical Excellence",
    description: "Our team combines creative vision with technical rigor, ensuring designs that are both inspiring and buildable within budget and timeline.",
  },
  {
    icon: Lightbulb,
    title: "Collaborative Process",
    description: "We believe in transparent communication and collaborative decision-making throughout the project lifecycle.",
  },
  {
    icon: Shield,
    title: "Quality Assurance",
    description: "Rigorous quality checks at every stage ensure the final outcome matches our exacting standards and your expectations.",
  },
];

const stats = [
  { number: "67+", label: "Total Projects" },
  { number: "26", label: "Residential Projects" },
  { number: "20", label: "Commercial Projects" },
  { number: "13", label: "Institutional Projects" },
];

export default function Services() {
  return (
    <div className="w-full pt-16">
      {/* Hero Section */}
      <section className="relative py-20 bg-primary text-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-700 to-primary-900"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Comprehensive Architectural Services
            </h1>
            <p className="text-xl text-primary-100 max-w-2xl mx-auto font-body">
              From concept to completion, we deliver excellence at every stage
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-lg text-gray-700 font-body leading-relaxed">
              At Defence Colony Planning Studio, we offer a complete range of architectural services
              tailored to meet diverse project requirements. With 15 years of experience and 67+
              successful projects, our team delivers solutions that balance creativity, functionality,
              and sustainability.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Detailed Services */}
      {services.map((service, serviceIndex) => (
        <section
          key={serviceIndex}
          className={serviceIndex % 2 === 0 ? "py-20 bg-gray-50" : "py-20 bg-white"}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-4 mb-8">
                <service.icon className="w-12 h-12 text-primary" />
                <h2 className="text-4xl font-bold text-gray-900">{service.title}</h2>
              </div>

              <p className="text-lg text-gray-700 font-body mb-12 max-w-4xl">
                {service.description}
              </p>

              <div className="grid lg:grid-cols-2 gap-12">
                {/* What We Deliver */}
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">What We Deliver</h3>
                  <ul className="space-y-3">
                    {service.deliverables.map((item, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700 font-body">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Our Process */}
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">Our Process</h3>
                  <div className="space-y-4">
                    {service.process.map((step, index) => (
                      <div key={index} className="flex gap-4">
                        <div className="flex items-center justify-center w-8 h-8 bg-primary text-white rounded-full flex-shrink-0 font-bold">
                          {index + 1}
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-900">{step.step}</h4>
                          <p className="text-gray-600 font-body text-sm">{step.detail}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 p-6 bg-primary-50 rounded-lg">
                <p className="text-gray-700 font-body">
                  <span className="font-bold">Ideal For:</span> {service.idealFor}
                </p>
              </div>

              <div className="mt-8 text-center">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-md hover:bg-primary-700 transition-colors font-body font-semibold group"
                >
                  Discuss Your {service.title} Project
                  <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      ))}

      {/* Our Approach */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our Approach
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {approach.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-8 bg-gray-50 rounded-lg"
              >
                <item.icon className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600 font-body">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Statistics */}
      <section className="py-16 bg-primary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Project Statistics
            </h2>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-body">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Begin?
            </h2>
            <p className="text-xl text-primary-100 mb-8 font-body">
              Tell us about your project and let's explore how we can help bring your vision to life.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary rounded-md hover:bg-primary-50 transition-all duration-200 font-body font-semibold shadow-lg hover:shadow-xl group"
            >
              Get a Free Consultation
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
