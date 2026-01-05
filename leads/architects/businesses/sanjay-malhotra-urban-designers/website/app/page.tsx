"use client";

import React from "react";
import { Vortex } from "@/components/ui/vortex";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Building2, Users, Lightbulb, Award } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section with Vortex */}
      <section className="h-screen relative">
        <Vortex
          backgroundColor="#0D144D"
          rangeY={800}
          particleCount={500}
          baseHue={235}
          className="flex items-center flex-col justify-center px-4 md:px-10 py-4 w-full h-full"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl"
          >
            <h1 className="text-white text-4xl md:text-7xl font-philosopher font-bold mb-6">
              Designing the Future of Urban Spaces
            </h1>
            <p className="text-palatinate-100 text-lg md:text-xl max-w-2xl mx-auto mb-8 font-exo">
              Award-winning urban planning and architectural design that transforms
              communities and creates sustainable, livable cities.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/portfolio"
                className="px-8 py-4 bg-palatinate hover:bg-palatinate-dark transition duration-200 rounded-lg text-white font-exo font-semibold shadow-lg flex items-center gap-2"
              >
                View Our Work
                <ArrowRight size={20} />
              </Link>
              <Link
                href="/contact"
                className="px-8 py-4 border-2 border-white text-white hover:bg-white hover:text-palatinate transition duration-200 rounded-lg font-exo font-semibold"
              >
                Get in Touch
              </Link>
            </div>
          </motion.div>
        </Vortex>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-philosopher font-bold text-palatinate mb-4">
              Why Choose Us
            </h2>
            <p className="text-gray-600 font-exo text-lg max-w-2xl mx-auto">
              We bring innovation, expertise, and passion to every project
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Building2 size={40} />,
                title: "Urban Excellence",
                description: "Creating functional and beautiful urban environments",
              },
              {
                icon: <Users size={40} />,
                title: "Community Focus",
                description: "Designs that enhance quality of life for all residents",
              },
              {
                icon: <Lightbulb size={40} />,
                title: "Innovation",
                description: "Cutting-edge solutions for modern challenges",
              },
              {
                icon: <Award size={40} />,
                title: "Award-Winning",
                description: "Recognized excellence in urban design",
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-palatinate-50 p-8 rounded-lg hover:shadow-xl transition-shadow duration-300 border border-palatinate-100"
              >
                <div className="text-palatinate mb-4">{feature.icon}</div>
                <h3 className="text-xl font-philosopher font-bold text-palatinate mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 font-exo">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-palatinate text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: "250+", label: "Projects Completed" },
              { number: "20+", label: "Years Experience" },
              { number: "50+", label: "Awards Won" },
              { number: "100%", label: "Client Satisfaction" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="text-4xl md:text-5xl font-philosopher font-bold mb-2">
                  {stat.number}
                </div>
                <div className="text-palatinate-100 font-exo">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-palatinate-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-philosopher font-bold text-palatinate mb-6">
              Ready to Transform Your Urban Space?
            </h2>
            <p className="text-gray-600 font-exo text-lg mb-8">
              Let's discuss how we can bring your vision to life with innovative
              urban design solutions.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-palatinate hover:bg-palatinate-dark transition duration-200 rounded-lg text-white font-exo font-semibold shadow-lg"
            >
              Start Your Project
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
