"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";
import {
  Building2,
  Home,
  Hotel,
  FileCheck,
  Eye,
  PenTool,
  FileText,
  Hammer,
  CheckCircle2,
  Users,
  Target,
  Lightbulb,
  ShieldCheck,
} from "lucide-react";

const services = [
  {
    id: "healthcare",
    icon: Building2,
    title: "Healthcare Architecture",
    description:
      "Professional healthcare architecture services delivered with expertise, innovation, and attention to detail that defines Sanjay Chopra Planning Studio.",
    deliverables: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Technical drawings and specifications",
      "Project coordination and supervision",
      "Post-completion support",
    ],
    process: [
      {
        step: "Consultation",
        desc: "Understand your requirements, budget, and timeline",
      },
      {
        step: "Concept Development",
        desc: "Create initial designs and options",
      },
      {
        step: "Design Development",
        desc: "Refine selected concept with details",
      },
      {
        step: "Documentation",
        desc: "Prepare construction drawings and specs",
      },
      {
        step: "Execution Support",
        desc: "Coordinate with contractors and supervise",
      },
    ],
    idealFor: "Clients seeking professional healthcare architecture solutions",
  },
  {
    id: "residential",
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
      {
        step: "Consultation",
        desc: "Understand your requirements, budget, and timeline",
      },
      {
        step: "Concept Development",
        desc: "Create initial designs and options",
      },
      {
        step: "Design Development",
        desc: "Refine selected concept with details",
      },
      {
        step: "Documentation",
        desc: "Prepare construction drawings and specs",
      },
      {
        step: "Execution Support",
        desc: "Coordinate with contractors and supervise",
      },
    ],
    idealFor: "Homeowners, developers, and investors looking for bespoke living spaces",
  },
  {
    id: "hospitality",
    icon: Hotel,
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
      {
        step: "Consultation",
        desc: "Understand your requirements, budget, and timeline",
      },
      {
        step: "Concept Development",
        desc: "Create initial designs and options",
      },
      {
        step: "Design Development",
        desc: "Refine selected concept with details",
      },
      {
        step: "Documentation",
        desc: "Prepare construction drawings and specs",
      },
      {
        step: "Execution Support",
        desc: "Coordinate with contractors and supervise",
      },
    ],
    idealFor: "Clients seeking professional hospitality design solutions",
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
    icon: Target,
    title: "Technical Excellence",
    description:
      "Our team combines creative vision with technical rigor, ensuring designs that are both inspiring and buildable within budget and timeline.",
  },
  {
    icon: Lightbulb,
    title: "Collaborative Process",
    description:
      "We believe in transparent communication and collaborative decision-making throughout the project lifecycle.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Assurance",
    description:
      "Rigorous quality checks at every stage ensure the final outcome matches our exacting standards and your expectations.",
  },
];

const stats = [
  { label: "Total Projects", value: "92+" },
  { label: "Residential", value: "36 projects" },
  { label: "Commercial", value: "27 projects" },
  { label: "Institutional", value: "18 projects" },
  { label: "Total Area", value: "355,882 sq.ft" },
];

export default function Services() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center bg-gradient-to-br from-caribbean-primary to-caribbean-dark overflow-hidden">
        <AnimatedGridPattern
          numSquares={30}
          maxOpacity={0.2}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(500px_circle_at_center,white,transparent)]",
            "inset-x-0 inset-y-[-30%] h-[200%]"
          )}
        />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center text-white space-y-6"
          >
            <h1 className="text-5xl md:text-7xl font-bold">Our Services</h1>
            <p className="text-xl md:text-2xl text-caribbean-light max-w-3xl mx-auto">
              From concept to completion, we deliver excellence at every stage
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center mb-16"
          >
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
              At Sanjay Chopra Planning Studio, we offer a complete range of architectural services
              tailored to meet diverse project requirements. With 20 years of experience and 92+
              successful projects, our team delivers solutions that balance creativity,
              functionality, and sustainability.
            </p>
          </motion.div>

          {/* Services Detail */}
          <div className="space-y-20">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.id}
                  id={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }}
                  className="scroll-mt-24"
                >
                  <div className="bg-gradient-to-br from-gray-50 to-white p-8 md:p-12 rounded-2xl shadow-lg">
                    <div className="flex items-center space-x-4 mb-6">
                      <div className="w-16 h-16 bg-gradient-to-br from-caribbean-primary to-caribbean-dark rounded-xl flex items-center justify-center">
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                        {service.title}
                      </h2>
                    </div>

                    <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                      {service.description}
                    </p>

                    <div className="grid md:grid-cols-2 gap-8 mb-8">
                      {/* What We Deliver */}
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                          <FileCheck className="w-6 h-6 text-caribbean-primary mr-2" />
                          What We Deliver
                        </h3>
                        <ul className="space-y-3">
                          {service.deliverables.map((item, i) => (
                            <li key={i} className="flex items-start space-x-2">
                              <CheckCircle2 className="w-5 h-5 text-caribbean-primary mt-0.5 flex-shrink-0" />
                              <span className="text-gray-700">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Our Process */}
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                          <PenTool className="w-6 h-6 text-caribbean-primary mr-2" />
                          Our Process
                        </h3>
                        <ol className="space-y-3">
                          {service.process.map((step, i) => (
                            <li key={i} className="flex items-start space-x-3">
                              <span className="flex-shrink-0 w-6 h-6 bg-caribbean-primary text-white rounded-full flex items-center justify-center text-sm font-bold">
                                {i + 1}
                              </span>
                              <div>
                                <span className="font-semibold text-gray-900">
                                  {step.step}:
                                </span>{" "}
                                <span className="text-gray-700">{step.desc}</span>
                              </div>
                            </li>
                          ))}
                        </ol>
                      </div>
                    </div>

                    {/* Ideal For */}
                    <div className="bg-caribbean-primary/10 p-6 rounded-xl">
                      <h3 className="text-lg font-bold text-gray-900 mb-2">Ideal For</h3>
                      <p className="text-gray-700">{service.idealFor}</p>
                    </div>

                    {/* CTA */}
                    <div className="mt-8 text-center">
                      <Link href="/contact">
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="px-8 py-3 bg-gradient-to-r from-caribbean-primary to-caribbean-dark text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-shadow duration-300"
                        >
                          Discuss Your {service.title} Project
                        </motion.button>
                      </Link>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Our Approach</h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {approaches.map((approach, index) => {
              const Icon = approach.icon;
              return (
                <motion.div
                  key={approach.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow"
                >
                  <Icon className="w-12 h-12 text-caribbean-primary mb-4" />
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{approach.title}</h3>
                  <p className="text-gray-700 leading-relaxed">{approach.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Project Statistics */}
      <section className="py-20 bg-gradient-to-br from-caribbean-primary to-caribbean-dark text-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Project Statistics</h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 max-w-5xl mx-auto">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-bold mb-2 text-caribbean-light">
                  {stat.value}
                </div>
                <div className="text-sm md:text-base">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center space-y-6 max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">Ready to Begin?</h2>
            <p className="text-xl text-gray-600">
              Tell us about your project and let's explore how we can help bring your vision to
              life.
            </p>
            <Link href="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-gradient-to-r from-caribbean-primary to-caribbean-dark text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-shadow duration-300 text-lg"
              >
                Get a Free Consultation
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
