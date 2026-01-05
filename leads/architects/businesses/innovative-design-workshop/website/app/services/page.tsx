"use client";

import { motion } from "framer-motion";
import { IconCloud } from "@/components/ui/interactive-icon-cloud";
import { ArrowRight, CheckCircle2, BarChart3 } from "lucide-react";
import Link from "next/link";

export default function ServicesPage() {
  const iconSlugs = [
    "autocad",
    "sketchup",
    "revit",
    "rhino",
    "archlinux",
    "blender",
    "photoshop",
    "illustrator",
    "figma",
    "googleearth",
    "git",
    "github",
    "visualstudiocode",
    "notion",
    "trello",
    "slack",
  ];

  const services = [
    {
      title: "Landscape Architecture",
      description:
        "Design outdoor spaces that harmonize with architecture and enhance the natural environment.",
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
      idealFor: "Clients seeking professional landscape architecture solutions",
    },
    {
      title: "Urban Planning",
      description:
        "Shape communities through strategic urban design that promotes livability, connectivity, and sustainable growth.",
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
      idealFor: "Government bodies, developers, and communities",
    },
    {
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
  ];

  const approaches = [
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
  ];

  const stats = [
    { label: "Total Projects", value: "141+" },
    { label: "Residential", value: "56" },
    { label: "Commercial", value: "42" },
    { label: "Institutional", value: "28" },
    { label: "Total Area", value: "431,787 sq.ft" },
  ];

  return (
    <div className="bg-dark pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-dark to-dark-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-7xl font-alegreya font-bold text-primary mb-6">
              Our Services
            </h1>
            <p className="text-xl md:text-2xl text-primary-light font-alegreyaSans max-w-3xl mx-auto">
              From concept to completion, we deliver excellence at every stage
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-lg text-primary-light font-alegreyaSans leading-relaxed">
              At Innovative Design Workshop, we offer a complete range of
              architectural services tailored to meet diverse project
              requirements. With 10 years of experience and 141+ successful
              projects, our team delivers solutions that balance creativity,
              functionality, and sustainability.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Icon Cloud - Tools & Technologies */}
      <section className="py-20 bg-dark-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-alegreya font-bold text-primary mb-6">
              Tools & Technologies We Use
            </h2>
            <p className="text-xl text-primary-light font-alegreyaSans max-w-2xl mx-auto">
              Leveraging cutting-edge software and technologies to bring your vision to life
            </p>
          </motion.div>

          <div className="flex justify-center items-center min-h-[500px]">
            <div className="relative w-full max-w-2xl h-[500px] bg-dark/50 rounded-lg border border-primary/20">
              <IconCloud iconSlugs={iconSlugs} />
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Services */}
      <section className="py-20 bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="bg-dark-light border border-primary/20 rounded-lg p-8 md:p-12"
              >
                <h3 className="text-3xl md:text-4xl font-alegreya font-bold text-primary mb-4">
                  {service.title}
                </h3>
                <p className="text-xl text-primary-light font-alegreyaSans mb-8">
                  {service.description}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                  {/* What We Deliver */}
                  <div>
                    <h4 className="text-xl font-alegreya font-bold text-secondary mb-4">
                      What We Deliver
                    </h4>
                    <ul className="space-y-2">
                      {service.deliverables.map((item, i) => (
                        <li
                          key={i}
                          className="flex items-start space-x-2 text-primary-light font-alegreyaSans"
                        >
                          <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Our Process */}
                  <div>
                    <h4 className="text-xl font-alegreya font-bold text-secondary mb-4">
                      Our Process
                    </h4>
                    <ol className="space-y-3">
                      {service.process.map((step, i) => (
                        <li
                          key={i}
                          className="text-primary-light font-alegreyaSans"
                        >
                          <span className="text-secondary font-semibold">
                            {i + 1}.{" "}
                          </span>
                          {step}
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>

                <div className="bg-dark border border-primary/10 rounded-lg p-6 mb-6">
                  <h4 className="text-lg font-alegreya font-bold text-primary mb-2">
                    Ideal For
                  </h4>
                  <p className="text-primary-light font-alegreyaSans">
                    {service.idealFor}
                  </p>
                </div>

                <Link
                  href="/contact"
                  className="inline-flex items-center text-secondary hover:text-secondary-light transition-colors font-alegreyaSans font-semibold text-lg"
                >
                  Discuss Your {service.title} Project <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-20 bg-dark-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-alegreya font-bold text-primary mb-4">
              Our Approach
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {approaches.map((approach, index) => (
              <motion.div
                key={approach.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-dark border border-primary/20 rounded-lg p-8"
              >
                <h3 className="text-2xl font-alegreya font-bold text-primary mb-4">
                  {approach.title}
                </h3>
                <p className="text-primary-light font-alegreyaSans leading-relaxed">
                  {approach.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Statistics */}
      <section className="py-20 bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <BarChart3 className="w-12 h-12 text-secondary mx-auto mb-4" />
            <h2 className="text-4xl md:text-5xl font-alegreya font-bold text-primary mb-4">
              Project Statistics
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center bg-dark-light border border-primary/20 rounded-lg p-6"
              >
                <div className="text-3xl md:text-4xl font-alegreya font-bold text-secondary mb-2">
                  {stat.value}
                </div>
                <div className="text-primary-light font-alegreyaSans text-sm">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-secondary to-secondary-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-alegreya font-bold text-white mb-6">
              Ready to Begin?
            </h2>
            <p className="text-xl text-white/90 font-alegreyaSans mb-8">
              Tell us about your project and let&apos;s explore how we can help bring your vision to life.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center px-8 py-4 bg-white text-secondary hover:bg-primary-light transition duration-200 rounded-lg font-alegreyaSans font-semibold shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              Get a Free Consultation <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
