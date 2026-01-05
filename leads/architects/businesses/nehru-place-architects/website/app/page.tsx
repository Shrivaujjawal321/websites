"use client";

import Link from "next/link";
import { Vortex } from "@/components/ui/vortex";
import { motion } from "framer-motion";
import { Award, Users, Building2, CheckCircle2 } from "lucide-react";

export default function Home() {
  return (
    <>
      {/* Hero Section with Vortex */}
      <section className="relative h-screen w-full overflow-hidden">
        <Vortex
          backgroundColor="#1b4d6e"
          baseHue={195}
          particleCount={500}
          rangeY={800}
          className="flex items-center flex-col justify-center px-4 md:px-10 py-4 w-full h-full"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl"
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-philosopher text-ocean-50 mb-6">
              Nehru Place Architects
            </h1>
            <p className="text-xl md:text-2xl lg:text-3xl font-philosopher text-ocean-100 mb-6">
              Where Form Meets Function
            </p>
            <p className="text-base md:text-lg text-ocean-200 mb-8 max-w-2xl mx-auto font-sourceSans leading-relaxed">
              With 15 years of architectural excellence in Preet Vihar, we transform visions into iconic structures. Specializing in Educational Spaces, Heritage Conservation, and Hospitality Design.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/contact"
                className="px-8 py-4 bg-ocean-500 hover:bg-ocean-600 transition duration-200 rounded-lg text-white font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                Start Your Project
              </Link>
              <Link
                href="/portfolio"
                className="px-8 py-4 border-2 border-ocean-300 text-ocean-50 hover:bg-ocean-800/50 transition duration-200 rounded-lg font-semibold"
              >
                View Portfolio
              </Link>
            </div>
          </motion.div>
        </Vortex>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold font-philosopher text-ocean-900 mb-4">
              Why Nehru Place Architects?
            </h2>
            <p className="text-lg text-ocean-700 max-w-2xl mx-auto">
              Proven excellence in architectural design and execution
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Building2,
                title: "15+ Years Experience",
                description: "Proven track record with 99+ successful projects across Preet Vihar and beyond."
              },
              {
                icon: Award,
                title: "Award-Winning Design",
                description: "Recognized with industry awards for design excellence and innovation."
              },
              {
                icon: Users,
                title: "Expert Team",
                description: "14 dedicated professionals including 4 licensed architects working on your project."
              },
              {
                icon: CheckCircle2,
                title: "Client-Centric Approach",
                description: "Creating spaces that blend functionality with aesthetic appeal."
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-ocean-50 p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="w-14 h-14 bg-ocean-500 rounded-lg flex items-center justify-center mb-4">
                  <item.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold font-philosopher text-ocean-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-ocean-700 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-ocean-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold font-philosopher text-ocean-900 mb-4">
              What We Do
            </h2>
            <p className="text-lg text-ocean-700 max-w-2xl mx-auto">
              Comprehensive architectural services tailored to your needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Educational Spaces",
                description: "Professional educational spaces services delivered with expertise and attention to detail."
              },
              {
                title: "Heritage Conservation",
                description: "Preserve architectural heritage while adapting historic structures for contemporary use."
              },
              {
                title: "Hospitality Design",
                description: "Create memorable hospitality experiences through architecture that delights guests."
              },
              {
                title: "Interior Architecture",
                description: "Professional interior architecture services delivered with expertise and attention to detail."
              }
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow border border-ocean-200"
              >
                <h3 className="text-xl font-bold font-philosopher text-ocean-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-ocean-700 mb-4 leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mt-12"
          >
            <Link
              href="/services"
              className="inline-block px-8 py-4 bg-ocean-500 hover:bg-ocean-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition transform hover:-translate-y-0.5"
            >
              Explore All Services
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-ocean-800 to-ocean-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold font-philosopher mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-ocean-200 mb-8 max-w-2xl mx-auto">
              Let&apos;s discuss your vision and bring it to life with exceptional architecture.
            </p>
            <Link
              href="/contact"
              className="inline-block px-10 py-5 bg-white text-ocean-900 font-bold rounded-lg shadow-xl hover:shadow-2xl transition transform hover:-translate-y-1 hover:scale-105"
            >
              Schedule a Consultation
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
