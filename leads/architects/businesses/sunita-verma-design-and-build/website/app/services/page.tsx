"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Building2, TreePine, Hotel, Palette, CheckCircle2, ArrowRight } from "lucide-react";
import { CanvasRevealEffect } from "@/components/ui/canvas-reveal-effect";
import Link from "next/link";

const services = [
  {
    title: "Educational Spaces",
    icon: Building2,
    description:
      "Professional educational spaces services delivered with expertise, innovation, and attention to detail that defines Sunita Verma Design & Build.",
    features: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Project coordination and supervision",
      "Sustainable and innovative solutions",
      "Student-centric learning environments",
      "Flexible and adaptable spaces",
    ],
    image: "https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=600&fit=crop",
    colors: [[215, 59, 62], [168, 44, 47]] as number[][],
  },
  {
    title: "Landscape Architecture",
    icon: TreePine,
    description:
      "Professional landscape architecture services delivered with expertise, innovation, and attention to detail that defines Sunita Verma Design & Build.",
    features: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Project coordination and supervision",
      "Native plant selection and planning",
      "Sustainable water management",
      "Outdoor living space design",
    ],
    image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=800&h=600&fit=crop",
    colors: [[168, 44, 47], [126, 33, 35]] as number[][],
  },
  {
    title: "Hospitality Design",
    icon: Hotel,
    description:
      "Professional hospitality design services delivered with expertise, innovation, and attention to detail that defines Sunita Verma Design & Build.",
    features: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Project coordination and supervision",
      "Guest experience optimization",
      "Brand identity integration",
      "Operational efficiency planning",
    ],
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop",
    colors: [[215, 59, 62], [229, 107, 109]] as number[][],
  },
  {
    title: "Urban Planning",
    icon: Palette,
    description:
      "Professional urban planning services delivered with expertise, innovation, and attention to detail that defines Sunita Verma Design & Build.",
    features: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Project coordination and supervision",
      "Community engagement strategies",
      "Sustainable development planning",
      "Infrastructure optimization",
    ],
    image: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800&h=600&fit=crop",
    colors: [[126, 33, 35], [215, 59, 62]] as number[][],
  },
];

const process = [
  {
    step: "01",
    title: "Initial Consultation",
    description: "Understanding your vision, requirements, and project goals",
  },
  {
    step: "02",
    title: "Concept Development",
    description: "Creating initial designs and exploring creative possibilities",
  },
  {
    step: "03",
    title: "Design Refinement",
    description: "Iterating on concepts based on your feedback and requirements",
  },
  {
    step: "04",
    title: "Documentation",
    description: "Preparing detailed technical drawings and specifications",
  },
  {
    step: "05",
    title: "Implementation",
    description: "Coordinating with contractors and overseeing construction",
  },
  {
    step: "06",
    title: "Project Completion",
    description: "Final walkthrough and ensuring your complete satisfaction",
  },
];

export default function ServicesPage() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-jasper-50 to-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold font-arvo text-gray-900 mb-6">
              Our{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-jasper-700 to-jasper-500">
                Services
              </span>
            </h1>
            <p className="text-xl text-gray-700 font-lato leading-relaxed">
              Comprehensive architectural services tailored to meet your unique requirements
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="space-y-24">
            {services.map((service, idx) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  idx % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className={`${idx % 2 === 1 ? "lg:order-2" : ""}`}>
                  <div
                    onMouseEnter={() => setHoveredIndex(idx)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    className="relative h-96 rounded-2xl overflow-hidden shadow-xl group"
                  >
                    <AnimatePresence>
                      {hoveredIndex === idx && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="absolute inset-0 z-10"
                        >
                          <CanvasRevealEffect
                            animationSpeed={3}
                            containerClassName="bg-jasper-600"
                            colors={service.colors}
                            dotSize={2}
                          />
                        </motion.div>
                      )}
                    </AnimatePresence>
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-8 left-8 right-8 z-20">
                      <service.icon className="h-16 w-16 text-white mb-4" />
                    </div>
                  </div>
                </div>

                <div className={`${idx % 2 === 1 ? "lg:order-1" : ""}`}>
                  <h2 className="text-4xl font-bold font-arvo text-gray-900 mb-4">
                    {service.title}
                  </h2>
                  <p className="text-lg text-gray-700 font-lato mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  <div className="space-y-3">
                    <h3 className="text-xl font-semibold font-arvo text-gray-900 mb-4">
                      What We Deliver
                    </h3>
                    {service.features.map((feature, featureIdx) => (
                      <motion.div
                        key={featureIdx}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: featureIdx * 0.1 }}
                        className="flex items-start gap-3"
                      >
                        <CheckCircle2 className="h-6 w-6 text-jasper-600 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700 font-lato">{feature}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold font-arvo text-gray-900 mb-4">
              Our Process
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto font-lato">
              A systematic approach to bringing your vision to life
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {process.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="text-5xl font-bold font-arvo text-jasper-600 mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold font-arvo text-gray-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600 font-lato leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Our Services */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold font-arvo text-gray-900 mb-4">
              Why Choose Our Services
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              "13 years of proven expertise",
              "Dedicated team of 11 professionals",
              "Human-centric design approach",
              "Comprehensive project management",
              "Sustainable design solutions",
              "On-time project delivery",
              "Transparent communication",
              "Competitive pricing",
              "Post-project support",
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="flex items-start gap-3"
              >
                <CheckCircle2 className="h-6 w-6 text-jasper-600 flex-shrink-0 mt-1" />
                <span className="text-gray-700 font-lato text-lg">{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-jasper-700 to-jasper-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold font-arvo mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-jasper-100 mb-8 max-w-2xl mx-auto font-lato">
              Contact us to discuss your requirements and get a free consultation
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-white text-jasper-700 px-8 py-4 rounded-lg hover:bg-gray-100 transition-all font-lato font-semibold text-lg shadow-lg"
              >
                Get Started <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 border-2 border-white text-white px-8 py-4 rounded-lg hover:bg-white/10 transition-all font-lato font-semibold text-lg"
              >
                View Our Work
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
