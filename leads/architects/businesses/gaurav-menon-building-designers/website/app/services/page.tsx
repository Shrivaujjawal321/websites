"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Building2, Map, Trees, CheckCircle2, Users, Target, Lightbulb, Shield } from "lucide-react";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";

export default function ServicesPage() {
  return (
    <div className="pt-20">
      {/* Hero Section with Animated Grid Pattern */}
      <section className="relative py-32 overflow-hidden bg-dark">
        <AnimatedGridPattern
          numSquares={30}
          maxOpacity={0.2}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(500px_circle_at_center,white,transparent)]",
            "inset-x-0 inset-y-[-30%] h-[200%] skew-y-12 fill-primary/30 stroke-primary/30"
          )}
        />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center text-white"
          >
            <h1 className="text-5xl md:text-6xl font-vollkorn font-bold mb-6">
              Comprehensive Architectural Services
            </h1>
            <p className="text-xl text-gray-300">
              From concept to completion, we deliver excellence at every stage
            </p>
          </motion.div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-lg text-dark-lighter leading-relaxed"
            >
              At Gaurav Menon Building Designers, we offer a complete range of architectural services
              tailored to meet diverse project requirements. With 20 years of experience and 103+
              successful projects, our team delivers solutions that balance creativity, functionality,
              and sustainability.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Services */}
      <ServicesSection />

      {/* Our Approach */}
      <ApproachSection />

      {/* Project Statistics */}
      <StatsSection />

      {/* CTA */}
      <CTASection />
    </div>
  );
}

function ServicesSection() {
  const services = [
    {
      icon: <Building2 className="w-12 h-12" />,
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
      icon: <Map className="w-12 h-12" />,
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
      icon: <Trees className="w-12 h-12" />,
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
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-20">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl shadow-lg p-8 md:p-12 border border-caramel/10"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="text-primary">{service.icon}</div>
                <h2 className="text-3xl md:text-4xl font-vollkorn font-bold text-dark">
                  {service.title}
                </h2>
              </div>

              <p className="text-lg text-dark-lighter mb-8 leading-relaxed">
                {service.description}
              </p>

              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div>
                  <h3 className="text-xl font-vollkorn font-semibold text-dark mb-4">
                    What We Deliver
                  </h3>
                  <ul className="space-y-2">
                    {service.deliverables.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-dark-lighter">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-vollkorn font-semibold text-dark mb-4">
                    Our Process
                  </h3>
                  <ol className="space-y-2">
                    {service.process.map((step, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-sm font-bold">
                          {i + 1}
                        </span>
                        <span className="text-dark-lighter pt-0.5">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              <div className="bg-primary/5 rounded-lg p-6 mb-6">
                <p className="text-dark-lighter">
                  <strong className="text-dark">Ideal For:</strong> {service.idealFor}
                </p>
              </div>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-primary hover:text-caramel font-cabin font-semibold text-lg transition-colors duration-300"
              >
                Discuss Your {service.title} Project
                <ArrowRight className="w-5 h-5" />
              </Link>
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
      icon: <Users className="w-8 h-8" />,
      title: "Client-Centric Design",
      description:
        "Every project begins with listening. We invest time understanding your needs, preferences, and constraints to deliver solutions that truly work for you.",
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Technical Excellence",
      description:
        "Our team combines creative vision with technical rigor, ensuring designs that are both inspiring and buildable within budget and timeline.",
    },
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: "Collaborative Process",
      description:
        "We believe in transparent communication and collaborative decision-making throughout the project lifecycle.",
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Quality Assurance",
      description:
        "Rigorous quality checks at every stage ensure the final outcome matches our exacting standards and your expectations.",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-vollkorn font-bold text-dark mb-4">
            Our Approach
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {approaches.map((approach, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                {approach.icon}
              </div>
              <h3 className="text-xl font-vollkorn font-semibold text-dark mb-3">
                {approach.title}
              </h3>
              <p className="text-dark-lighter">{approach.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function StatsSection() {
  const stats = [
    { label: "Total Projects", value: "103+" },
    { label: "Residential", value: "41" },
    { label: "Commercial", value: "30" },
    { label: "Institutional", value: "20" },
  ];

  return (
    <section className="py-20 bg-dark text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-vollkorn font-bold text-center mb-12"
        >
          Project Statistics
        </motion.h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-5xl md:text-6xl font-vollkorn font-bold text-primary mb-2">
                {stat.value}
              </div>
              <div className="text-gray-400 font-cabin">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-2xl font-vollkorn text-gray-300">
            Total Area: <span className="text-primary font-bold">167,865 sq.ft</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-20 bg-gradient-to-br from-primary via-caramel to-primary text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-vollkorn font-bold mb-6">Ready to Begin?</h2>
          <p className="text-xl mb-8 opacity-90">
            Tell us about your project and let's explore how we can help bring your vision to life.
          </p>
          <Link
            href="/contact"
            className="inline-block px-10 py-4 bg-white text-primary rounded-md font-cabin font-bold text-lg hover:bg-dark hover:text-white transition-all duration-300 shadow-xl"
          >
            Get a Free Consultation
          </Link>
        </div>
      </div>
    </section>
  );
}
