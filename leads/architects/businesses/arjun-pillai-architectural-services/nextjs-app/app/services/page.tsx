"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export default function ServicesPage() {
  const services = [
    {
      title: "Healthcare Architecture",
      icon: "🏥",
      description:
        "Professional healthcare architecture services delivered with expertise, innovation, and attention to detail that defines Arjun Pillai Architectural Services.",
      features: [
        "Patient-centered facility design",
        "Infection control planning",
        "Medical equipment integration",
        "Healing environment creation",
        "Regulatory compliance expertise",
      ],
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
        "Construction administration",
      ],
    },
    {
      title: "Urban Planning",
      icon: "🏙️",
      description:
        "Professional urban planning services delivered with expertise, innovation, and attention to detail that defines Arjun Pillai Architectural Services.",
      features: [
        "Master planning and zoning",
        "Transit-oriented development",
        "Community engagement strategies",
        "Sustainable urban growth",
        "Public space design",
      ],
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
        "Stakeholder presentations",
      ],
    },
    {
      title: "Educational Spaces",
      icon: "🎓",
      description:
        "Professional educational spaces services delivered with expertise, innovation, and attention to detail that defines Arjun Pillai Architectural Services.",
      features: [
        "Flexible learning environments",
        "Technology integration",
        "Collaborative space design",
        "Safety and security planning",
        "Age-appropriate design",
      ],
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
        "Furniture and equipment planning",
      ],
    },
    {
      title: "Sustainable Architecture",
      icon: "🌱",
      description:
        "Professional sustainable architecture services delivered with expertise, innovation, and attention to detail that defines Arjun Pillai Architectural Services.",
      features: [
        "Green building certification",
        "Energy-efficient design",
        "Renewable energy integration",
        "Water conservation strategies",
        "Sustainable material selection",
      ],
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
        "Sustainability analysis reports",
      ],
    },
  ];

  return (
    <>
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-slate-900 mb-6">
              Our{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-primary-800">
                Services
              </span>
            </h1>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Comprehensive architectural solutions tailored to meet your unique requirements
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className={`flex flex-col ${
                  index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                } gap-12 items-start`}
              >
                {/* Content */}
                <div className="flex-1">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-primary-100 rounded-2xl text-4xl mb-6">
                    {service.icon}
                  </div>

                  <h2 className="font-serif text-4xl font-bold text-slate-900 mb-4">
                    {service.title}
                  </h2>

                  <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                    {service.description}
                  </p>

                  <div className="mb-8">
                    <h3 className="font-semibold text-xl text-slate-900 mb-4">
                      Key Features
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="flex items-start">
                          <CheckCircle2 className="w-5 h-5 text-primary-600 mr-2 mt-0.5 flex-shrink-0" />
                          <span className="text-slate-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Deliverables Card */}
                <div className="lg:w-96 bg-slate-50 rounded-2xl p-8">
                  <h3 className="font-semibold text-xl text-slate-900 mb-6">
                    What We Deliver
                  </h3>
                  <ul className="space-y-4">
                    {service.deliverables.map((item, idx) => (
                      <li key={idx} className="flex items-start">
                        <div className="w-2 h-2 bg-primary-600 rounded-full mr-3 mt-2 flex-shrink-0" />
                        <span className="text-slate-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-4xl font-bold text-slate-900 mb-4">
              Our Process
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              A systematic approach to transforming your vision into reality
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Discovery",
                description: "Understanding your needs, vision, and project requirements",
              },
              {
                step: "02",
                title: "Design",
                description: "Creating innovative solutions through iterative design process",
              },
              {
                step: "03",
                title: "Development",
                description: "Detailed documentation and construction planning",
              },
              {
                step: "04",
                title: "Delivery",
                description: "Project supervision and successful completion",
              },
            ].map((phase, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-8 shadow-lg"
              >
                <div className="text-6xl font-bold text-primary-200 mb-4">
                  {phase.step}
                </div>
                <h3 className="font-serif text-2xl font-bold text-slate-900 mb-3">
                  {phase.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {phase.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="font-serif text-4xl md:text-5xl font-bold mb-6"
          >
            Start Your Project Today
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-xl mb-10 text-primary-100"
          >
            Contact us to discuss your requirements and get a free consultation.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <Link
              href="/contact"
              className="inline-flex items-center px-8 py-4 bg-white text-primary-600 rounded-full hover:bg-primary-50 transition-all hover:shadow-xl font-medium"
            >
              Contact Us
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </>
  );
}
