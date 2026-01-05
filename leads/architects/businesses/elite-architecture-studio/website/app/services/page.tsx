"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Building2, Trees, Hotel, Landmark, ArrowRight, CheckCircle2 } from "lucide-react";

const services = [
  {
    icon: Building2,
    title: "Commercial Spaces",
    description: "Create dynamic commercial environments that inspire productivity and reflect corporate values.",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80",
    deliverables: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Technical drawings and specifications",
      "Project coordination and supervision",
      "Post-completion support",
    ],
    process: [
      { step: "Consultation", desc: "Understand your requirements, budget, and timeline" },
      { step: "Concept Development", desc: "Create initial designs and options" },
      { step: "Design Development", desc: "Refine selected concept with details" },
      { step: "Documentation", desc: "Prepare construction drawings and specs" },
      { step: "Execution Support", desc: "Coordinate with contractors and supervise" },
    ],
    idealFor: "Businesses seeking functional, brand-aligned workspaces",
  },
  {
    icon: Trees,
    title: "Landscape Architecture",
    description: "Design outdoor spaces that harmonize with architecture and enhance the natural environment.",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80",
    deliverables: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Technical drawings and specifications",
      "Project coordination and supervision",
      "Post-completion support",
    ],
    process: [
      { step: "Consultation", desc: "Understand your requirements, budget, and timeline" },
      { step: "Concept Development", desc: "Create initial designs and options" },
      { step: "Design Development", desc: "Refine selected concept with details" },
      { step: "Documentation", desc: "Prepare construction drawings and specs" },
      { step: "Execution Support", desc: "Coordinate with contractors and supervise" },
    ],
    idealFor: "Clients seeking professional landscape architecture solutions",
  },
  {
    icon: Hotel,
    title: "Hospitality Design",
    description: "Create memorable hospitality experiences through architecture that delights guests and drives business.",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=80",
    deliverables: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Technical drawings and specifications",
      "Project coordination and supervision",
      "Post-completion support",
    ],
    process: [
      { step: "Consultation", desc: "Understand your requirements, budget, and timeline" },
      { step: "Concept Development", desc: "Create initial designs and options" },
      { step: "Design Development", desc: "Refine selected concept with details" },
      { step: "Documentation", desc: "Prepare construction drawings and specs" },
      { step: "Execution Support", desc: "Coordinate with contractors and supervise" },
    ],
    idealFor: "Clients seeking professional hospitality design solutions",
  },
  {
    icon: Landmark,
    title: "Heritage Conservation",
    description: "Preserve architectural heritage while adapting historic structures for contemporary use and relevance.",
    image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=1200&q=80",
    deliverables: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Technical drawings and specifications",
      "Project coordination and supervision",
      "Post-completion support",
    ],
    process: [
      { step: "Consultation", desc: "Understand your requirements, budget, and timeline" },
      { step: "Concept Development", desc: "Create initial designs and options" },
      { step: "Design Development", desc: "Refine selected concept with details" },
      { step: "Documentation", desc: "Prepare construction drawings and specs" },
      { step: "Execution Support", desc: "Coordinate with contractors and supervise" },
    ],
    idealFor: "Property owners of historic buildings and conservation bodies",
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
  { number: "40+", label: "Total Projects" },
  { number: "16", label: "Residential" },
  { number: "12", label: "Commercial" },
  { number: "8", label: "Institutional" },
  { number: "53,418", label: "Total Sq.ft" },
];

export default function Services() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-dark-950 via-dark-900 to-dark-950 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#b87333_1px,transparent_1px),linear-gradient(to_bottom,#b87333_1px,transparent_1px)] bg-[size:4rem_4rem]" />
        </div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="font-fraunces font-bold text-5xl md:text-6xl lg:text-7xl mb-6">
              Comprehensive Architectural Services
            </h1>
            <p className="text-xl md:text-2xl text-dark-200">
              From concept to completion, we deliver excellence at every stage
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16 bg-white dark:bg-dark-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <p className="text-lg text-dark-700 dark:text-dark-200 leading-relaxed">
              At Elite Architecture Studio, we offer a complete range of architectural services tailored to meet diverse project requirements. With 21 years of experience and 40+ successful projects, our team delivers solutions that balance creativity, functionality, and sustainability.
            </p>
          </div>
        </div>
      </section>

      {/* Service Details */}
      {services.map((service, index) => (
        <section
          key={service.title}
          className={index % 2 === 0 ? "py-24 bg-dark-50 dark:bg-dark-950" : "py-24 bg-white dark:bg-dark-900"}
        >
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={index % 2 === 0 ? "order-1" : "order-1 lg:order-2"}
              >
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-copper to-bronze flex items-center justify-center mb-6">
                  <service.icon className="text-white" size={32} />
                </div>
                <h2 className="font-fraunces font-bold text-4xl md:text-5xl text-dark-950 dark:text-white mb-4">
                  {service.title}
                </h2>
                <p className="text-xl text-dark-700 dark:text-dark-200 mb-8 leading-relaxed">
                  {service.description}
                </p>

                {/* What We Deliver */}
                <div className="mb-8">
                  <h3 className="font-fraunces font-bold text-2xl text-dark-950 dark:text-white mb-4">
                    What We Deliver
                  </h3>
                  <ul className="space-y-3">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <CheckCircle2 className="text-copper flex-shrink-0 mt-1" size={20} />
                        <span className="text-dark-700 dark:text-dark-200">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Ideal For */}
                <div className="p-6 rounded-xl bg-copper/10 border border-copper/20 mb-6">
                  <h4 className="font-semibold text-copper mb-2">Ideal For:</h4>
                  <p className="text-dark-700 dark:text-dark-200">{service.idealFor}</p>
                </div>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-copper to-bronze text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-copper/30 transition-all duration-300 group"
                >
                  Discuss Your {service.title} Project
                  <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: index % 2 === 0 ? 20 : -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={index % 2 === 0 ? "order-2" : "order-2 lg:order-1"}
              >
                <div className="relative rounded-2xl overflow-hidden aspect-[4/3] shadow-2xl">
                  <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url(${service.image})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-950/80 via-dark-950/20 to-transparent" />

                  {/* Our Process Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <h4 className="font-fraunces font-bold text-xl mb-4">Our Process</h4>
                    <div className="space-y-2">
                      {service.process.map((step, idx) => (
                        <div key={idx} className="flex items-start gap-3">
                          <span className="flex-shrink-0 w-6 h-6 rounded-full bg-copper text-white text-xs flex items-center justify-center font-bold">
                            {idx + 1}
                          </span>
                          <div className="flex-1">
                            <span className="font-semibold">{step.step}:</span>{" "}
                            <span className="text-dark-200 text-sm">{step.desc}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      ))}

      {/* Our Approach */}
      <section className="py-24 bg-white dark:bg-dark-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-fraunces font-bold text-4xl md:text-5xl text-dark-950 dark:text-white mb-4">
              Our Approach
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {approaches.map((approach, index) => (
              <motion.div
                key={approach.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-8 rounded-2xl bg-dark-50 dark:bg-dark-800 border border-dark-200 dark:border-dark-700"
              >
                <h3 className="font-fraunces font-bold text-2xl text-dark-950 dark:text-white mb-4">
                  {approach.title}
                </h3>
                <p className="text-dark-700 dark:text-dark-200 leading-relaxed">
                  {approach.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Statistics */}
      <section className="py-24 bg-gradient-to-br from-copper to-bronze text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-fraunces font-bold text-4xl md:text-5xl mb-4">
              Project Statistics
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 max-w-5xl mx-auto">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-5xl md:text-6xl font-fraunces font-bold mb-2">
                  {stat.number}
                </div>
                <div className="text-lg opacity-90">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-dark-950 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="font-fraunces font-bold text-4xl md:text-5xl mb-6">
              Ready to Begin?
            </h2>
            <p className="text-xl text-dark-200 mb-8">
              Tell us about your project and let's explore how we can help bring your vision to life.
            </p>
            <Link
              href="/contact"
              className="px-8 py-4 bg-gradient-to-r from-copper to-bronze text-white rounded-lg font-semibold text-lg hover:shadow-2xl hover:shadow-copper/40 transition-all duration-300 inline-flex items-center gap-2 group"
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
