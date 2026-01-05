"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CanvasRevealEffect } from "@/components/ui/canvas-reveal-effect";
import { GridPattern } from "@/components/ui/animated-grid-background";
import { Trees, Home, GraduationCap, CheckCircle2, ArrowRight } from "lucide-react";

export default function ServicesPage() {
  const [hoveredService, setHoveredService] = useState<number | null>(null);

  const services = [
    {
      id: 1,
      title: "Landscape Architecture",
      icon: <Trees size={48} />,
      description: "Professional landscape architecture services delivered with expertise, innovation, and attention to detail that defines Sanjay Rao Design Associates.",
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
        "Sustainable landscape solutions",
        "Site analysis and planning",
      ],
      color: [[212, 168, 106]],
    },
    {
      id: 2,
      title: "Interior Architecture",
      icon: <Home size={48} />,
      description: "Professional interior architecture services delivered with expertise, innovation, and attention to detail that defines Sanjay Rao Design Associates.",
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
        "Material selection and specification",
        "Space planning and optimization",
      ],
      color: [[250, 214, 165]],
    },
    {
      id: 3,
      title: "Educational Spaces",
      icon: <GraduationCap size={48} />,
      description: "Professional educational spaces services delivered with expertise, innovation, and attention to detail that defines Sanjay Rao Design Associates.",
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
        "Learning environment optimization",
        "Compliance with educational standards",
      ],
      color: [[139, 90, 43]],
    },
  ];

  const process = [
    {
      step: "01",
      title: "Consultation",
      description: "Initial meeting to understand your vision, requirements, and project goals",
    },
    {
      step: "02",
      title: "Concept Development",
      description: "Creating initial design concepts and presenting options for your review",
    },
    {
      step: "03",
      title: "Design Refinement",
      description: "Iterating on the chosen concept to perfect every detail",
    },
    {
      step: "04",
      title: "Documentation",
      description: "Preparing comprehensive technical drawings and specifications",
    },
    {
      step: "05",
      title: "Project Supervision",
      description: "Overseeing construction to ensure design integrity and quality",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <GridPattern
          width={50}
          height={50}
          className="absolute inset-0 opacity-30"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-heading font-bold text-gray-900 mb-6">
              Our Services
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive architectural services tailored to meet your unique requirements
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Detail Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center"
              >
                {/* Canvas Reveal Card */}
                <div
                  className={`relative border border-gray-200 rounded-xl overflow-hidden h-[500px] ${
                    index % 2 === 1 ? "lg:order-2" : ""
                  }`}
                  onMouseEnter={() => setHoveredService(service.id)}
                  onMouseLeave={() => setHoveredService(null)}
                >
                  <AnimatePresence>
                    {hoveredService === service.id && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0"
                      >
                        <CanvasRevealEffect
                          animationSpeed={3}
                          containerClassName="bg-transparent"
                          colors={service.color}
                          dotSize={2}
                          showGradient={false}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="relative z-10 p-12 h-full flex flex-col justify-center items-center text-center">
                    <div className="text-accent mb-6 group-hover:scale-110 transition-transform">
                      {service.icon}
                    </div>
                    <h3 className="text-3xl font-heading font-bold text-gray-900 group-hover:text-white transition-colors">
                      {service.title}
                    </h3>
                  </div>
                </div>

                {/* Service Details */}
                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <h3 className="text-3xl font-heading font-bold text-gray-900 mb-4">
                    {service.title}
                  </h3>
                  <p className="text-lg text-gray-600 mb-6">
                    {service.description}
                  </p>
                  <h4 className="text-xl font-heading font-bold text-gray-900 mb-4">
                    What We Deliver
                  </h4>
                  <ul className="space-y-3">
                    {service.deliverables.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <CheckCircle2 size={24} className="text-accent flex-shrink-0 mt-0.5" />
                        <span className="text-gray-600">{item}</span>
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
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-gray-900 mb-4">
              Our Process
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              A systematic approach to delivering exceptional results
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            {process.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative"
              >
                <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
                  <div className="text-5xl font-heading font-bold text-primary mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-heading font-bold text-gray-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {item.description}
                  </p>
                </div>
                {index < process.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                    <ArrowRight size={24} className="text-primary" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary via-primary-dark to-accent text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
              Start Your Project Today
            </h2>
            <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
              Contact us to discuss your requirements and get a free consultation
            </p>
            <Link
              href="/contact"
              className="inline-block bg-white text-accent px-8 py-4 rounded-md text-lg font-medium hover:bg-gray-100 transition-colors duration-300 shadow-lg"
            >
              Contact Us
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
