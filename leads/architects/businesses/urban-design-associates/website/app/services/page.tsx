"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Building2, Users, Home, TrendingUp, CheckCircle, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Services() {
  const services = [
    {
      title: "Urban Planning",
      icon: Building2,
      description: "Shape communities through strategic urban design that promotes livability, connectivity, and sustainable growth.",
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Technical drawings and specifications",
        "Project coordination and supervision",
        "Post-completion support"
      ],
      process: [
        "Consultation: Understand your requirements, budget, and timeline",
        "Concept Development: Create initial designs and options",
        "Design Development: Refine selected concept with details",
        "Documentation: Prepare construction drawings and specs",
        "Execution Support: Coordinate with contractors and supervise"
      ],
      idealFor: "Government bodies, developers, and communities"
    },
    {
      title: "Educational Spaces",
      icon: Users,
      description: "Professional educational spaces services delivered with expertise, innovation, and attention to detail that defines Urban Design Associates.",
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Technical drawings and specifications",
        "Project coordination and supervision",
        "Post-completion support"
      ],
      process: [
        "Consultation: Understand your requirements, budget, and timeline",
        "Concept Development: Create initial designs and options",
        "Design Development: Refine selected concept with details",
        "Documentation: Prepare construction drawings and specs",
        "Execution Support: Coordinate with contractors and supervise"
      ],
      idealFor: "Clients seeking professional educational spaces solutions"
    },
    {
      title: "Residential Design",
      icon: Home,
      description: "Transform your living spaces with thoughtful residential architecture that balances aesthetics, functionality, and your unique lifestyle needs.",
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Technical drawings and specifications",
        "Project coordination and supervision",
        "Post-completion support"
      ],
      process: [
        "Consultation: Understand your requirements, budget, and timeline",
        "Concept Development: Create initial designs and options",
        "Design Development: Refine selected concept with details",
        "Documentation: Prepare construction drawings and specs",
        "Execution Support: Coordinate with contractors and supervise"
      ],
      idealFor: "Homeowners, developers, and investors looking for bespoke living spaces"
    },
    {
      title: "Commercial Spaces",
      icon: TrendingUp,
      description: "Create dynamic commercial environments that inspire productivity and reflect corporate values.",
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Technical drawings and specifications",
        "Project coordination and supervision",
        "Post-completion support"
      ],
      process: [
        "Consultation: Understand your requirements, budget, and timeline",
        "Concept Development: Create initial designs and options",
        "Design Development: Refine selected concept with details",
        "Documentation: Prepare construction drawings and specs",
        "Execution Support: Coordinate with contractors and supervise"
      ],
      idealFor: "Businesses seeking functional, brand-aligned workspaces"
    }
  ];

  const approach = [
    {
      title: "Client-Centric Design",
      description: "Every project begins with listening. We invest time understanding your needs, preferences, and constraints to deliver solutions that truly work for you."
    },
    {
      title: "Technical Excellence",
      description: "Our team combines creative vision with technical rigor, ensuring designs that are both inspiring and buildable within budget and timeline."
    },
    {
      title: "Collaborative Process",
      description: "We believe in transparent communication and collaborative decision-making throughout the project lifecycle."
    },
    {
      title: "Quality Assurance",
      description: "Rigorous quality checks at every stage ensure the final outcome matches our exacting standards and your expectations."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-teal-50">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-r from-primary to-primary-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="font-heading text-5xl md:text-6xl font-bold mb-6">
              Comprehensive Architectural Services
            </h1>
            <p className="font-body text-xl md:text-2xl text-teal-100 max-w-3xl mx-auto">
              From concept to completion, we deliver excellence at every stage
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="font-body text-lg text-gray-700 max-w-4xl mx-auto">
              At Urban Design Associates, we offer a complete range of architectural services tailored to meet diverse project requirements. With 9 years of experience and 141+ successful projects, our team delivers solutions that balance creativity, functionality, and sustainability.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Detail */}
      <section className="py-20 bg-teal-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-lg shadow-xl p-8 md:p-12"
              >
                <div className="flex items-center space-x-4 mb-6">
                  <div className="bg-primary text-white p-4 rounded-lg">
                    <service.icon className="w-12 h-12" />
                  </div>
                  <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary">
                    {service.title}
                  </h2>
                </div>

                <p className="font-body text-lg text-gray-700 mb-8">
                  {service.description}
                </p>

                <div className="grid md:grid-cols-2 gap-8 mb-8">
                  <div>
                    <h3 className="font-heading text-2xl font-bold text-primary mb-4">
                      What We Deliver
                    </h3>
                    <ul className="space-y-3">
                      {service.deliverables.map((item, i) => (
                        <li key={i} className="flex items-start space-x-3">
                          <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                          <span className="font-body text-gray-700">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-heading text-2xl font-bold text-primary mb-4">
                      Our Process
                    </h3>
                    <ol className="space-y-3">
                      {service.process.map((step, i) => (
                        <li key={i} className="flex items-start space-x-3">
                          <span className="font-heading font-bold text-primary flex-shrink-0">
                            {i + 1}.
                          </span>
                          <span className="font-body text-gray-700">{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>

                <div className="bg-teal-50 rounded-lg p-6 mb-6">
                  <h4 className="font-heading text-xl font-bold text-primary mb-2">
                    Ideal For
                  </h4>
                  <p className="font-body text-gray-700">{service.idealFor}</p>
                </div>

                <Link
                  href="/contact"
                  className="inline-flex items-center bg-primary text-white px-6 py-3 rounded-lg font-body font-semibold hover:bg-primary-dark transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  Discuss Your {service.title} Project <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary mb-4">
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
                className="bg-teal-50 rounded-lg shadow-lg p-8"
              >
                <h3 className="font-heading text-2xl font-bold text-primary mb-4">
                  {item.title}
                </h3>
                <p className="font-body text-lg text-gray-700">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Statistics */}
      <section className="py-20 bg-gradient-to-r from-primary to-primary-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
              Project Statistics
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <h3 className="font-heading text-5xl font-bold mb-2">141+</h3>
              <p className="font-body text-teal-100">Total Projects</p>
            </div>
            <div>
              <h3 className="font-heading text-5xl font-bold mb-2">56</h3>
              <p className="font-body text-teal-100">Residential Projects</p>
            </div>
            <div>
              <h3 className="font-heading text-5xl font-bold mb-2">42</h3>
              <p className="font-body text-teal-100">Commercial Projects</p>
            </div>
            <div>
              <h3 className="font-heading text-5xl font-bold mb-2">495K+</h3>
              <p className="font-body text-teal-100">Total Area (sq.ft)</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-teal-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-heading text-4xl md:text-5xl font-bold text-primary mb-6"
          >
            Ready to Begin?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-body text-xl text-gray-600 mb-8"
          >
            Tell us about your project and let's explore how we can help bring your vision to life.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Link
              href="/contact"
              className="bg-primary text-white px-8 py-4 rounded-lg font-body font-semibold text-lg hover:bg-primary-dark transition-all duration-300 shadow-xl hover:shadow-2xl inline-block"
            >
              Get a Free Consultation
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
