"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Vortex } from "@/components/ui/vortex";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Building2, Lightbulb, Users, Award, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <main>
      <Navbar />

      {/* Hero Section with Vortex */}
      <section className="h-screen w-full overflow-hidden">
        <Vortex
          backgroundColor="#738678"
          rangeY={800}
          particleCount={500}
          baseHue={140}
          className="flex items-center flex-col justify-center px-4 md:px-10 py-4 w-full h-full"
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl lg:text-7xl font-cardo font-bold text-white text-center mb-6"
          >
            Premium Planning Studio
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl lg:text-2xl text-white/90 text-center max-w-3xl mb-8 font-quicksand"
          >
            Sustainable design that respects environment and culture
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center gap-4"
          >
            <Link
              href="/portfolio"
              className="px-8 py-3 bg-white text-xanadu-700 rounded-md hover:bg-xanadu-50 transition-colors font-quicksand font-semibold shadow-lg"
            >
              View Portfolio
            </Link>
            <Link
              href="/contact"
              className="px-8 py-3 border-2 border-white text-white rounded-md hover:bg-white hover:text-xanadu-700 transition-colors font-quicksand font-semibold"
            >
              Contact Us
            </Link>
          </motion.div>
        </Vortex>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-cardo font-bold text-xanadu-800 mb-4">
              Our Services
            </h2>
            <p className="text-lg text-gray-600 font-quicksand max-w-2xl mx-auto">
              Comprehensive architectural solutions tailored to your vision
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Interior Architecture",
                description: "Expert interior architecture solutions for your project",
                icon: Building2,
              },
              {
                title: "Commercial Spaces",
                description: "Expert commercial spaces solutions for your project",
                icon: Building2,
              },
              {
                title: "Hospitality Design",
                description: "Expert hospitality design solutions for your project",
                icon: Lightbulb,
              },
              {
                title: "Urban Planning",
                description: "Expert urban planning solutions for your project",
                icon: Users,
              },
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-6 bg-xanadu-50 rounded-lg hover:bg-xanadu-100 transition-colors group"
              >
                <service.icon className="h-12 w-12 text-xanadu-600 mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-cardo font-bold text-xanadu-800 mb-2">
                  {service.title}
                </h3>
                <p className="text-gray-600 font-quicksand">{service.description}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-8 py-3 bg-xanadu-600 text-white rounded-md hover:bg-xanadu-700 transition-colors font-quicksand font-semibold"
            >
              All Services
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-xanadu-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "150+", label: "Projects Completed" },
              { number: "17+", label: "Years Experience" },
              { number: "40+", label: "Awards Won" },
              { number: "95%", label: "Client Satisfaction" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-cardo font-bold mb-2">
                  {stat.number}
                </div>
                <div className="text-xanadu-200 font-quicksand">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-xanadu-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-cardo font-bold text-xanadu-800 mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-lg text-gray-600 font-quicksand mb-8 max-w-2xl mx-auto">
            Let's collaborate to bring your architectural vision to life. Contact us
            today for a free consultation.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="px-8 py-3 bg-xanadu-600 text-white rounded-md hover:bg-xanadu-700 transition-colors font-quicksand font-semibold shadow-lg"
            >
              Schedule Consultation
            </Link>
            <a
              href="tel:+917035595667"
              className="px-8 py-3 border-2 border-xanadu-600 text-xanadu-700 rounded-md hover:bg-xanadu-600 hover:text-white transition-colors font-quicksand font-semibold"
            >
              Call Now
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
