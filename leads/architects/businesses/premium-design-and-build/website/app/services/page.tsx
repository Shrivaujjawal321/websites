"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";
import {
  ArrowRight,
  CheckCircle2,
  Building2,
  Heart,
  Hotel,
  FileText,
  Palette,
  HardHat
} from "lucide-react";

const services = [
  {
    title: "Interior Architecture",
    icon: Building2,
    description:
      "Professional interior architecture services delivered with expertise, innovation, and attention to detail that defines Premium Design & Build.",
    features: [
      "Space Planning & Optimization",
      "Material Selection & Specification",
      "Custom Furniture Design",
      "Lighting Design",
    ],
    deliverables: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Project coordination and supervision",
    ],
  },
  {
    title: "Healthcare Architecture",
    icon: Heart,
    description:
      "Professional healthcare architecture services delivered with expertise, innovation, and attention to detail that defines Premium Design & Build.",
    features: [
      "Patient-Centric Design",
      "Regulatory Compliance",
      "Infection Control Planning",
      "Equipment Planning",
    ],
    deliverables: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Project coordination and supervision",
    ],
  },
  {
    title: "Hospitality Design",
    icon: Hotel,
    description:
      "Create memorable hospitality experiences through architecture that delights guests and drives business success.",
    features: [
      "Brand Experience Design",
      "Guest Journey Mapping",
      "Operational Efficiency",
      "Sustainable Solutions",
    ],
    deliverables: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Project coordination and supervision",
    ],
  },
];

const process = [
  {
    step: "01",
    title: "Initial Consultation",
    description:
      "We begin with understanding your vision, requirements, budget, and timeline through detailed discussions.",
    icon: FileText,
  },
  {
    step: "02",
    title: "Concept Development",
    description:
      "Our team develops initial concepts and presents design options that align with your goals.",
    icon: Palette,
  },
  {
    step: "03",
    title: "Design Refinement",
    description:
      "We refine the chosen concept through iterations, incorporating your feedback at every stage.",
    icon: Building2,
  },
  {
    step: "04",
    title: "Execution & Delivery",
    description:
      "Our team oversees the implementation, ensuring quality and adherence to the approved design.",
    icon: HardHat,
  },
];

export default function ServicesPage() {
  return (
    <div className="bg-white pt-20">
      {/* Hero Section */}
      <section className="relative py-24 bg-feldgrau-800 overflow-hidden">
        <AnimatedGridPattern
          numSquares={40}
          maxOpacity={0.2}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(600px_circle_at_center,white,transparent)]",
            "text-feldgrau-600"
          )}
        />
        <div className="mx-auto max-w-7xl px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-7xl font-heading font-bold text-white mb-6">
              Our Services
            </h1>
            <p className="text-xl text-feldgrau-200 max-w-2xl mx-auto">
              Comprehensive architectural services tailored to meet your unique requirements
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="space-y-16">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-feldgrau-50 border border-feldgrau-200 rounded-xl overflow-hidden hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Left Side - Main Info */}
                    <div className="p-8 lg:p-12">
                      <div className="flex items-center gap-4 mb-6">
                        <div className="w-16 h-16 bg-feldgrau-700 rounded-lg flex items-center justify-center">
                          <Icon className="h-8 w-8 text-white" />
                        </div>
                        <h2 className="text-3xl font-heading font-bold text-feldgrau-800">
                          {service.title}
                        </h2>
                      </div>

                      <p className="text-lg text-feldgrau-700 mb-8">
                        {service.description}
                      </p>

                      <div className="mb-8">
                        <h3 className="text-xl font-heading font-semibold text-feldgrau-800 mb-4">
                          Key Features
                        </h3>
                        <ul className="space-y-3">
                          {service.features.map((feature) => (
                            <li
                              key={feature}
                              className="flex items-start gap-3 text-feldgrau-700"
                            >
                              <CheckCircle2 className="h-5 w-5 text-feldgrau-600 mt-0.5 flex-shrink-0" />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Right Side - Deliverables */}
                    <div className="bg-white p-8 lg:p-12 flex flex-col justify-center">
                      <h3 className="text-2xl font-heading font-bold text-feldgrau-800 mb-6">
                        What We Deliver
                      </h3>
                      <ul className="space-y-4">
                        {service.deliverables.map((deliverable) => (
                          <li
                            key={deliverable}
                            className="flex items-start gap-3 text-feldgrau-700"
                          >
                            <div className="w-2 h-2 bg-feldgrau-600 rounded-full mt-2 flex-shrink-0" />
                            <span className="text-lg">{deliverable}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-feldgrau-50">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-feldgrau-800 mb-4">
              Our Process
            </h2>
            <p className="text-xl text-feldgrau-600 max-w-2xl mx-auto">
              A systematic approach to deliver exceptional results
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="relative"
                >
                  <div className="bg-white border border-feldgrau-200 rounded-lg p-6 hover:shadow-lg transition-shadow duration-300 h-full">
                    <div className="text-5xl font-heading font-bold text-feldgrau-300 mb-4">
                      {item.step}
                    </div>
                    <Icon className="h-8 w-8 text-feldgrau-600 mb-4" />
                    <h3 className="text-xl font-heading font-bold text-feldgrau-800 mb-3">
                      {item.title}
                    </h3>
                    <p className="text-feldgrau-600">{item.description}</p>
                  </div>
                  {index < process.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                      <ArrowRight className="h-6 w-6 text-feldgrau-300" />
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-feldgrau-800 text-white">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
              Start Your Project Today
            </h2>
            <p className="text-xl text-feldgrau-200 mb-8">
              Contact us to discuss your requirements and get a free consultation
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-md bg-feldgrau-500 px-8 py-3 text-lg font-semibold text-white shadow-lg hover:bg-feldgrau-400 transition-all duration-300"
            >
              Contact Us
              <ArrowRight className="h-5 w-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
