"use client";

import { motion } from "framer-motion";
import { Vortex } from "@/components/ui/vortex";
import Link from "next/link";
import {
  Building2,
  GraduationCap,
  Leaf,
  Heart,
  CheckCircle,
  ArrowRight,
} from "lucide-react";

export default function Services() {
  const services = [
    {
      title: "Hospitality Design",
      description:
        "Create memorable hospitality experiences through architecture that delights guests and drives business.",
      icon: Building2,
      idealFor: "Clients seeking professional hospitality design solutions",
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Technical drawings and specifications",
        "Project coordination and supervision",
        "Post-completion support",
      ],
    },
    {
      title: "Educational Spaces",
      description:
        "Professional educational spaces services delivered with expertise, innovation, and attention to detail that defines Vikram Arora Architects.",
      icon: GraduationCap,
      idealFor: "Clients seeking professional educational spaces solutions",
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Technical drawings and specifications",
        "Project coordination and supervision",
        "Post-completion support",
      ],
    },
    {
      title: "Sustainable Architecture",
      description:
        "Build responsibly with green design principles that reduce environmental impact while maximizing efficiency.",
      icon: Leaf,
      idealFor: "Organizations committed to environmental responsibility",
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Technical drawings and specifications",
        "Project coordination and supervision",
        "Post-completion support",
      ],
    },
    {
      title: "Healthcare Architecture",
      description:
        "Professional healthcare architecture services delivered with expertise, innovation, and attention to detail that defines Vikram Arora Architects.",
      icon: Heart,
      idealFor: "Clients seeking professional healthcare architecture solutions",
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Technical drawings and specifications",
        "Project coordination and supervision",
        "Post-completion support",
      ],
    },
  ];

  const process = [
    {
      step: "01",
      title: "Consultation",
      description: "Understand your requirements, budget, and timeline",
    },
    {
      step: "02",
      title: "Concept Development",
      description: "Create initial designs and options",
    },
    {
      step: "03",
      title: "Design Development",
      description: "Refine selected concept with details",
    },
    {
      step: "04",
      title: "Documentation",
      description: "Prepare construction drawings and specs",
    },
    {
      step: "05",
      title: "Execution Support",
      description: "Coordinate with contractors and supervise",
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="h-[60vh] relative overflow-hidden">
        <Vortex
          backgroundColor="#F5F5F0"
          rangeY={600}
          particleCount={400}
          baseHue={144}
          className="flex items-center justify-center px-4 md:px-10 py-4 w-full h-full"
        >
          <div className="relative z-10 max-w-5xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-display text-feldgrau-900 mb-6">
                Our Services
              </h1>
              <p className="text-xl md:text-2xl text-feldgrau-700 max-w-3xl mx-auto">
                From concept to completion, we deliver excellence at every stage
              </p>
            </motion.div>
          </div>
        </Vortex>
      </section>

      {/* Services Overview */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-4xl mb-16"
          >
            <p className="text-lg text-feldgrau-700 leading-relaxed">
              At Vikram Arora Architects, we offer a complete range of
              architectural services tailored to meet diverse project
              requirements. With 18 years of experience and 119+ successful
              projects, our team delivers solutions that balance creativity,
              functionality, and sustainability.
            </p>
          </motion.div>

          {/* Services Grid */}
          <div className="space-y-24">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-start ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div
                  className={`${index % 2 === 1 ? "lg:order-2" : "lg:order-1"}`}
                >
                  <div className="inline-block p-4 bg-feldgrau-100 rounded-lg mb-6">
                    <service.icon className="w-12 h-12 text-feldgrau-700" />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-display text-feldgrau-900 mb-4">
                    {service.title}
                  </h2>
                  <p className="text-lg text-feldgrau-700 mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <div className="mb-6">
                    <h3 className="text-xl font-display text-feldgrau-900 mb-3">
                      Ideal For
                    </h3>
                    <p className="text-feldgrau-700">{service.idealFor}</p>
                  </div>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 text-feldgrau-700 font-medium hover:gap-3 transition-all"
                  >
                    Discuss Your {service.title} Project
                    <ArrowRight size={16} />
                  </Link>
                </div>

                <div
                  className={`bg-feldgrau-50 p-8 rounded-lg ${
                    index % 2 === 1 ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <h3 className="text-xl font-display text-feldgrau-900 mb-4">
                    What We Deliver
                  </h3>
                  <ul className="space-y-3">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-feldgrau-700"
                      >
                        <CheckCircle className="w-5 h-5 text-feldgrau-600 mt-0.5 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="py-24 bg-feldgrau-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display text-white mb-6">
              Our Process
            </h2>
            <p className="text-xl text-feldgrau-200 max-w-3xl mx-auto">
              A systematic approach to bring your vision to life
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {process.map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-5xl font-display text-feldgrau-400 mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-display text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-feldgrau-300 text-sm">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-24 bg-feldgrau-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display text-feldgrau-900 mb-6">
              Our Approach
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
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
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-lg border border-feldgrau-200"
              >
                <h3 className="text-2xl font-display text-feldgrau-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-feldgrau-700 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Statistics */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display text-feldgrau-900 mb-6">
              Project Statistics
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
            {[
              { label: "Total Projects", value: "119+" },
              { label: "Residential", value: "47" },
              { label: "Commercial", value: "35" },
              { label: "Institutional", value: "23" },
              { label: "Total Area", value: "410,236 sq.ft" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-display text-feldgrau-700 mb-2">
                  {stat.value}
                </div>
                <p className="text-feldgrau-600">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-feldgrau-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-display text-white mb-6">
              Ready to Begin?
            </h2>
            <p className="text-xl text-feldgrau-200 mb-8 max-w-2xl mx-auto">
              Tell us about your project and let's explore how we can help bring
              your vision to life.
            </p>
            <Link
              href="/contact"
              className="inline-block px-8 py-4 bg-white text-feldgrau-900 font-sans font-medium rounded hover:bg-feldgrau-100 transition-all"
            >
              Get a Free Consultation
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
