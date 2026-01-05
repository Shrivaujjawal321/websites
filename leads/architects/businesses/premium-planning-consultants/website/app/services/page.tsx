"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { AnimatedGrid } from "@/components/ui/animated-grid";
import { Building2, Heart, Hotel, CheckCircle, ArrowRight } from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: Building2,
      title: "Landscape Architecture",
      description: "Professional landscape architecture services delivered with expertise, innovation, and attention to detail that defines Premium Planning Consultants.",
      features: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Sustainable landscape solutions",
        "Project coordination and supervision",
        "Site analysis and master planning",
        "Environmental impact assessment",
      ],
    },
    {
      icon: Heart,
      title: "Healthcare Architecture",
      description: "Expert healthcare architecture solutions that prioritize functionality, patient comfort, and regulatory compliance while maintaining aesthetic excellence.",
      features: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Patient-centered design approach",
        "Regulatory compliance expertise",
        "Infection control planning",
        "Healthcare facility optimization",
      ],
    },
    {
      icon: Hotel,
      title: "Hospitality Design",
      description: "Creating exceptional hospitality spaces that blend luxury with functionality, ensuring memorable experiences for guests and operational efficiency.",
      features: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Guest experience optimization",
        "Brand identity integration",
        "Space planning and layout",
        "Interior design coordination",
      ],
    },
  ];

  const process = [
    {
      step: "01",
      title: "Consultation",
      description: "We begin with a thorough consultation to understand your vision, requirements, and project goals.",
    },
    {
      step: "02",
      title: "Concept Development",
      description: "Our team develops innovative concepts that align with your vision while addressing functional needs.",
    },
    {
      step: "03",
      title: "Design & Documentation",
      description: "We create detailed designs and comprehensive documentation for seamless project execution.",
    },
    {
      step: "04",
      title: "Project Supervision",
      description: "We provide ongoing supervision to ensure the project is executed according to design specifications.",
    },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section with Animated Grid */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-cadet-50 to-white">
        <AnimatedGrid />

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-7xl font-bold text-cadet-800 mb-6">
              Our Services
            </h1>
            <p className="text-xl md:text-2xl text-cadet-600">
              Comprehensive architectural services tailored to meet your unique requirements
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Detail Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="space-y-24">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-cadet-600 to-cadet-800 text-white flex items-center justify-center mb-6">
                    <service.icon size={40} />
                  </div>
                  <h2 className="text-4xl font-bold text-cadet-800 mb-4">
                    {service.title}
                  </h2>
                  <p className="text-lg text-cadet-600 mb-8 leading-relaxed">
                    {service.description}
                  </p>

                  <h3 className="text-xl font-bold text-cadet-700 mb-4">
                    What We Deliver
                  </h3>
                  <ul className="space-y-3">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-start">
                        <CheckCircle className="text-cadet-600 mr-3 mt-1 flex-shrink-0" size={20} />
                        <span className="text-cadet-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <div className="relative">
                    <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                      <img
                        src={
                          index === 0
                            ? "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80"
                            : index === 1
                            ? "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&q=80"
                            : "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80"
                        }
                        alt={service.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className={`absolute w-full h-full bg-cadet-200 rounded-2xl -z-10 ${
                      index % 2 === 0 ? "-bottom-6 -right-6" : "-bottom-6 -left-6"
                    }`} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-gradient-to-br from-cadet-50 to-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-cadet-800 mb-4">
              Our Process
            </h2>
            <p className="text-xl text-cadet-600 max-w-2xl mx-auto">
              A systematic approach to bringing your vision to life
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative"
              >
                <div className="text-center p-8 rounded-2xl bg-white border border-cadet-200 hover:shadow-xl transition-shadow duration-300 h-full">
                  <div className="text-6xl font-bold text-cadet-300 mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-2xl font-bold text-cadet-800 mb-4">
                    {item.title}
                  </h3>
                  <p className="text-cadet-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
                {index < process.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                    <ArrowRight className="text-cadet-400" size={32} />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-cadet-700 to-cadet-900 text-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Start Your Project Today
            </h2>
            <p className="text-xl text-cadet-100 mb-8">
              Contact us to discuss your requirements and get a free consultation with our expert team.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center px-8 py-4 bg-white text-cadet-700 rounded-lg hover:bg-cadet-50 transition-all duration-300 font-medium shadow-xl hover:shadow-2xl"
            >
              Contact Us
              <ArrowRight className="ml-2" size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
