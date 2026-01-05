"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Building2, HeartPulse, GraduationCap, CheckCircle2, ArrowRight } from "lucide-react";

const services = [
  {
    title: "Hospitality Design",
    icon: Building2,
    description: "Professional hospitality design services delivered with expertise, innovation, and attention to detail that defines Manish Reddy Planning Consultants.",
    features: [
      "Hotel and resort architecture",
      "Restaurant and cafe design",
      "Guest experience optimization",
      "Brand identity integration",
      "Sustainable hospitality solutions",
    ],
    deliverables: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Project coordination and supervision",
    ],
  },
  {
    title: "Healthcare Architecture",
    icon: HeartPulse,
    description: "Professional healthcare architecture services delivered with expertise, innovation, and attention to detail that defines Manish Reddy Planning Consultants.",
    features: [
      "Hospital and clinic design",
      "Healing environment planning",
      "Medical facility compliance",
      "Patient-centered spaces",
      "Healthcare technology integration",
    ],
    deliverables: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Project coordination and supervision",
    ],
  },
  {
    title: "Educational Spaces",
    icon: GraduationCap,
    description: "Professional educational spaces services delivered with expertise, innovation, and attention to detail that defines Manish Reddy Planning Consultants.",
    features: [
      "School and university design",
      "Learning environment optimization",
      "Flexible classroom planning",
      "Campus master planning",
      "Educational technology integration",
    ],
    deliverables: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Project coordination and supervision",
    ],
  },
];

export default function Services() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-b from-primary-50 to-primary-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-primary-800 mb-6">
              Our Services
            </h1>
            <p className="text-xl text-primary-700">
              Comprehensive architectural services tailored to meet your unique requirements
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Detail */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="grid lg:grid-cols-2 gap-12 items-center"
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="bg-primary-50 p-12 rounded-2xl flex items-center justify-center">
                    <service.icon className="h-48 w-48 text-primary-600" />
                  </div>
                </div>
                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <h2 className="text-4xl font-bold text-primary-800 mb-4">
                    {service.title}
                  </h2>
                  <p className="text-lg text-gray-700 mb-6">
                    {service.description}
                  </p>

                  <div className="mb-6">
                    <h3 className="text-xl font-semibold text-primary-700 mb-3">
                      Key Features
                    </h3>
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="h-6 w-6 text-primary-600 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-primary-700 mb-3">
                      What We Deliver
                    </h3>
                    <ul className="space-y-2">
                      {service.deliverables.map((deliverable, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="h-6 w-6 text-primary-600 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">{deliverable}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-primary-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-primary-800 mb-4">
              Our Process
            </h2>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">
              A systematic approach to delivering exceptional results
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {[
              {
                step: "01",
                title: "Consultation",
                description: "Understanding your vision, requirements, and goals",
              },
              {
                step: "02",
                title: "Concept Design",
                description: "Creating initial design concepts and proposals",
              },
              {
                step: "03",
                title: "Development",
                description: "Refining designs and preparing detailed documentation",
              },
              {
                step: "04",
                title: "Execution",
                description: "Project supervision and quality assurance",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-6 rounded-lg shadow-md"
              >
                <div className="text-5xl font-bold text-primary-200 mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold text-primary-800 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-b from-white to-primary-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-primary-800 mb-6">
              Start Your Project Today
            </h2>
            <p className="text-xl text-primary-700 mb-8 max-w-2xl mx-auto">
              Contact us to discuss your requirements and get a free consultation
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-8 py-4 text-base font-semibold text-primary-foreground shadow-sm hover:bg-primary/90 transition-colors"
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
