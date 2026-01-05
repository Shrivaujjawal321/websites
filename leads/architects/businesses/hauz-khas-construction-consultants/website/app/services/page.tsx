"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Building2, Hotel, School, Palette, ArrowRight, CheckCircle2 } from "lucide-react";

export default function ServicesPage() {
  const services = [
    {
      icon: Building2,
      title: "Urban Planning",
      description: "Shape communities through strategic urban design that promotes livability, connectivity, and sustainable growth.",
      idealFor: "Government bodies, developers, and communities",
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
    },
    {
      icon: Hotel,
      title: "Hospitality Design",
      description: "Create memorable hospitality experiences through architecture that delights guests and drives business.",
      idealFor: "Hotel owners, restaurant chains, and hospitality businesses",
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
    },
    {
      icon: School,
      title: "Educational Spaces",
      description: "Professional educational spaces services delivered with expertise, innovation, and attention to detail that defines Hauz Khas Construction Consultants.",
      idealFor: "Schools, colleges, universities, and educational institutions",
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
    },
    {
      icon: Palette,
      title: "Interior Architecture",
      description: "Professional interior architecture services delivered with expertise, innovation, and attention to detail that defines Hauz Khas Construction Consultants.",
      idealFor: "Clients wanting cohesive interior solutions for any space type",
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
    },
  ];

  const stats = [
    { number: "53+", label: "Total Projects" },
    { number: "21", label: "Residential" },
    { number: "15", label: "Commercial" },
    { number: "10", label: "Institutional" },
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

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-cream">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-5xl md:text-7xl font-heading font-bold text-dark mb-6">
              Our Services
            </h1>
            <p className="text-xl text-dark/70 font-body">
              From concept to completion, we deliver excellence at every stage
            </p>
          </motion.div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-20 bg-ivory">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-lg text-dark/80 font-body leading-relaxed"
            >
              At Hauz Khas Construction Consultants, we offer a complete range of architectural services
              tailored to meet diverse project requirements. With 16 years of experience and 53+ successful
              projects, our team delivers solutions that balance creativity, functionality, and sustainability.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Services Detail Section */}
      <section className="py-20 bg-cream">
        <div className="container mx-auto px-4 md:px-6">
          <div className="space-y-24">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-ivory rounded-2xl overflow-hidden border border-dark/10"
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8 md:p-12">
                  <div>
                    <service.icon className="w-16 h-16 text-dark mb-6" />
                    <h2 className="text-3xl md:text-4xl font-heading font-bold text-dark mb-4">
                      {service.title}
                    </h2>
                    <p className="text-lg text-dark/80 font-body leading-relaxed mb-6">
                      {service.description}
                    </p>
                    <div className="bg-cream p-4 rounded-lg mb-6">
                      <p className="text-sm font-body font-semibold text-dark/70 mb-1">
                        Ideal For
                      </p>
                      <p className="text-dark font-body">{service.idealFor}</p>
                    </div>
                  </div>

                  <div>
                    <div className="mb-8">
                      <h3 className="text-xl font-heading font-bold text-dark mb-4">
                        What We Deliver
                      </h3>
                      <ul className="space-y-2">
                        {service.deliverables.map((item, idx) => (
                          <li key={idx} className="flex items-start">
                            <CheckCircle2 className="w-5 h-5 text-dark mr-2 mt-0.5 shrink-0" />
                            <span className="text-dark/80 font-body">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="text-xl font-heading font-bold text-dark mb-4">
                        Our Process
                      </h3>
                      <ol className="space-y-3">
                        {service.process.map((step, idx) => (
                          <li key={idx} className="flex items-start">
                            <span className="bg-dark text-cream w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold mr-3 mt-0.5 shrink-0">
                              {idx + 1}
                            </span>
                            <span className="text-dark/80 font-body">{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>
                </div>

                <div className="bg-cream px-8 md:px-12 py-6 border-t border-dark/10">
                  <Link
                    href="/contact"
                    className="inline-flex items-center text-dark font-body font-semibold hover:opacity-70 transition-opacity group"
                  >
                    Discuss Your {service.title} Project
                    <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Approach Section */}
      <section className="py-20 bg-ivory">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-dark mb-4">
              Our Approach
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {approach.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-cream p-8 rounded-lg border border-dark/10"
              >
                <h3 className="text-xl font-heading font-bold text-dark mb-3">
                  {item.title}
                </h3>
                <p className="text-dark/80 font-body leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-cream">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-dark mb-4">
              Project Statistics
            </h2>
            <p className="text-lg text-dark/70 font-body">368,665 sq.ft of designed spaces</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center bg-ivory p-6 rounded-lg border border-dark/10"
              >
                <div className="text-4xl md:text-5xl font-heading font-bold text-dark mb-2">
                  {stat.number}
                </div>
                <div className="text-dark/60 font-body">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-dark text-cream">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
              Ready to Begin?
            </h2>
            <p className="text-xl text-cream/70 font-body mb-8 max-w-2xl mx-auto">
              Tell us about your project and let's explore how we can help bring your vision to life.
            </p>
            <Link
              href="/contact"
              className="bg-cream text-dark px-10 py-5 rounded-md font-body font-semibold hover:bg-cream/90 transition-all duration-300 inline-block text-lg"
            >
              Get a Free Consultation
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
