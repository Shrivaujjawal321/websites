"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Building2, Heart, Lightbulb, Check, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const services = [
  {
    icon: Building2,
    title: "Heritage Conservation",
    subtitle: "Preserving History, Embracing Future",
    description: "Professional heritage conservation services delivered with expertise, innovation, and attention to detail that defines Pooja Arora Planning Studio. Our approach balances preservation with modern functionality.",
    features: [
      "Historical research and documentation",
      "Conservation master planning",
      "Adaptive reuse strategies",
      "Material restoration expertise",
      "Regulatory compliance and approvals",
      "Traditional craftsmanship integration",
    ],
    image: "https://images.unsplash.com/photo-1518176258769-f227c798150e?w=800&h=600&fit=crop",
  },
  {
    icon: Heart,
    title: "Hospitality Design",
    subtitle: "Creating Memorable Experiences",
    description: "Professional hospitality design services delivered with expertise, innovation, and attention to detail that defines Pooja Arora Planning Studio. We create spaces that blend aesthetics with exceptional guest experiences.",
    features: [
      "Boutique hotel design",
      "Resort and spa planning",
      "Restaurant and bar concepts",
      "Guest experience optimization",
      "Brand identity integration",
      "Operational efficiency planning",
    ],
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop",
  },
  {
    icon: Lightbulb,
    title: "Healthcare Architecture",
    subtitle: "Designing for Healing",
    description: "Professional healthcare architecture services delivered with expertise, innovation, and attention to detail that defines Pooja Arora Planning Studio. Our designs prioritize patient comfort and operational excellence.",
    features: [
      "Hospital and clinic design",
      "Evidence-based design principles",
      "Patient-centered environments",
      "Medical equipment integration",
      "Infection control protocols",
      "Wellness and healing spaces",
    ],
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&h=600&fit=crop",
  },
];

const process = [
  {
    step: "01",
    title: "Discovery & Research",
    description: "We begin by understanding your vision, conducting site analysis, and researching contextual factors.",
  },
  {
    step: "02",
    title: "Concept Development",
    description: "Our team develops innovative design concepts that respond to your requirements and site context.",
  },
  {
    step: "03",
    title: "Design Refinement",
    description: "Through collaborative sessions, we refine the design, incorporating your feedback at every stage.",
  },
  {
    step: "04",
    title: "Documentation",
    description: "Comprehensive design documentation, 3D visualizations, and technical drawings are prepared.",
  },
  {
    step: "05",
    title: "Project Execution",
    description: "We oversee construction, ensuring design intent is maintained throughout the building process.",
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-carmine-50 via-white to-carmine-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-carmine-900 mb-6">
              Our Services
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 font-sans max-w-3xl mx-auto">
              Comprehensive architectural services tailored to meet your unique requirements
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Detail */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-32">
            {services.map((service, index) => {
              const Icon = service.icon;
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                    !isEven ? "lg:grid-flow-dense" : ""
                  }`}
                >
                  {/* Image */}
                  <div className={`relative ${!isEven ? "lg:col-start-2" : ""}`}>
                    <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="absolute -bottom-6 -right-6 bg-carmine-800 text-white p-6 rounded-xl shadow-xl">
                      <Icon className="w-12 h-12" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className={!isEven ? "lg:col-start-1 lg:row-start-1" : ""}>
                    <div className="inline-flex items-center gap-2 text-carmine-800 font-sans font-semibold mb-4">
                      <Icon className="w-5 h-5" />
                      <span>{service.subtitle}</span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-carmine-900 mb-6">
                      {service.title}
                    </h2>
                    <p className="text-lg text-gray-700 font-sans mb-8 leading-relaxed">
                      {service.description}
                    </p>

                    <div className="space-y-3 mb-8">
                      <h3 className="text-xl font-serif font-bold text-carmine-900 mb-4">
                        What We Deliver:
                      </h3>
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="flex items-start gap-3">
                          <div className="w-6 h-6 bg-carmine-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                            <Check className="w-4 h-4 text-carmine-800" />
                          </div>
                          <span className="text-gray-700 font-sans">{feature}</span>
                        </div>
                      ))}
                    </div>

                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 bg-carmine-800 text-white px-6 py-3 rounded-full hover:bg-carmine-900 transition-all duration-300 font-sans font-semibold shadow-lg group"
                    >
                      Discuss Your Project
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gradient-to-br from-carmine-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-carmine-900 mb-4">
              Our Process
            </h2>
            <p className="text-xl text-gray-600 font-sans max-w-2xl mx-auto">
              A proven methodology that ensures exceptional results
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {process.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="text-6xl font-serif font-bold text-carmine-200 mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-serif font-bold text-carmine-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-700 font-sans text-sm leading-relaxed">
                  {item.description}
                </p>
                {index < process.length - 1 && (
                  <div className="hidden lg:block absolute top-12 -right-4 w-8 h-0.5 bg-carmine-200"></div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-carmine-900 via-carmine-800 to-carmine-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
              Start Your Project Today
            </h2>
            <p className="text-xl text-carmine-100 font-sans mb-12 max-w-2xl mx-auto">
              Contact us to discuss your requirements and get a free consultation
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="bg-white text-carmine-800 px-8 py-4 rounded-full hover:bg-carmine-50 transition-all duration-300 font-sans font-semibold shadow-xl"
              >
                Schedule Consultation
              </Link>
              <Link
                href="/portfolio"
                className="border-2 border-white text-white px-8 py-4 rounded-full hover:bg-white hover:text-carmine-800 transition-all duration-300 font-sans font-semibold"
              >
                View Our Work
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
