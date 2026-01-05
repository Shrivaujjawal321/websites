"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle,
  FileText,
  Users,
  Settings,
  Sparkles,
} from "lucide-react";
import { GridPattern } from "@/components/ui/animated-grid";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const services = [
  {
    title: "Heritage Conservation",
    description:
      "Preserve architectural heritage while adapting historic structures for contemporary use and relevance.",
    image: "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=800&q=80",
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
        description: "Understand your requirements, budget, and timeline",
      },
      {
        step: "Concept Development",
        description: "Create initial designs and options",
      },
      {
        step: "Design Development",
        description: "Refine selected concept with details",
      },
      {
        step: "Documentation",
        description: "Prepare construction drawings and specs",
      },
      {
        step: "Execution Support",
        description: "Coordinate with contractors and supervise",
      },
    ],
    idealFor: "Property owners of historic buildings and conservation bodies",
  },
  {
    title: "Landscape Architecture",
    description:
      "Design outdoor spaces that harmonize with architecture and enhance the natural environment.",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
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
        description: "Understand your requirements, budget, and timeline",
      },
      {
        step: "Concept Development",
        description: "Create initial designs and options",
      },
      {
        step: "Design Development",
        description: "Refine selected concept with details",
      },
      {
        step: "Documentation",
        description: "Prepare construction drawings and specs",
      },
      {
        step: "Execution Support",
        description: "Coordinate with contractors and supervise",
      },
    ],
    idealFor: "Clients seeking professional landscape architecture solutions",
  },
];

const approach = [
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
    icon: Settings,
  },
  {
    title: "Collaborative Process",
    description:
      "We believe in transparent communication and collaborative decision-making throughout the project lifecycle.",
    icon: Sparkles,
  },
  {
    title: "Quality Assurance",
    description:
      "Rigorous quality checks at every stage ensure the final outcome matches our exacting standards and your expectations.",
    icon: CheckCircle,
  },
];

const stats = [
  { label: "Total Projects", value: "86+" },
  { label: "Residential", value: "34 projects" },
  { label: "Commercial", value: "25 projects" },
  { label: "Institutional", value: "17 projects" },
];

export default function Services() {
  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-hunter-900 text-white overflow-hidden">
        <GridPattern className="opacity-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              visible: {
                transition: {
                  staggerChildren: 0.2,
                },
              },
            }}
            className="text-center"
          >
            <motion.h1
              variants={fadeInUp}
              className="font-heading text-5xl md:text-6xl mb-6"
            >
              Comprehensive Architectural Services
            </motion.h1>
            <motion.p
              variants={fadeInUp}
              className="font-body text-xl md:text-2xl text-hunter-100 max-w-3xl mx-auto"
            >
              From concept to completion, we deliver excellence at every stage
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="font-body text-lg text-hunter-700 max-w-4xl mx-auto leading-relaxed">
              At Shweta Rao Architecture Studio, we offer a complete range of
              architectural services tailored to meet diverse project requirements.
              With 16 years of experience and 86+ successful projects, our team
              delivers solutions that balance creativity, functionality, and
              sustainability.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Detailed Services */}
      {services.map((service, index) => (
        <section
          key={service.title}
          className={`py-20 ${index % 2 === 0 ? "bg-hunter-50" : ""}`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div
              className={`grid md:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? "md:flex-row-reverse" : ""
              }`}
            >
              <motion.div
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={index % 2 === 1 ? "md:order-2" : ""}
              >
                <h2 className="font-heading text-4xl text-hunter-800 mb-4">
                  {service.title}
                </h2>
                <p className="font-body text-lg text-hunter-700 mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Deliverables */}
                <div className="mb-6">
                  <h3 className="font-heading text-2xl text-hunter-800 mb-4">
                    What We Deliver
                  </h3>
                  <ul className="space-y-2">
                    {service.deliverables.map((item, idx) => (
                      <li key={idx} className="flex items-start space-x-2">
                        <CheckCircle className="text-hunter-600 flex-shrink-0 mt-1" size={20} />
                        <span className="font-body text-hunter-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Ideal For */}
                <div className="bg-hunter-100 p-4 rounded-lg">
                  <p className="font-body text-hunter-800">
                    <strong>Ideal For:</strong> {service.idealFor}
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: index % 2 === 0 ? 30 : -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={`${index % 2 === 1 ? "md:order-1" : ""}`}
              >
                <div className="relative h-[500px] rounded-lg overflow-hidden shadow-2xl mb-6">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Process */}
                <div className="bg-white p-6 rounded-lg shadow-lg">
                  <h3 className="font-heading text-2xl text-hunter-800 mb-4">
                    Our Process
                  </h3>
                  <ol className="space-y-3">
                    {service.process.map((step, idx) => (
                      <li key={idx} className="flex space-x-3">
                        <span className="flex-shrink-0 w-8 h-8 bg-hunter-600 text-white rounded-full flex items-center justify-center font-body font-bold">
                          {idx + 1}
                        </span>
                        <div>
                          <strong className="font-heading text-hunter-800">
                            {step.step}:
                          </strong>
                          <span className="font-body text-hunter-700 ml-2">
                            {step.description}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              </motion.div>
            </div>

            <div className="text-center mt-8">
              <Link
                href="/contact"
                className="bg-hunter-600 text-white px-8 py-3 rounded-md hover:bg-hunter-700 transition-colors font-body font-medium inline-flex items-center"
              >
                Discuss Your {service.title} Project{" "}
                <ArrowRight className="ml-2" size={20} />
              </Link>
            </div>
          </div>
        </section>
      ))}

      {/* Our Approach */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-4xl md:text-5xl text-hunter-800 mb-4">
              Our Approach
            </h2>
            <p className="font-body text-lg text-hunter-600 max-w-3xl mx-auto">
              How we deliver exceptional architectural solutions
            </p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {approach.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-6 rounded-lg shadow-lg"
              >
                <item.icon className="w-12 h-12 mb-4 text-hunter-600" />
                <h3 className="font-heading text-xl text-hunter-800 mb-3">
                  {item.title}
                </h3>
                <p className="font-body text-hunter-600 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Statistics */}
      <section className="py-20 bg-hunter-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-4xl md:text-5xl text-hunter-800 mb-4">
              Project Statistics
            </h2>
            <p className="font-body text-lg text-hunter-600 max-w-2xl mx-auto">
              A track record of successful project delivery
            </p>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center bg-white p-6 rounded-lg shadow-md"
              >
                <FileText className="w-12 h-12 mx-auto mb-4 text-hunter-600" />
                <div className="font-heading text-3xl text-hunter-800 mb-2">
                  {stat.value}
                </div>
                <div className="font-body text-hunter-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-8">
            <p className="font-body text-lg text-hunter-700">
              <strong>Total Area Designed:</strong> 430,669 sq.ft
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-hunter-800 text-white relative overflow-hidden">
        <GridPattern className="opacity-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-4xl md:text-5xl mb-6">
              Ready to Begin?
            </h2>
            <p className="font-body text-xl text-hunter-100 mb-8 max-w-2xl mx-auto">
              Tell us about your project and let's explore how we can help bring
              your vision to life.
            </p>
            <Link
              href="/contact"
              className="bg-white text-hunter-800 px-8 py-4 rounded-md hover:bg-hunter-50 transition-colors font-body font-medium inline-flex items-center"
            >
              Get a Free Consultation <ArrowRight className="ml-2" size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
