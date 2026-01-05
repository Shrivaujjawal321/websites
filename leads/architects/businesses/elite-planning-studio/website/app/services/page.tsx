"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Building2,
  Leaf,
  Award,
  CheckCircle2,
  ArrowRight,
  Users,
  Lightbulb,
  Target,
  BarChart3,
} from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: Building2,
      title: "Commercial Spaces",
      description:
        "Create dynamic commercial environments that inspire productivity and reflect corporate values.",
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
      idealFor: "Businesses seeking functional, brand-aligned workspaces",
    },
    {
      icon: Leaf,
      title: "Sustainable Architecture",
      description:
        "Build responsibly with green design principles that reduce environmental impact while maximizing efficiency.",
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
      icon: Award,
      title: "Hospitality Design",
      description:
        "Create memorable hospitality experiences through architecture that delights guests and drives business.",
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
      idealFor: "Clients seeking professional hospitality design solutions",
    },
  ];

  const approach = [
    {
      icon: Users,
      title: "Client-Centric Design",
      description:
        "Every project begins with listening. We invest time understanding your needs, preferences, and constraints to deliver solutions that truly work for you.",
    },
    {
      icon: Lightbulb,
      title: "Technical Excellence",
      description:
        "Our team combines creative vision with technical rigor, ensuring designs that are both inspiring and buildable within budget and timeline.",
    },
    {
      icon: Target,
      title: "Collaborative Process",
      description:
        "We believe in transparent communication and collaborative decision-making throughout the project lifecycle.",
    },
    {
      icon: BarChart3,
      title: "Quality Assurance",
      description:
        "Rigorous quality checks at every stage ensure the final outcome matches our exacting standards and your expectations.",
    },
  ];

  const stats = [
    { value: "68+", label: "Total Projects" },
    { value: "27", label: "Residential Projects" },
    { value: "20", label: "Commercial Projects" },
    { value: "336,290", label: "Total Area (sq.ft)" },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-primary/5 to-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold font-heading mb-6 text-primary-foreground">
              Our Services
            </h1>
            <p className="text-xl sm:text-2xl text-gray-600 font-body leading-relaxed">
              From concept to completion, we deliver excellence at every stage
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-lg font-body text-gray-700 leading-relaxed"
            >
              At Elite Planning Studio, we offer a complete range of architectural services tailored to meet diverse
              project requirements. With 21 years of experience and 68+ successful projects, our team delivers
              solutions that balance creativity, functionality, and sustainability.
            </motion.p>
          </div>

          {/* Detailed Services */}
          <div className="space-y-20">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-primary/5 to-white p-8 md:p-12 rounded-2xl shadow-lg"
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                  {/* Left Column */}
                  <div>
                    <div className="flex items-center mb-6">
                      <div className="w-16 h-16 bg-primary rounded-lg flex items-center justify-center mr-4">
                        <service.icon className="text-white" size={32} />
                      </div>
                      <h2 className="text-3xl md:text-4xl font-bold font-heading text-primary-foreground">
                        {service.title}
                      </h2>
                    </div>

                    <p className="text-lg font-body text-gray-700 mb-8 leading-relaxed">{service.description}</p>

                    <div className="mb-8">
                      <h3 className="text-xl font-bold font-heading mb-4 text-primary-foreground">What We Deliver</h3>
                      <ul className="space-y-3">
                        {service.deliverables.map((item, i) => (
                          <li key={i} className="flex items-start">
                            <CheckCircle2 className="text-primary mr-3 flex-shrink-0 mt-1" size={20} />
                            <span className="font-body text-gray-700">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-primary/10 p-6 rounded-lg">
                      <h3 className="text-lg font-bold font-heading mb-2 text-primary-foreground">Ideal For</h3>
                      <p className="font-body text-gray-700">{service.idealFor}</p>
                    </div>
                  </div>

                  {/* Right Column */}
                  <div>
                    <h3 className="text-xl font-bold font-heading mb-6 text-primary-foreground">Our Process</h3>
                    <div className="space-y-4">
                      {service.process.map((step, i) => (
                        <div key={i} className="flex items-start">
                          <div className="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold font-body text-sm mr-4 mt-1">
                            {i + 1}
                          </div>
                          <div>
                            <p className="font-body text-gray-700">{step}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <Link
                      href="/contact"
                      className="mt-8 inline-flex items-center bg-primary text-primary-foreground px-6 py-3 rounded-md font-body font-semibold hover:bg-primary-dusty transition-colors"
                    >
                      Discuss Your {service.title} Project
                      <ArrowRight className="ml-2" size={20} />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach Section */}
      <section className="py-20 bg-gradient-to-b from-white to-primary/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-heading mb-4 text-primary-foreground">Our Approach</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {approach.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-lg shadow-lg"
              >
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mb-4">
                  <item.icon className="text-white" size={24} />
                </div>
                <h3 className="text-2xl font-bold font-heading mb-3 text-primary-foreground">{item.title}</h3>
                <p className="font-body text-gray-700 leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Statistics */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-heading mb-4 text-primary-foreground">
              Project Statistics
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center p-6 bg-primary/5 rounded-lg"
              >
                <div className="text-4xl md:text-5xl font-bold font-heading text-primary mb-2">{stat.value}</div>
                <div className="text-gray-600 font-body">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#1a1a1a] text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold font-heading mb-6">Ready to Begin?</h2>
            <p className="text-xl font-body mb-8 text-gray-300">
              Tell us about your project and let's explore how we can help bring your vision to life.
            </p>
            <Link
              href="/contact"
              className="bg-primary text-primary-foreground px-8 py-4 rounded-md font-body font-semibold hover:bg-primary-dusty transition-colors inline-flex items-center"
            >
              Get a Free Consultation
              <ArrowRight className="ml-2" size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
