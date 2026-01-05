"use client";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { AnimatedGrid } from "@/components/ui/animated-grid";
import { Building2, Users, Award, TrendingUp, CheckCircle, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const services = [
  {
    title: "Educational Spaces",
    description: "Professional educational spaces services delivered with expertise, innovation, and attention to detail that defines Premium Design Consultancy.",
    icon: Building2,
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&h=600&fit=crop",
    features: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Project coordination and supervision",
      "Learning environment optimization",
      "Sustainable campus planning",
      "Interactive learning spaces",
    ],
    color: "from-amaranth-50 to-amaranth-100",
  },
  {
    title: "Commercial Spaces",
    description: "Professional commercial spaces services delivered with expertise, innovation, and attention to detail that defines Premium Design Consultancy.",
    icon: TrendingUp,
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop",
    features: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Project coordination and supervision",
      "Brand identity integration",
      "Workspace productivity enhancement",
      "Modern office solutions",
    ],
    color: "from-amaranth-100 to-amaranth-200",
  },
  {
    title: "Healthcare Architecture",
    description: "Professional healthcare architecture services delivered with expertise, innovation, and attention to detail that defines Premium Design Consultancy.",
    icon: Users,
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&h=600&fit=crop",
    features: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Project coordination and supervision",
      "Patient-centered design",
      "Medical facility planning",
      "Healing environment creation",
    ],
    color: "from-amaranth-200 to-amaranth-300",
  },
  {
    title: "Heritage Conservation",
    description: "Professional heritage conservation services delivered with expertise, innovation, and attention to detail that defines Premium Design Consultancy.",
    icon: Award,
    image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800&h=600&fit=crop",
    features: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Project coordination and supervision",
      "Historical preservation",
      "Adaptive reuse strategies",
      "Cultural heritage protection",
    ],
    color: "from-amaranth-300 to-amaranth-400",
  },
];

export default function Services() {
  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="min-h-[60vh] flex items-center justify-center relative overflow-hidden pt-20">
        <AnimatedGrid className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/50 to-white"></div>
        </AnimatedGrid>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="font-fraunces text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-amaranth via-amaranth-dark to-amaranth bg-clip-text text-transparent">
              Our Services
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Comprehensive architectural services tailored to meet your unique requirements
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-32">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Content */}
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="inline-flex items-center space-x-3 bg-gradient-to-r from-amaranth/10 to-amaranth-light/10 px-4 py-2 rounded-full mb-6">
                    <service.icon className="w-6 h-6 text-amaranth" />
                    <span className="text-amaranth font-semibold">Specialized Service</span>
                  </div>

                  <h2 className="font-fraunces text-4xl md:text-5xl font-bold mb-6 text-gray-900">
                    {service.title}
                  </h2>

                  <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                    {service.description}
                  </p>

                  <div className="mb-8">
                    <h3 className="font-fraunces text-2xl font-semibold mb-4 text-gray-900">
                      What We Deliver
                    </h3>
                    <ul className="space-y-3">
                      {service.features.map((feature, idx) => (
                        <motion.li
                          key={idx}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.5, delay: idx * 0.1 }}
                          className="flex items-center space-x-3"
                        >
                          <CheckCircle className="w-5 h-5 text-amaranth flex-shrink-0" />
                          <span className="text-gray-600">{feature}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  <Link href="/contact">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="bg-amaranth text-white px-8 py-4 rounded-full font-semibold hover:bg-amaranth-dark transition-colors duration-300 shadow-lg hover:shadow-xl inline-flex items-center space-x-2"
                    >
                      <span>Get Started</span>
                      <ArrowRight className="w-5 h-5" />
                    </motion.button>
                  </Link>
                </div>

                {/* Image */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className={`relative h-[500px] rounded-2xl overflow-hidden shadow-2xl ${
                    index % 2 === 1 ? "lg:order-1" : ""
                  }`}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-20`}></div>
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-amaranth/40 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <div className="bg-white/90 backdrop-blur-sm rounded-xl p-6">
                      <service.icon className="w-12 h-12 text-amaranth mb-3" />
                      <h3 className="font-fraunces text-2xl font-bold text-gray-900">
                        {service.title}
                      </h3>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gradient-to-b from-white to-amaranth-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="font-fraunces text-4xl md:text-5xl font-bold mb-4 text-gray-900">
              Our Design Process
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A proven methodology that ensures exceptional results
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Discovery",
                description: "Understanding your vision, requirements, and objectives",
              },
              {
                step: "02",
                title: "Design",
                description: "Creating innovative solutions tailored to your needs",
              },
              {
                step: "03",
                title: "Development",
                description: "Detailed planning and documentation for execution",
              },
              {
                step: "04",
                title: "Delivery",
                description: "Project completion with excellence and precision",
              },
            ].map((phase, index) => (
              <motion.div
                key={phase.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="relative bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-amaranth/10"
              >
                <div className="font-fraunces text-6xl font-bold text-amaranth/20 mb-4">
                  {phase.step}
                </div>
                <h3 className="font-fraunces text-2xl font-bold mb-3 text-gray-900">
                  {phase.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{phase.description}</p>
                {index < 3 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-amaranth to-transparent"></div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-amaranth via-amaranth-dark to-amaranth-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-fraunces text-4xl md:text-5xl font-bold mb-6">
              Start Your Project Today
            </h2>
            <p className="text-xl md:text-2xl mb-10 text-amaranth-100">
              Contact us to discuss your requirements and get a free consultation
            </p>
            <Link href="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-amaranth px-10 py-5 rounded-full font-bold text-xl hover:bg-amaranth-50 transition-colors duration-300 shadow-2xl inline-flex items-center space-x-2"
              >
                <span>Contact Us</span>
                <ArrowRight className="w-6 h-6" />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
