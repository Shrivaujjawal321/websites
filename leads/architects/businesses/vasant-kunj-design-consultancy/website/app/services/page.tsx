"use client";

import { motion } from "framer-motion";
import { GridPattern } from "@/components/ui/animated-grid-pattern";
import { GraduationCap, Home, Building, Trees, CheckCircle } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const services = [
  {
    icon: GraduationCap,
    title: "Educational Spaces",
    description:
      "Professional educational spaces services delivered with expertise, innovation, and attention to detail that defines Vasant Kunj Design Consultancy.",
    deliverables: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Project coordination and supervision",
      "Space planning and optimization",
      "Sustainable design integration",
    ],
    color: "vermillion",
  },
  {
    icon: Home,
    title: "Residential Design",
    description:
      "Professional residential design services delivered with expertise, innovation, and attention to detail that defines Vasant Kunj Design Consultancy.",
    deliverables: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Project coordination and supervision",
      "Interior design consultation",
      "Material selection guidance",
    ],
    color: "amber",
  },
  {
    icon: Building,
    title: "Urban Planning",
    description:
      "Professional urban planning services delivered with expertise, innovation, and attention to detail that defines Vasant Kunj Design Consultancy.",
    deliverables: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Project coordination and supervision",
      "Zoning and regulatory compliance",
      "Community engagement strategies",
    ],
    color: "vermillion",
  },
  {
    icon: Trees,
    title: "Landscape Architecture",
    description:
      "Professional landscape architecture services delivered with expertise, innovation, and attention to detail that defines Vasant Kunj Design Consultancy.",
    deliverables: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Project coordination and supervision",
      "Ecological assessment",
      "Hardscape and softscape design",
    ],
    color: "amber",
  },
];

export default function ServicesPage() {
  return (
    <div className="pt-20">
      {/* Hero Section with Animated Grid */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-white">
        <div className="absolute inset-0 bg-white z-20 [mask-image:radial-gradient(transparent,white)] pointer-events-none" />
        <GridPattern />

        <div className="relative z-30 container mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold font-serif mb-6 text-transparent bg-clip-text bg-gradient-to-r from-vermillion-700 to-vermillion-500"
          >
            Our Services
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto"
          >
            Comprehensive architectural services tailored to meet your unique requirements
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="space-y-20">
            {services.map((service, index) => {
              const Icon = service.icon;
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className={cn(
                    "grid md:grid-cols-2 gap-12 items-center",
                    !isEven && "md:grid-flow-dense"
                  )}
                >
                  {/* Service Icon/Image */}
                  <div
                    className={cn(
                      "relative group",
                      !isEven && "md:col-start-2"
                    )}
                  >
                    <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-vermillion-50 to-amber-50">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="relative">
                          <div className="absolute inset-0 bg-vermillion-600 blur-3xl opacity-20 animate-pulse" />
                          <Icon className="relative w-48 h-48 text-vermillion-600" strokeWidth={1} />
                        </div>
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                  </div>

                  {/* Service Content */}
                  <div className={cn(!isEven && "md:col-start-1 md:row-start-1")}>
                    <div className="mb-4">
                      <span className="inline-block px-4 py-1 bg-vermillion-100 text-vermillion-700 rounded-full text-sm font-semibold">
                        Service {index + 1}
                      </span>
                    </div>
                    <h2 className="text-4xl font-bold font-serif mb-4 text-gray-900">
                      {service.title}
                    </h2>
                    <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                      {service.description}
                    </p>

                    <h3 className="text-xl font-semibold font-serif mb-4 text-gray-900">
                      What We Deliver
                    </h3>
                    <ul className="space-y-3 mb-8">
                      {service.deliverables.map((item, idx) => (
                        <li key={idx} className="flex items-start">
                          <CheckCircle className="w-5 h-5 text-vermillion-600 mr-3 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">{item}</span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      href="/contact"
                      className="inline-flex items-center px-6 py-3 bg-vermillion-600 text-white rounded-md hover:bg-vermillion-700 transition-colors font-semibold"
                    >
                      Get Started
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold font-serif mb-4 text-gray-900">
              Our Process
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              A systematic approach to bringing your vision to life
            </p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Discovery",
                description: "Understanding your vision, requirements, and constraints",
              },
              {
                step: "02",
                title: "Design",
                description: "Creating innovative solutions through iterative design",
              },
              {
                step: "03",
                title: "Development",
                description: "Detailed documentation and coordination with stakeholders",
              },
              {
                step: "04",
                title: "Delivery",
                description: "Supervision and support through project completion",
              },
            ].map((phase, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative group"
              >
                <div className="text-6xl font-bold font-serif text-vermillion-100 mb-4 group-hover:text-vermillion-200 transition-colors">
                  {phase.step}
                </div>
                <h3 className="text-2xl font-bold font-serif mb-3 text-gray-900">
                  {phase.title}
                </h3>
                <p className="text-gray-600">{phase.description}</p>
                {index < 3 && (
                  <div className="hidden md:block absolute top-12 right-0 transform translate-x-1/2 w-8 h-0.5 bg-vermillion-300" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-vermillion-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold font-serif mb-6">
              Start Your Project Today
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
              Contact us to discuss your requirements and get a free consultation
            </p>
            <Link
              href="/contact"
              className="inline-block px-8 py-4 bg-white text-vermillion-600 rounded-md hover:bg-gray-100 transition-colors font-semibold text-lg"
            >
              Contact Us
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
