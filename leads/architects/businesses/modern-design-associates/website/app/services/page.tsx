"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { IconCloud } from "@/components/ui/icon-cloud";
import {
  GraduationCap,
  Leaf,
  FileText,
  Eye,
  Wrench,
  HeadphonesIcon,
  MessageSquare,
  Lightbulb,
  PenTool,
  FileCheck,
  Settings,
  ArrowRight,
  Building,
  Home,
  Store,
} from "lucide-react";

const services = [
  {
    title: "Educational Spaces",
    description: "Professional educational spaces services delivered with expertise, innovation, and attention to detail that defines Modern Design Associates.",
    icon: <GraduationCap className="w-12 h-12" />,
    color: "from-brick to-terracotta",
    process: [
      "Consultation: Understand your requirements, budget, and timeline",
      "Concept Development: Create initial designs and options",
      "Design Development: Refine selected concept with details",
      "Documentation: Prepare construction drawings and specs",
      "Execution Support: Coordinate with contractors and supervise",
    ],
    idealFor: "Clients seeking professional educational spaces solutions",
  },
  {
    title: "Sustainable Architecture",
    description: "Build responsibly with green design principles that reduce environmental impact while maximizing efficiency.",
    icon: <Leaf className="w-12 h-12" />,
    color: "from-terracotta to-brick",
    process: [
      "Consultation: Understand your requirements, budget, and timeline",
      "Concept Development: Create initial designs and options",
      "Design Development: Refine selected concept with details",
      "Documentation: Prepare construction drawings and specs",
      "Execution Support: Coordinate with contractors and supervise",
    ],
    idealFor: "Organizations committed to environmental responsibility",
  },
];

const deliverables = [
  { icon: <FileText />, label: "Comprehensive design documentation" },
  { icon: <Eye />, label: "3D visualizations and renderings" },
  { icon: <PenTool />, label: "Technical drawings and specifications" },
  { icon: <Settings />, label: "Project coordination and supervision" },
  { icon: <HeadphonesIcon />, label: "Post-completion support" },
];

const approachItems = [
  {
    title: "Client-Centric Design",
    description: "Every project begins with listening. We invest time understanding your needs, preferences, and constraints to deliver solutions that truly work for you.",
    icon: <MessageSquare className="w-8 h-8" />,
  },
  {
    title: "Technical Excellence",
    description: "Our team combines creative vision with technical rigor, ensuring designs that are both inspiring and buildable within budget and timeline.",
    icon: <Wrench className="w-8 h-8" />,
  },
  {
    title: "Collaborative Process",
    description: "We believe in transparent communication and collaborative decision-making throughout the project lifecycle.",
    icon: <Lightbulb className="w-8 h-8" />,
  },
  {
    title: "Quality Assurance",
    description: "Rigorous quality checks at every stage ensure the final outcome matches our exacting standards and your expectations.",
    icon: <FileCheck className="w-8 h-8" />,
  },
];

const stats = [
  { icon: <Building />, label: "Total Projects", value: "72+" },
  { icon: <Home />, label: "Residential", value: "28 projects" },
  { icon: <Store />, label: "Commercial", value: "21 projects" },
  { icon: <GraduationCap />, label: "Institutional", value: "14 projects" },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-32 bg-gradient-to-br from-brick via-terracotta to-brick text-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="font-sanchez text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
              Comprehensive Architectural Services
            </h1>
            <p className="font-ruda text-xl md:text-2xl text-white/90">
              From concept to completion, we deliver excellence at every stage
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center mb-16"
          >
            <p className="font-ruda text-lg text-dark/80 leading-relaxed">
              At Modern Design Associates, we offer a complete range of architectural services tailored to meet diverse project requirements. With 24 years of experience and 72+ successful projects, our team delivers solutions that balance creativity, functionality, and sustainability.
            </p>
          </motion.div>

          <IconCloud />
        </div>
      </section>

      {/* Detailed Services */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-brick/5 to-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="space-y-20">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="max-w-6xl mx-auto"
              >
                <div className={`bg-gradient-to-br ${service.color} text-white p-8 md:p-12 rounded-2xl shadow-2xl mb-8`}>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="flex-shrink-0">
                      {service.icon}
                    </div>
                    <h2 className="font-sanchez text-3xl md:text-4xl font-bold">
                      {service.title}
                    </h2>
                  </div>
                  <p className="font-ruda text-lg md:text-xl leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* What We Deliver */}
                  <div className="bg-white p-8 rounded-2xl shadow-lg border border-brick/10">
                    <h3 className="font-sanchez text-2xl font-bold text-dark mb-6">
                      What We Deliver
                    </h3>
                    <ul className="space-y-4">
                      {deliverables.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <div className="flex-shrink-0 text-brick mt-1">
                            {item.icon}
                          </div>
                          <span className="font-ruda text-dark/80">
                            {item.label}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Our Process */}
                  <div className="bg-white p-8 rounded-2xl shadow-lg border border-brick/10">
                    <h3 className="font-sanchez text-2xl font-bold text-dark mb-6">
                      Our Process
                    </h3>
                    <ol className="space-y-4">
                      {service.process.map((step, idx) => (
                        <li key={idx} className="flex gap-4">
                          <div className="flex-shrink-0 w-8 h-8 rounded-full bg-brick text-white flex items-center justify-center font-bold text-sm">
                            {idx + 1}
                          </div>
                          <p className="font-ruda text-dark/80 pt-1">
                            {step}
                          </p>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>

                <div className="mt-8 bg-gradient-to-br from-brick/10 to-terracotta/10 p-6 rounded-xl border border-brick/20">
                  <p className="font-ruda text-dark/80">
                    <strong className="text-brick">Ideal For:</strong> {service.idealFor}
                  </p>
                </div>

                <div className="mt-6 text-center">
                  <Link href="/contact">
                    <Button className="bg-brick hover:bg-brick/90 text-white px-8 py-4 text-lg font-semibold rounded-lg">
                      Discuss Your {service.title} Project
                      <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-sanchez text-4xl md:text-5xl font-bold text-dark mb-4">
              Our Approach
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {approachItems.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-brick/10"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-brick/10 text-brick mb-6">
                  {item.icon}
                </div>
                <h3 className="font-sanchez text-2xl font-bold text-dark mb-4">
                  {item.title}
                </h3>
                <p className="font-ruda text-dark/70 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Statistics */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-brick to-terracotta text-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-sanchez text-4xl md:text-5xl font-bold mb-4">
              Project Statistics
            </h2>
            <p className="font-ruda text-xl text-white/90">
              Total Area: 155,579 sq.ft
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-full bg-white/20 text-white mb-4">
                  {React.cloneElement(stat.icon as React.ReactElement, {
                    className: "w-8 h-8 md:w-10 md:h-10",
                  })}
                </div>
                <div className="font-sanchez text-2xl md:text-3xl font-bold mb-2">
                  {stat.value}
                </div>
                <div className="font-ruda text-sm md:text-base text-white/80">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-dark text-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-sanchez text-4xl md:text-5xl font-bold mb-6">
              Ready to Begin?
            </h2>
            <p className="font-ruda text-xl text-white/80 mb-8 max-w-2xl mx-auto">
              Tell us about your project and let's explore how we can help bring your vision to life.
            </p>
            <Link href="/contact">
              <Button className="bg-brick hover:bg-brick/90 text-white px-10 py-6 text-lg font-semibold rounded-lg shadow-lg">
                Get a Free Consultation
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
