"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { Vortex } from "@/components/ui/vortex";
import { AnimatedGridPattern } from "@/components/ui/animated-grid";
import { Award, Users, Briefcase, TrendingUp, ArrowRight, CheckCircle } from "lucide-react";

const services = [
  {
    title: "Healthcare Architecture",
    description: "Professional healthcare architecture services delivered with expertise and attention to detail.",
    icon: "🏥",
  },
  {
    title: "Interior Architecture",
    description: "Professional interior architecture services delivered with expertise and attention to detail.",
    icon: "🏠",
  },
  {
    title: "Landscape Architecture",
    description: "Design outdoor spaces that harmonize with architecture and enhance the natural environment.",
    icon: "🌳",
  },
];

const stats = [
  { icon: Award, value: "11+", label: "Years Experience" },
  { icon: Briefcase, value: "29+", label: "Projects Completed" },
  { icon: Users, value: "7", label: "Expert Team" },
  { icon: TrendingUp, value: "4", label: "Industry Awards" },
];

const features = [
  "11+ Years Experience",
  "Award-Winning Design",
  "Expert Team of 7 Professionals",
  "Client-Centric Approach",
];

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section with Vortex */}
      <section className="relative h-screen w-full overflow-hidden">
        <Vortex
          backgroundColor="black"
          rangeY={800}
          particleCount={500}
          baseHue={250}
          className="flex items-center flex-col justify-center px-2 md:px-10 py-4 w-full h-full"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center z-10 max-w-5xl mx-auto"
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-fahkwang text-4xl md:text-7xl font-bold text-white mb-6"
            >
              Skyline Associates
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="font-fahkwang text-2xl md:text-4xl text-iris-light mb-4"
            >
              Spaces That Tell Stories
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="font-nunito text-base md:text-xl text-gray-300 max-w-3xl mx-auto mb-8"
            >
              With 11 years of architectural excellence in Pitampura, we transform visions into iconic structures. Specializing in Healthcare, Interior, and Landscape Architecture.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Link href="/contact">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-iris-primary text-white px-8 py-4 rounded-lg font-nunito font-semibold text-lg hover:bg-iris-dark transition-colors shadow-lg"
                >
                  Start Your Project
                </motion.button>
              </Link>
              <Link href="/portfolio">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-lg font-nunito font-semibold text-lg border-2 border-white/30 hover:bg-white/20 transition-colors"
                >
                  View Portfolio
                </motion.button>
              </Link>
            </motion.div>
          </motion.div>
        </Vortex>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white relative">
        <AnimatedGridPattern className="absolute inset-0 opacity-50" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <stat.icon className="h-12 w-12 mx-auto mb-4 text-iris-primary" />
                <h3 className="font-fahkwang text-4xl font-bold text-iris-primary mb-2">
                  {stat.value}
                </h3>
                <p className="font-nunito text-gray-600">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-fahkwang text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              What We Do
            </h2>
            <p className="font-nunito text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive architectural services tailored to your needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-gradient-to-br from-iris-50 to-white p-8 rounded-2xl border border-iris-200 shadow-lg hover:shadow-xl transition-all"
              >
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="font-fahkwang text-2xl font-bold text-gray-900 mb-4">
                  {service.title}
                </h3>
                <p className="font-nunito text-gray-600 mb-6">{service.description}</p>
                <Link
                  href="/services"
                  className="inline-flex items-center font-nunito font-semibold text-iris-primary hover:text-iris-dark transition-colors"
                >
                  Learn More
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link href="/services">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-iris-primary text-white px-8 py-4 rounded-lg font-nunito font-semibold text-lg hover:bg-iris-dark transition-colors shadow-lg"
              >
                Explore All Services
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-gradient-to-b from-iris-50 to-white relative overflow-hidden">
        <AnimatedGridPattern className="absolute inset-0 opacity-30" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-fahkwang text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Why Skyline Associates?
            </h2>
            <p className="font-nunito text-xl text-gray-600 max-w-3xl mx-auto">
              Innovative solutions for modern living challenges
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-center space-x-4 bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow"
              >
                <CheckCircle className="h-8 w-8 text-iris-primary flex-shrink-0" />
                <span className="font-nunito text-lg text-gray-800">{feature}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-20 bg-gray-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-iris-900/50 to-gray-900"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="font-fahkwang text-3xl md:text-4xl font-bold mb-8">
              What Our Clients Say
            </h2>
            <blockquote className="font-nunito text-xl md:text-2xl italic mb-8 leading-relaxed">
              "Working with Skyline Associates was an exceptional experience. Their attention to detail and understanding of our vision resulted in a space that exceeded our expectations."
            </blockquote>
            <div className="font-nunito">
              <p className="font-semibold text-lg">Satisfied Client</p>
              <p className="text-iris-light">Residential Project, Pitampura</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-iris-primary to-iris-dark text-white relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-fahkwang text-4xl md:text-5xl font-bold mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="font-nunito text-xl mb-8">
              Let's discuss your vision and bring it to life with exceptional architecture.
            </p>
            <Link href="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-iris-primary px-10 py-4 rounded-lg font-nunito font-bold text-lg hover:bg-gray-100 transition-colors shadow-xl"
              >
                Schedule a Consultation
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
