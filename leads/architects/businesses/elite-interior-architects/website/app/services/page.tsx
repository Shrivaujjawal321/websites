"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Home, GraduationCap, Heart, Landmark, CheckCircle2, ArrowRight } from "lucide-react";

export default function ServicesPage() {
  const services = [
    {
      icon: Home,
      title: "Residential Design",
      description: "Transform your living spaces with thoughtful residential architecture that balances aesthetics, functionality, and your unique lifestyle needs.",
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Technical drawings and specifications",
        "Project coordination and supervision",
        "Post-completion support",
      ],
      idealFor: "Homeowners, developers, and investors looking for bespoke living spaces",
    },
    {
      icon: GraduationCap,
      title: "Educational Spaces",
      description: "Professional educational spaces services delivered with expertise, innovation, and attention to detail that defines Elite Interior Architects.",
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Technical drawings and specifications",
        "Project coordination and supervision",
        "Post-completion support",
      ],
      idealFor: "Clients seeking professional educational spaces solutions",
    },
    {
      icon: Heart,
      title: "Healthcare Architecture",
      description: "Professional healthcare architecture services delivered with expertise, innovation, and attention to detail that defines Elite Interior Architects.",
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Technical drawings and specifications",
        "Project coordination and supervision",
        "Post-completion support",
      ],
      idealFor: "Clients seeking professional healthcare architecture solutions",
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
      idealFor: "Property owners of historic buildings and conservation bodies",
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
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-prussian">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-heading text-5xl md:text-6xl font-bold text-light mb-6"
          >
            Comprehensive Architectural Services
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-body text-xl text-light/80"
          >
            From concept to completion, we deliver excellence at every stage
          </motion.p>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="font-body text-xl text-center text-prussian/80 max-w-4xl mx-auto mb-16"
          >
            At Elite Interior Architects, we offer a complete range of architectural services tailored to meet
            diverse project requirements. With 19 years of experience and 44+ successful projects, our team
            delivers solutions that balance creativity, functionality, and sustainability.
          </motion.p>

          <div className="space-y-20">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }}
                  className="bg-light rounded-lg p-8 md:p-12"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    <div>
                      <div className="flex items-center gap-4 mb-6">
                        <Icon className="w-12 h-12 text-ocean" />
                        <h2 className="font-heading text-3xl md:text-4xl font-bold text-prussian">
                          {service.title}
                        </h2>
                      </div>
                      <p className="font-body text-lg text-prussian/80 mb-8">
                        {service.description}
                      </p>

                      <div className="mb-8">
                        <h3 className="font-heading text-xl font-bold text-prussian mb-4">
                          What We Deliver
                        </h3>
                        <ul className="space-y-3">
                          {service.deliverables.map((item, i) => (
                            <li key={i} className="flex items-start gap-3">
                              <CheckCircle2 className="w-5 h-5 text-ocean mt-1 flex-shrink-0" />
                              <span className="font-body text-prussian/80">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="bg-white p-6 rounded-lg">
                        <h3 className="font-heading text-lg font-bold text-prussian mb-2">
                          Ideal For
                        </h3>
                        <p className="font-body text-prussian/80">{service.idealFor}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-center">
                      <Link
                        href="/contact"
                        className="group bg-prussian text-light px-8 py-4 rounded-lg font-body font-semibold hover:bg-ocean transition-all duration-200 flex items-center gap-2"
                      >
                        Discuss Your {service.title} Project
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="py-20 bg-light">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-prussian mb-4">
              Our Process
            </h2>
            <p className="font-body text-xl text-prussian/70">
              A systematic approach to bring your vision to life
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            {process.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-ocean text-light rounded-full flex items-center justify-center font-heading text-2xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="font-heading text-xl font-bold text-prussian mb-2">
                  {item.title}
                </h3>
                <p className="font-body text-prussian/70 text-sm">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-prussian">
              Our Approach
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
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
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-light p-8 rounded-lg"
              >
                <h3 className="font-heading text-2xl font-bold text-prussian mb-4">
                  {item.title}
                </h3>
                <p className="font-body text-lg text-prussian/80">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Statistics */}
      <section className="py-20 bg-light">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-prussian mb-4">
              Project Statistics
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
            {[
              { label: "Total Projects", value: "44+" },
              { label: "Residential", value: "17" },
              { label: "Commercial", value: "13" },
              { label: "Institutional", value: "8" },
              { label: "Total Area", value: "171,825 sq.ft" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-lg text-center shadow-md"
              >
                <div className="font-heading text-3xl md:text-4xl font-bold text-ocean mb-2">
                  {stat.value}
                </div>
                <div className="font-body text-prussian/70">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-prussian">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-light mb-6">
            Ready to Begin?
          </h2>
          <p className="font-body text-xl text-light/80 mb-12">
            Tell us about your project and let's explore how we can help bring your vision to life.
          </p>
          <Link
            href="/contact"
            className="inline-block px-8 py-4 bg-light text-prussian font-body font-semibold rounded-lg hover:bg-light/90 transition-all duration-200 transform hover:scale-105"
          >
            Get a Free Consultation
          </Link>
        </div>
      </section>
    </div>
  );
}
