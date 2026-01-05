"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Boxes } from "@/components/ui/background-boxes";
import { cn } from "@/lib/utils";
import {
  Building2,
  Leaf,
  Home,
  CheckCircle2,
  Users,
  Lightbulb,
  Shield,
  Target,
} from "lucide-react";

export default function ServicesPage() {
  const services = [
    {
      icon: Building2,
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
      icon: Home,
      title: "Residential Design",
      description:
        "Transform your living spaces with thoughtful residential architecture that balances aesthetics, functionality, and your unique lifestyle needs.",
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
      idealFor:
        "Homeowners, developers, and investors looking for bespoke living spaces",
    },
  ];

  const approaches = [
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
      icon: Shield,
      title: "Quality Assurance",
      description:
        "Rigorous quality checks at every stage ensure the final outcome matches our exacting standards and your expectations.",
    },
  ];

  const stats = [
    { label: "Total Projects", value: "47+" },
    { label: "Residential", value: "18" },
    { label: "Commercial", value: "14" },
    { label: "Institutional", value: "9" },
    { label: "Total Area", value: "96546 sq.ft" },
  ];

  return (
    <>
      {/* Hero Section with Background Boxes */}
      <section className="relative min-h-[70vh] w-full overflow-hidden bg-dark-950 flex flex-col items-center justify-center pt-20">
        <div className="absolute inset-0 w-full h-full bg-dark-950 z-20 [mask-image:radial-gradient(transparent,white)] pointer-events-none" />

        <Boxes />

        <div className="relative z-30 container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1
              className={cn(
                "text-5xl md:text-7xl font-bold mb-6 font-righteous text-mint-300"
              )}
            >
              Comprehensive Architectural Services
            </h1>
            <p className="text-xl md:text-2xl text-mint-100 max-w-3xl mx-auto font-asap">
              From concept to completion, we deliver excellence at every stage
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 px-4 md:px-6 bg-white dark:bg-dark-950">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <p className="text-lg text-dark-700 dark:text-mint-100 leading-relaxed font-asap">
              At Matrix Design Studio, we offer a complete range of architectural
              services tailored to meet diverse project requirements. With 22
              years of experience and 47+ successful projects, our team delivers
              solutions that balance creativity, functionality, and
              sustainability.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Detailed Services */}
      {services.map((service, index) => (
        <section
          key={index}
          className={cn(
            "py-20 px-4 md:px-6",
            index % 2 === 0
              ? "bg-gradient-to-b from-seafoam-50 to-mint-50 dark:from-dark-900 dark:to-dark-800"
              : "bg-white dark:bg-dark-950"
          )}
        >
          <div className="container mx-auto max-w-6xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center justify-center mb-6">
                <service.icon className="w-16 h-16 text-seafoam-600 dark:text-mint-300" />
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-center font-righteous text-dark-900 dark:text-mint-300">
                {service.title}
              </h2>
              <p className="text-xl text-center mb-12 text-dark-700 dark:text-mint-100 max-w-3xl mx-auto font-asap">
                {service.description}
              </p>

              <div className="grid md:grid-cols-2 gap-12">
                {/* What We Deliver */}
                <div>
                  <h3 className="text-2xl font-bold mb-6 font-righteous text-dark-900 dark:text-mint-300">
                    What We Deliver
                  </h3>
                  <ul className="space-y-4">
                    {service.deliverables.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start space-x-3 font-asap"
                      >
                        <CheckCircle2 className="w-6 h-6 text-seafoam-600 dark:text-mint-300 flex-shrink-0 mt-0.5" />
                        <span className="text-dark-700 dark:text-mint-100">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Our Process */}
                <div>
                  <h3 className="text-2xl font-bold mb-6 font-righteous text-dark-900 dark:text-mint-300">
                    Our Process
                  </h3>
                  <ol className="space-y-4">
                    {service.process.map((step, idx) => (
                      <li key={idx} className="flex items-start space-x-3">
                        <span className="flex-shrink-0 w-8 h-8 rounded-full bg-seafoam-600 dark:bg-mint-300 text-white dark:text-dark-900 flex items-center justify-center font-bold font-asap">
                          {idx + 1}
                        </span>
                        <span className="text-dark-700 dark:text-mint-100 pt-1 font-asap">
                          {step}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              {/* Ideal For */}
              <div className="mt-12 p-6 bg-white dark:bg-dark-900 rounded-2xl border border-seafoam-200/30 dark:border-mint-300/20">
                <h3 className="text-xl font-bold mb-3 font-righteous text-dark-900 dark:text-mint-300">
                  Ideal For
                </h3>
                <p className="text-dark-700 dark:text-mint-100 font-asap">
                  {service.idealFor}
                </p>
              </div>

              {/* CTA */}
              <div className="text-center mt-8">
                <Button
                  asChild
                  className="bg-seafoam-600 hover:bg-seafoam-700 text-white dark:bg-mint-600 dark:hover:bg-mint-700 dark:text-dark-900 px-8 py-6 text-lg font-asap"
                >
                  <Link href="/contact">
                    Discuss Your {service.title} Project →
                  </Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
      ))}

      {/* Our Approach */}
      <section className="py-20 px-4 md:px-6 bg-dark-950">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 font-righteous text-mint-300">
              Our Approach
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {approaches.map((approach, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-dark-900 p-8 rounded-2xl border border-mint-300/20"
              >
                <approach.icon className="w-12 h-12 text-mint-300 mb-4" />
                <h3 className="text-2xl font-bold mb-4 font-righteous text-mint-300">
                  {approach.title}
                </h3>
                <p className="text-mint-100 font-asap">{approach.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Statistics */}
      <section className="py-20 px-4 md:px-6 bg-gradient-to-br from-seafoam-600 to-mint-600 dark:from-seafoam-900 dark:to-mint-900">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 font-righteous text-white dark:text-mint-300">
              Project Statistics
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold mb-2 font-righteous text-white dark:text-mint-300">
                  {stat.value}
                </div>
                <div className="text-white/90 dark:text-mint-100 font-asap">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 md:px-6 bg-white dark:bg-dark-950">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 font-righteous text-dark-900 dark:text-mint-300">
              Ready to Begin?
            </h2>
            <p className="text-xl mb-8 text-dark-700 dark:text-mint-100 font-asap">
              Tell us about your project and let&apos;s explore how we can help
              bring your vision to life.
            </p>
            <Button
              asChild
              size="lg"
              className="bg-seafoam-600 hover:bg-seafoam-700 text-white dark:bg-mint-600 dark:hover:bg-mint-700 dark:text-dark-900 px-8 py-6 text-lg font-asap"
            >
              <Link href="/contact">Get a Free Consultation →</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </>
  );
}
