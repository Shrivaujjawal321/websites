"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Leaf, Heart, Home, Building2, CheckCircle2, ArrowRight } from "lucide-react";
import { BackgroundPaths } from "@/components/ui/background-paths";
import { Button } from "@/components/ui/button";

export default function ServicesPage() {
  const services = [
    {
      icon: Leaf,
      title: "Sustainable Architecture",
      description: "Build responsibly with green design principles that reduce environmental impact while maximizing efficiency.",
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
      icon: Heart,
      title: "Healthcare Architecture",
      description: "Professional healthcare architecture services delivered with expertise, innovation, and attention to detail that defines Urban Design Workshop.",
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
      idealFor: "Clients seeking professional healthcare architecture solutions",
    },
    {
      icon: Home,
      title: "Interior Architecture",
      description: "Professional interior architecture services delivered with expertise, innovation, and attention to detail that defines Urban Design Workshop.",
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
      icon: Building2,
      title: "Hospitality Design",
      description: "Create memorable hospitality experiences through architecture that delights guests and drives business.",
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
    { label: "Total Projects", value: "100+" },
    { label: "Residential", value: "40" },
    { label: "Commercial", value: "30" },
    { label: "Institutional", value: "20" },
    { label: "Total Area", value: "133,424 sq.ft" },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-razzmatazz-900 via-razzmatazz-700 to-razzmatazz-600">
        <BackgroundPaths />

        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-white mb-6">
              Our Services
            </h1>
            <p className="text-xl md:text-2xl text-razzmatazz-100 font-body max-w-3xl mx-auto">
              From concept to completion, we deliver excellence at every stage
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center mb-16"
          >
            <p className="text-lg font-body text-gray-700 leading-relaxed">
              At Urban Design Workshop, we offer a complete range of architectural services tailored to meet diverse project requirements. With 19 years of experience and 100+ successful projects, our team delivers solutions that balance creativity, functionality, and sustainability.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Detail */}
      <section className="py-12 bg-gradient-to-b from-white to-razzmatazz-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="space-y-24">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="max-w-6xl mx-auto"
              >
                <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
                  <div className="p-8 md:p-12">
                    {/* Service Header */}
                    <div className="flex items-start space-x-6 mb-8">
                      <div className="w-16 h-16 bg-gradient-to-br from-razzmatazz-500 to-razzmatazz-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                        <service.icon className="w-8 h-8 text-white" />
                      </div>
                      <div className="flex-1">
                        <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-900 mb-4">
                          {service.title}
                        </h2>
                        <p className="text-lg font-body text-gray-700 leading-relaxed">
                          {service.description}
                        </p>
                      </div>
                    </div>

                    {/* Grid Layout for Details */}
                    <div className="grid md:grid-cols-2 gap-8">
                      {/* What We Deliver */}
                      <div>
                        <h3 className="text-xl font-heading font-bold text-gray-900 mb-4 flex items-center">
                          <span className="w-2 h-2 bg-razzmatazz-600 rounded-full mr-3"></span>
                          What We Deliver
                        </h3>
                        <ul className="space-y-3">
                          {service.deliverables.map((item, idx) => (
                            <li key={idx} className="flex items-start space-x-3">
                              <CheckCircle2 className="w-5 h-5 text-razzmatazz-600 flex-shrink-0 mt-0.5" />
                              <span className="font-body text-gray-700">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Our Process */}
                      <div>
                        <h3 className="text-xl font-heading font-bold text-gray-900 mb-4 flex items-center">
                          <span className="w-2 h-2 bg-razzmatazz-600 rounded-full mr-3"></span>
                          Our Process
                        </h3>
                        <ol className="space-y-3">
                          {service.process.map((step, idx) => (
                            <li key={idx} className="flex items-start space-x-3">
                              <span className="w-6 h-6 bg-razzmatazz-100 text-razzmatazz-700 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                                {idx + 1}
                              </span>
                              <span className="font-body text-gray-700">{step}</span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    </div>

                    {/* Ideal For */}
                    <div className="mt-8 p-6 bg-gradient-to-r from-razzmatazz-50 to-razzmatazz-100 rounded-xl">
                      <p className="font-body text-gray-800">
                        <span className="font-bold">Ideal For:</span> {service.idealFor}
                      </p>
                    </div>

                    {/* CTA Button */}
                    <div className="mt-8">
                      <Link href="/contact">
                        <Button
                          size="lg"
                          className="bg-razzmatazz-600 hover:bg-razzmatazz-700 text-white font-body font-semibold px-8 rounded-xl"
                        >
                          Discuss Your {service.title} Project
                          <ArrowRight className="ml-2 h-5 w-5" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-gray-900 mb-4">
              Our Approach
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {approach.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gradient-to-br from-razzmatazz-50 to-white p-8 rounded-2xl shadow-md hover:shadow-lg transition-all duration-300"
              >
                <h3 className="text-2xl font-heading font-bold text-gray-900 mb-4">
                  {item.title}
                </h3>
                <p className="font-body text-gray-700 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Statistics */}
      <section className="py-20 bg-gradient-to-br from-razzmatazz-900 to-razzmatazz-700 text-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
              Project Statistics
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 max-w-5xl mx-auto">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-heading font-bold text-razzmatazz-200 mb-2">
                  {stat.value}
                </div>
                <div className="text-sm md:text-base font-body text-razzmatazz-100">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-gray-900 mb-6">
              Ready to Begin?
            </h2>
            <p className="text-xl text-gray-700 mb-10 font-body">
              Tell us about your project and let's explore how we can help bring your vision to life.
            </p>
            <Link href="/contact">
              <Button
                size="lg"
                className="bg-razzmatazz-600 hover:bg-razzmatazz-700 text-white font-body font-bold text-lg px-10 py-7 rounded-xl shadow-lg"
              >
                Get a Free Consultation
                <ArrowRight className="ml-2 h-6 w-6" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
