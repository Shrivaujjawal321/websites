"use client";
import { Vortex } from "@/components/ui/vortex";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Building2, Users, Award } from "lucide-react";

export default function Home() {
  return (
    <>
      {/* Hero Section with Vortex */}
      <section className="h-screen relative overflow-hidden">
        <Vortex
          backgroundColor="black"
          rangeY={800}
          particleCount={500}
          baseHue={120}
          className="flex items-center flex-col justify-center px-4 md:px-10 py-4 w-full h-full"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="font-playfair text-5xl md:text-7xl font-bold text-white mb-6">
              Nexus Architects
            </h1>
            <p className="text-xl md:text-2xl text-malachite-200 mb-8 font-source">
              Designing Spaces That Inspire
            </p>
            <p className="text-base md:text-lg text-gray-300 mb-10 max-w-2xl mx-auto">
              With 19 years of architectural excellence in Green Park, we
              transform visions into iconic structures through sustainable and
              innovative design.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/portfolio/"
                className="px-8 py-3 bg-malachite-500 hover:bg-malachite-600 transition duration-200 rounded-lg text-white shadow-lg font-source font-semibold flex items-center gap-2"
              >
                View Portfolio
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/contact/"
                className="px-8 py-3 border-2 border-white text-white hover:bg-white hover:text-gray-900 transition duration-200 rounded-lg font-source font-semibold"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        </Vortex>
      </section>

      {/* About Preview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="font-playfair text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                About Nexus Architects
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                With 19 years of architectural excellence in Green Park, we
                transform visions into iconic structures. Specializing in
                Sustainable Architecture, Healthcare Architecture, and
                Residential Design, we create spaces that inspire, function
                flawlessly, and stand the test of time.
              </p>
              <p className="text-base text-gray-600 mb-8 leading-relaxed">
                Our human-centric design approach focuses on user experience,
                ensuring every project reflects our commitment to innovation,
                sustainability, and timeless beauty.
              </p>
              <Link
                href="/about/"
                className="inline-flex items-center gap-2 px-6 py-3 bg-malachite-600 hover:bg-malachite-700 text-white rounded-lg font-semibold transition-colors"
              >
                Learn More
                <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square bg-gradient-to-br from-malachite-400 to-malachite-700 rounded-2xl shadow-2xl overflow-hidden">
                <div className="w-full h-full flex items-center justify-center">
                  <Building2 className="w-48 h-48 text-white opacity-20" />
                </div>
              </div>
            </motion.div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
            {[
              { icon: Building2, number: "145+", label: "Completed Projects" },
              { icon: Users, number: "13", label: "Team Members" },
              { icon: Award, number: "19", label: "Years Experience" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center p-6 rounded-xl bg-gray-50 border border-gray-200"
              >
                <stat.icon className="w-12 h-12 mx-auto mb-4 text-malachite-600" />
                <div className="font-playfair text-4xl font-bold text-gray-900 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-source">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our Services
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive architectural services tailored to meet your unique
              requirements
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Sustainable Architecture",
                description:
                  "Professional sustainable architecture services delivered with expertise, innovation, and attention to detail.",
              },
              {
                title: "Healthcare Architecture",
                description:
                  "Specialized healthcare facility design focused on patient experience and operational efficiency.",
              },
              {
                title: "Residential Design",
                description:
                  "Custom residential designs that blend functionality with aesthetic excellence for modern living.",
              },
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-gray-100"
              >
                <h3 className="font-playfair text-2xl font-bold text-gray-900 mb-4">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              href="/services/"
              className="inline-flex items-center gap-2 px-6 py-3 bg-malachite-600 hover:bg-malachite-700 text-white rounded-lg font-semibold transition-colors"
            >
              All Services
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-malachite">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Let's discuss your vision and bring it to life with exceptional
              architecture.
            </p>
            <Link
              href="/contact/"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-malachite-700 hover:bg-gray-100 rounded-lg font-semibold text-lg transition-colors shadow-xl"
            >
              Get in Touch
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
