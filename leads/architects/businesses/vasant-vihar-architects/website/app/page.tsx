"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Building2, Heart } from "lucide-react";
import { Boxes } from "@/components/ui/background-boxes";
import { DottedSurface } from "@/components/ui/dotted-surface";

const services = [
  {
    title: "Commercial Spaces",
    description: "Expert commercial spaces solutions for your project",
    icon: Building2,
  },
  {
    title: "Healthcare Architecture",
    description: "Expert healthcare architecture solutions for your project",
    icon: Heart,
  },
];

const stats = [
  { value: "88+", label: "Projects Completed" },
  { value: "10", label: "Years Experience" },
  { value: "10", label: "Team Members" },
  { value: "95%", label: "Client Satisfaction" },
];

export default function Home() {
  return (
    <div className="pt-20">
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-smaragdine-50 via-white to-smaragdine-100">
        <Boxes className="opacity-20" />
        <DottedSurface className="opacity-30" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-heading text-5xl md:text-7xl lg:text-8xl font-bold text-gray-900 mb-6"
          >
            Vasant Vihar
            <span className="block text-smaragdine-600">Architects</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-body text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto"
          >
            Transforming Spaces with Neo-Classical Design
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              href="/portfolio"
              className="inline-flex items-center px-8 py-4 bg-smaragdine-600 text-white font-body font-semibold rounded-lg hover:bg-smaragdine-700 transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              View Projects
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center px-8 py-4 border-2 border-smaragdine-600 text-smaragdine-600 font-body font-semibold rounded-lg hover:bg-smaragdine-50 transition-all duration-200"
            >
              Contact Us
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-white relative overflow-hidden">
        <DottedSurface className="opacity-10" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our Services
            </h2>
            <p className="font-body text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive architectural solutions tailored to your vision
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group relative p-8 bg-gradient-to-br from-smaragdine-50 to-white rounded-2xl border border-smaragdine-200 hover:border-smaragdine-400 transition-all duration-300 hover:shadow-xl"
              >
                <service.icon className="w-16 h-16 text-smaragdine-600 mb-6" />
                <h3 className="font-heading text-2xl font-bold text-gray-900 mb-4">
                  {service.title}
                </h3>
                <p className="font-body text-gray-600">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center px-6 py-3 border-2 border-smaragdine-600 text-smaragdine-600 font-body font-semibold rounded-lg hover:bg-smaragdine-50 transition-all duration-200"
            >
              All Services
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-smaragdine-600 text-white relative overflow-hidden">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="font-heading text-4xl md:text-6xl font-bold mb-2">
                  {stat.value}
                </div>
                <div className="font-body text-sm md:text-base text-smaragdine-100">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-br from-smaragdine-600 to-smaragdine-700 text-white relative overflow-hidden">
        <DottedSurface className="opacity-20" dotColor="rgba(255, 255, 255, 0.3)" />
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="font-body text-xl mb-12 text-smaragdine-100">
            Let us collaborate to bring your architectural vision to life.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center px-8 py-4 bg-white text-smaragdine-600 font-body font-semibold rounded-lg hover:bg-gray-100 transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              Schedule Consultation
            </Link>
            <a
              href="tel:+911190156216"
              className="inline-flex items-center px-8 py-4 border-2 border-white text-white font-body font-semibold rounded-lg hover:bg-white/10 transition-all duration-200"
            >
              Call Now
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
