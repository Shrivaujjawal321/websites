"use client";

import { motion } from "framer-motion";
import { Building2, Home, Users, Target, CheckCircle, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function ServicesPage() {
  return (
    <>
      <HeroSection />
      <OverviewSection />
      <ServicesSection />
      <ApproachSection />
      <StatsSection />
      <CTASection />
    </>
  );
}

function HeroSection() {
  return (
    <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary via-primary-dark to-black text-white pt-32">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary-light rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
        <motion.h1
          className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Our Services
        </motion.h1>
        <motion.p
          className="text-xl md:text-2xl font-body max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          From concept to completion, we deliver excellence at every stage
        </motion.p>
      </div>
    </section>
  );
}

function OverviewSection() {
  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.p
            className="text-lg md:text-xl text-gray-700 font-body leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            At Priya Kapoor Architect & Associates, we offer a complete range of architectural services tailored to meet diverse project requirements. With 19 years of experience and 31+ successful projects, our team delivers solutions that balance creativity, functionality, and sustainability.
          </motion.p>
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  const services = [
    {
      icon: Building2,
      title: "Commercial Spaces",
      description: "Create dynamic commercial environments that inspire productivity and reflect corporate values.",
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
      color: "from-blue-500 to-blue-700",
    },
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
      process: [
        "Consultation: Understand your requirements, budget, and timeline",
        "Concept Development: Create initial designs and options",
        "Design Development: Refine selected concept with details",
        "Documentation: Prepare construction drawings and specs",
        "Execution Support: Coordinate with contractors and supervise",
      ],
      idealFor: "Homeowners, developers, and investors looking for bespoke living spaces",
      color: "from-primary to-primary-dark",
    },
  ];

  return (
    <section className="py-20 md:py-32 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="space-y-24">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="max-w-6xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
                <div className={`bg-gradient-to-r ${service.color} p-8 md:p-12 text-white`}>
                  <div className="flex items-center gap-4 mb-4">
                    <service.icon className="w-12 h-12 md:w-16 md:h-16" />
                    <h2 className="text-3xl md:text-5xl font-heading font-bold">
                      {service.title}
                    </h2>
                  </div>
                  <p className="text-lg md:text-xl font-body opacity-95">
                    {service.description}
                  </p>
                </div>

                <div className="p-8 md:p-12 space-y-8">
                  <div>
                    <h3 className="text-2xl font-heading font-bold text-gray-900 mb-4">
                      What We Deliver
                    </h3>
                    <ul className="space-y-3">
                      {service.deliverables.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700 font-body">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-2xl font-heading font-bold text-gray-900 mb-4">
                      Our Process
                    </h3>
                    <ol className="space-y-3">
                      {service.process.map((step, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <span className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                            {idx + 1}
                          </span>
                          <span className="text-gray-700 font-body pt-1">{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div className="bg-gray-50 p-6 rounded-xl">
                    <h3 className="text-xl font-heading font-bold text-gray-900 mb-2">
                      Ideal For
                    </h3>
                    <p className="text-gray-700 font-body">{service.idealFor}</p>
                  </div>

                  <div className="text-center pt-4">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white rounded-full font-body font-semibold text-lg hover:bg-primary-dark transition-all duration-300 shadow-lg hover:shadow-xl group"
                    >
                      Discuss Your {service.title} Project
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ApproachSection() {
  const approaches = [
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
      icon: Users,
      title: "Collaborative Process",
      description: "We believe in transparent communication and collaborative decision-making throughout the project lifecycle.",
    },
    {
      icon: CheckCircle,
      title: "Quality Assurance",
      description: "Rigorous quality checks at every stage ensure the final outcome matches our exacting standards and your expectations.",
    },
  ];

  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-6xl font-heading font-bold text-gray-900 mb-4">
            Our Approach
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {approaches.map((approach, index) => (
            <motion.div
              key={index}
              className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                <approach.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-2xl font-heading font-bold text-gray-900 mb-4">
                {approach.title}
              </h3>
              <p className="text-gray-700 font-body leading-relaxed">
                {approach.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function StatsSection() {
  const stats = [
    { number: "31+", label: "Total Projects" },
    { number: "12", label: "Residential" },
    { number: "9", label: "Commercial" },
    { number: "97,500", label: "Sq.Ft Total Area" },
  ];

  return (
    <section className="py-20 bg-gradient-to-r from-primary to-primary-dark text-white">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-2">
            Project Statistics
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="text-center"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="text-4xl md:text-5xl font-heading font-bold mb-2">
                {stat.number}
              </div>
              <div className="text-sm md:text-base font-body opacity-90">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-20 md:py-32 bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-orange-500 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          className="text-center max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-6xl font-heading font-bold mb-6">
            Ready to Begin?
          </h2>
          <p className="text-lg md:text-xl text-gray-300 mb-8 font-body">
            Tell us about your project and let's explore how we can help bring your vision to life.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white rounded-full font-body font-semibold text-lg hover:bg-primary-light transition-all duration-300 shadow-xl hover:shadow-2xl group"
          >
            Get a Free Consultation
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
