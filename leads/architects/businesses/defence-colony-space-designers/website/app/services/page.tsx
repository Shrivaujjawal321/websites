"use client";
import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Boxes } from "@/components/ui/background-boxes";
import {
  Building2,
  Target,
  Award,
  Users,
  CheckCircle,
  ArrowRight,
} from "lucide-react";

export default function ServicesPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section with Background Boxes */}
      <HeroSection />

      {/* Services Overview */}
      <OverviewSection />

      {/* Detailed Services */}
      <DetailedServicesSection />

      {/* Our Approach */}
      <ApproachSection />

      {/* Project Statistics */}
      <StatisticsSection />

      {/* CTA */}
      <CTASection />
    </div>
  );
}

function HeroSection() {
  return (
    <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-dark-text">
      <div className="absolute inset-0 w-full h-full bg-dark-text z-20 [mask-image:radial-gradient(transparent,white)] pointer-events-none" />
      <Boxes />

      <div className="relative z-30 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-6xl font-playfair font-bold text-ivory mb-6">
            Comprehensive Architectural Services
          </h1>
          <p className="text-xl text-warm-white/90 font-worksans">
            From concept to completion, we deliver excellence at every stage
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function OverviewSection() {
  return (
    <section className="py-20 bg-ivory">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-lg text-dark-text/80 font-worksans leading-relaxed">
            At Defence Colony Space Designers, we offer a complete range of
            architectural services tailored to meet diverse project requirements.
            With 20 years of experience and 148+ successful projects, our team
            delivers solutions that balance creativity, functionality, and
            sustainability.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function DetailedServicesSection() {
  const services = [
    {
      title: "Urban Planning",
      description:
        "Shape communities through strategic urban design that promotes livability, connectivity, and sustainable growth.",
      icon: Building2,
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Technical drawings and specifications",
        "Project coordination and supervision",
        "Post-completion support",
      ],
      idealFor: "Government bodies, developers, and communities",
    },
    {
      title: "Interior Architecture",
      description:
        "Professional interior architecture services delivered with expertise, innovation, and attention to detail that defines Defence Colony Space Designers.",
      icon: Target,
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Technical drawings and specifications",
        "Project coordination and supervision",
        "Post-completion support",
      ],
      idealFor: "Clients wanting cohesive interior solutions for any space type",
    },
    {
      title: "Hospitality Design",
      description:
        "Create memorable hospitality experiences through architecture that delights guests and drives business.",
      icon: Award,
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Technical drawings and specifications",
        "Project coordination and supervision",
        "Post-completion support",
      ],
      idealFor: "Clients seeking professional hospitality design solutions",
    },
  ];

  return (
    <section className="py-20 bg-warm-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-dark-text mb-4">
            Our Services
          </h2>
        </motion.div>

        <div className="space-y-16">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-ivory p-8 md:p-12 rounded-lg shadow-md"
            >
              <div className="flex items-start gap-6 mb-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-accent-bronze/10 rounded-full flex items-center justify-center">
                    <service.icon className="w-8 h-8 text-accent-bronze" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-3xl font-playfair font-bold text-dark-text mb-4">
                    {service.title}
                  </h3>
                  <p className="text-lg text-dark-text/80 font-worksans mb-6">
                    {service.description}
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-xl font-playfair font-semibold text-dark-text mb-4">
                    What We Deliver
                  </h4>
                  <ul className="space-y-2">
                    {service.deliverables.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-dark-text/80 font-worksans"
                      >
                        <CheckCircle className="w-5 h-5 text-accent-bronze flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xl font-playfair font-semibold text-dark-text mb-4">
                    Our Process
                  </h4>
                  <ol className="space-y-3">
                    {[
                      "Consultation: Understand your requirements, budget, and timeline",
                      "Concept Development: Create initial designs and options",
                      "Design Development: Refine selected concept with details",
                      "Documentation: Prepare construction drawings and specs",
                      "Execution Support: Coordinate with contractors and supervise",
                    ].map((step, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-dark-text/80 font-worksans"
                      >
                        <span className="flex-shrink-0 w-6 h-6 bg-accent-bronze text-ivory rounded-full flex items-center justify-center text-sm font-semibold">
                          {i + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>

                  <div className="mt-6 p-4 bg-warm-white rounded-lg">
                    <p className="text-sm font-worksans text-dark-text/70">
                      <strong className="text-dark-text">Ideal For:</strong>{" "}
                      {service.idealFor}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-accent-bronze font-worksans font-semibold hover:text-accent-gold transition-colors"
                >
                  Discuss Your {service.title} Project
                  <ArrowRight className="w-4 h-4" />
                </Link>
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
      title: "Client-Centric Design",
      description:
        "Every project begins with listening. We invest time understanding your needs, preferences, and constraints to deliver solutions that truly work for you.",
      icon: Users,
    },
    {
      title: "Technical Excellence",
      description:
        "Our team combines creative vision with technical rigor, ensuring designs that are both inspiring and buildable within budget and timeline.",
      icon: Target,
    },
    {
      title: "Collaborative Process",
      description:
        "We believe in transparent communication and collaborative decision-making throughout the project lifecycle.",
      icon: Building2,
    },
    {
      title: "Quality Assurance",
      description:
        "Rigorous quality checks at every stage ensure the final outcome matches our exacting standards and your expectations.",
      icon: Award,
    },
  ];

  return (
    <section className="py-20 bg-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-dark-text mb-4">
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
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-warm-white p-8 rounded-lg"
            >
              <approach.icon className="w-10 h-10 text-accent-bronze mb-4" />
              <h3 className="text-2xl font-playfair font-bold text-dark-text mb-3">
                {approach.title}
              </h3>
              <p className="text-dark-text/80 font-worksans">
                {approach.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function StatisticsSection() {
  const stats = [
    { label: "Total Projects", value: "148+" },
    { label: "Residential", value: "59" },
    { label: "Commercial", value: "44" },
    { label: "Institutional", value: "29" },
    { label: "Total Area", value: "87,622 sq.ft" },
  ];

  return (
    <section className="py-20 bg-dark-text text-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-4">
            Project Statistics
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-playfair font-bold text-accent-bronze mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-warm-white/80 font-worksans">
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
    <section className="py-20 bg-warm-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-dark-text mb-6">
            Ready to Begin?
          </h2>
          <p className="text-xl text-dark-text/70 font-worksans mb-8">
            Tell us about your project and let&apos;s explore how we can help
            bring your vision to life.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-accent-bronze text-ivory px-10 py-4 rounded-md font-worksans font-semibold hover:bg-accent-gold transition-all transform hover:scale-105 shadow-lg"
          >
            Get a Free Consultation
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
