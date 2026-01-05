"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { AnimatedGrid } from "@/components/ui/animated-grid";
import {
  Hotel,
  Landmark,
  Trees,
  FileText,
  Eye,
  ClipboardCheck,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    icon: Hotel,
    title: "Hospitality Design",
    description:
      "Professional hospitality design services delivered with expertise, innovation, and attention to detail that defines Nexus Associates. We create memorable experiences through thoughtful spatial planning and aesthetic excellence.",
    features: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Project coordination and supervision",
      "Interior design and space planning",
      "Lighting and ambiance design",
    ],
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
  },
  {
    icon: Landmark,
    title: "Heritage Conservation",
    description:
      "Professional heritage conservation services delivered with expertise, innovation, and attention to detail that defines Nexus Associates. We preserve historical significance while ensuring structural integrity and modern functionality.",
    features: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Project coordination and supervision",
      "Historical research and analysis",
      "Restoration planning and execution",
    ],
    image: "https://images.unsplash.com/photo-1513581166391-887a96ddeafd?w=800&q=80",
  },
  {
    icon: Trees,
    title: "Landscape Architecture",
    description:
      "Professional landscape architecture services delivered with expertise, innovation, and attention to detail that defines Nexus Associates. We integrate natural elements with built environments to create harmonious outdoor spaces.",
    features: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Project coordination and supervision",
      "Sustainable landscape planning",
      "Hardscape and softscape design",
    ],
    image: "https://images.unsplash.com/photo-1558904541-efa843a96f01?w=800&q=80",
  },
];

const process = [
  {
    icon: FileText,
    title: "Consultation",
    description:
      "We begin with understanding your vision, requirements, and project goals.",
  },
  {
    icon: Eye,
    title: "Design Development",
    description:
      "Our team creates detailed designs with 3D visualizations for your approval.",
  },
  {
    icon: ClipboardCheck,
    title: "Implementation",
    description:
      "We oversee project execution ensuring quality and adherence to design.",
  },
];

export default function Services() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-dustyBlue-900 to-primary-dark text-white overflow-hidden">
        <AnimatedGrid
          className="opacity-20"
          lineColor="rgba(255, 255, 255, 0.2)"
          dotColor="rgba(255, 255, 255, 0.3)"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold mb-6">
              Our Services
            </h1>
            <p className="text-xl md:text-2xl font-body text-dustyBlue-100">
              Comprehensive architectural services tailored to meet your unique
              requirements
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-6">
                    <service.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h2 className="text-4xl md:text-5xl font-heading font-bold text-primary mb-6">
                    {service.title}
                  </h2>
                  <p className="text-lg font-body text-gray-700 mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <div className="mb-8">
                    <h4 className="text-xl font-heading font-semibold text-primary mb-4">
                      What We Deliver
                    </h4>
                    <ul className="space-y-3">
                      {service.features.map((feature, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-3 font-body text-gray-600"
                        >
                          <ArrowRight className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-dustyBlue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-primary mb-4">
              Our Process
            </h2>
            <p className="text-lg font-body text-gray-600 max-w-2xl mx-auto">
              A streamlined approach to bringing your architectural vision to
              life
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {process.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 h-full">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-full mb-6">
                    <step.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="absolute -top-4 -right-4 w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-heading font-bold text-xl">
                    {index + 1}
                  </div>
                  <h3 className="text-2xl font-heading font-bold text-primary mb-4">
                    {step.title}
                  </h3>
                  <p className="font-body text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-primary-dark text-white relative overflow-hidden">
        <AnimatedGrid
          className="opacity-20"
          lineColor="rgba(255, 255, 255, 0.2)"
          dotColor="rgba(255, 255, 255, 0.3)"
        />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-heading font-bold mb-6"
          >
            Start Your Project Today
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-xl font-body mb-8 text-dustyBlue-100"
          >
            Contact us to discuss your requirements and get a free consultation.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary hover:bg-dustyBlue-50 rounded-lg font-body font-semibold text-lg transition-all duration-300 group"
            >
              Contact Us
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
