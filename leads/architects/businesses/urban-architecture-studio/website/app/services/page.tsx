"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Building2, Ruler, FileText, Users, ArrowRight } from "lucide-react";
import { Boxes } from "@/components/ui/background-boxes";
import Link from "next/link";

export default function Services() {
  const services = [
    {
      icon: Building2,
      title: "Landscape Architecture",
      description: "Professional landscape architecture services delivered with expertise, innovation, and attention to detail that defines Urban Architecture Studio.",
      features: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
        "Sustainable landscape solutions",
        "Native plant integration",
        "Water management systems",
      ],
    },
    {
      icon: Ruler,
      title: "Urban Planning",
      description: "Professional urban planning services delivered with expertise, innovation, and attention to detail that defines Urban Architecture Studio.",
      features: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
        "Master planning and zoning",
        "Community engagement strategies",
        "Infrastructure planning",
      ],
    },
  ];

  const process = [
    {
      step: "01",
      title: "Initial Consultation",
      description: "We begin with understanding your vision, requirements, and project goals.",
    },
    {
      step: "02",
      title: "Concept Development",
      description: "Our team develops initial concepts and design directions for your review.",
    },
    {
      step: "03",
      title: "Design Development",
      description: "Refining the chosen concept into detailed architectural plans and specifications.",
    },
    {
      step: "04",
      title: "Project Execution",
      description: "Overseeing construction and ensuring your vision comes to life perfectly.",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section with Background Boxes */}
      <section className="relative pt-32 pb-20 overflow-hidden bg-eigengrau-primary">
        <div className="absolute inset-0 w-full h-full bg-eigengrau-primary z-20 [mask-image:radial-gradient(transparent,white)] pointer-events-none" />
        <Boxes />

        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6">
              Our Services
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Comprehensive architectural services tailored to meet your unique requirements
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Detail */}
      <section className="py-20 bg-eigengrau-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="bg-eigengrau-primary/50 backdrop-blur-sm border border-eigengrau-light/20 rounded-lg overflow-hidden"
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8 md:p-12">
                  <div>
                    <service.icon className="w-16 h-16 text-eigengrau-muted mb-6" />
                    <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
                      {service.title}
                    </h2>
                    <p className="text-gray-300 mb-6">
                      {service.description}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-heading font-semibold mb-4">
                      What We Deliver
                    </h3>
                    <ul className="space-y-3">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-start space-x-3">
                          <ArrowRight className="w-5 h-5 text-eigengrau-muted mt-0.5 flex-shrink-0" />
                          <span className="text-gray-300">{feature}</span>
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

      {/* Our Process */}
      <section className="py-20 bg-eigengrau-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
              Our Process
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              A systematic approach to bringing your architectural vision to life
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="bg-eigengrau-dark/50 backdrop-blur-sm border border-eigengrau-light/20 p-6 rounded-lg h-full">
                  <div className="text-5xl font-heading font-bold text-eigengrau-accent mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-heading font-semibold mb-3">
                    {item.title}
                  </h3>
                  <p className="text-gray-400">{item.description}</p>
                </div>
                {index < process.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-eigengrau-light/30" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-eigengrau-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
              Start Your Project Today
            </h2>
            <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
              Contact us to discuss your requirements and get a free consultation
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-3 bg-eigengrau-muted hover:bg-eigengrau-accent transition-all duration-200 rounded-lg text-white font-medium"
            >
              Contact Us
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
