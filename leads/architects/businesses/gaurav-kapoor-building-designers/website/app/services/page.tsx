"use client";

import { Boxes } from "@/components/ui/background-boxes";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import Link from "next/link";
import { Building2, Heart, Leaf, CheckCircle2, ArrowRight } from "lucide-react";

export default function ServicesPage() {
  const services = [
    {
      icon: Building2,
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
      stats: { count: "47", label: "Projects" },
    },
    {
      icon: Heart,
      title: "Healthcare Architecture",
      description: "Professional healthcare architecture services delivered with expertise, innovation, and attention to detail that defines Gaurav Kapoor Building Designers.",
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
      stats: { count: "35", label: "Projects" },
    },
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
      stats: { count: "23", label: "Projects" },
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

  return (
    <div className="w-full pt-20">
      {/* Hero Section with Background Boxes */}
      <section className="relative min-h-[60vh] w-full overflow-hidden bg-charcoal-900 flex flex-col items-center justify-center">
        <div className="absolute inset-0 w-full h-full bg-charcoal-900 z-20 [mask-image:radial-gradient(transparent,white)] pointer-events-none" />
        <Boxes />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-20 text-center max-w-4xl mx-auto px-4"
        >
          <h1 className={cn("font-display text-5xl md:text-7xl text-white mb-6 tracking-wider")}>
            OUR SERVICES
          </h1>
          <p className="font-sans text-xl md:text-2xl text-smoke">
            From concept to completion, we deliver excellence at every stage
          </p>
        </motion.div>
      </section>

      {/* Services Overview */}
      <section className="py-24 bg-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto mb-16"
          >
            <p className="font-sans text-lg text-smoke/90 leading-relaxed text-center">
              At Gaurav Kapoor Building Designers, we offer a complete range of architectural services tailored to meet diverse project requirements. With 16 years of experience and 118+ successful projects, our team delivers solutions that balance creativity, functionality, and sustainability.
            </p>
          </motion.div>

          <div className="space-y-24">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-charcoal-800 border border-smoke/20 overflow-hidden"
              >
                {/* Service Header */}
                <div className="p-8 md:p-12 border-b border-smoke/20">
                  <div className="flex items-start gap-6">
                    <service.icon className="w-16 h-16 text-white flex-shrink-0" />
                    <div className="flex-1">
                      <h2 className="font-display text-3xl md:text-4xl text-white mb-4 tracking-wide">
                        {service.title}
                      </h2>
                      <p className="font-sans text-lg text-smoke/90 leading-relaxed mb-6">
                        {service.description}
                      </p>
                      <div className="inline-flex items-center gap-2 bg-charcoal px-4 py-2 border border-smoke/20">
                        <span className="font-display text-3xl text-white">{service.stats.count}</span>
                        <span className="font-sans text-sm text-smoke uppercase">{service.stats.label}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Service Details Grid */}
                <div className="grid md:grid-cols-3 gap-8 p-8 md:p-12">
                  {/* What We Deliver */}
                  <div>
                    <h3 className="font-sans text-xl font-semibold text-white mb-4">
                      What We Deliver
                    </h3>
                    <ul className="space-y-3">
                      {service.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <CheckCircle2 size={16} className="text-white mt-1 flex-shrink-0" />
                          <span className="font-sans text-sm text-smoke/80">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Our Process */}
                  <div>
                    <h3 className="font-sans text-xl font-semibold text-white mb-4">
                      Our Process
                    </h3>
                    <ol className="space-y-3">
                      {service.process.map((step, idx) => (
                        <li key={step} className="flex items-start gap-3">
                          <span className="font-sans text-sm font-semibold text-white min-w-[20px]">
                            {idx + 1}.
                          </span>
                          <span className="font-sans text-sm text-smoke/80">{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  {/* Ideal For */}
                  <div>
                    <h3 className="font-sans text-xl font-semibold text-white mb-4">
                      Ideal For
                    </h3>
                    <p className="font-sans text-sm text-smoke/80 leading-relaxed mb-6">
                      {service.idealFor}
                    </p>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-white text-charcoal font-sans font-semibold rounded-sm hover:bg-smoke hover:text-white transition-all duration-300 text-sm uppercase tracking-wider"
                    >
                      Discuss Your Project
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-24 bg-charcoal-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-4xl md:text-6xl text-white mb-4 tracking-wider">
              OUR APPROACH
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {approach.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-charcoal p-8 border border-smoke/20"
              >
                <h3 className="font-sans text-2xl font-semibold text-white mb-4">
                  {item.title}
                </h3>
                <p className="font-sans text-smoke/80 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Statistics */}
      <section className="py-24 bg-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-4xl md:text-5xl text-white mb-4 tracking-wider">
              PROJECT STATISTICS
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
            {[
              { number: "118+", label: "Total Projects" },
              { number: "47", label: "Residential" },
              { number: "35", label: "Commercial" },
              { number: "23", label: "Institutional" },
              { number: "87,845", label: "Total Sq.ft" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center bg-charcoal-800 p-6 border border-smoke/20"
              >
                <div className="font-display text-4xl md:text-5xl text-white mb-2">
                  {stat.number}
                </div>
                <div className="font-sans text-sm text-smoke uppercase tracking-wider">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-charcoal-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-4xl md:text-5xl text-white mb-6 tracking-wider">
              READY TO BEGIN?
            </h2>
            <p className="font-sans text-lg text-smoke mb-12">
              Tell us about your project and let&apos;s explore how we can help bring your vision to life.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-10 py-5 bg-white text-charcoal font-sans font-bold rounded-sm hover:bg-smoke hover:text-white transition-all duration-300 text-lg uppercase tracking-wider"
            >
              Get a Free Consultation
              <ArrowRight size={24} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
