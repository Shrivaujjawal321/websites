"use client";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Users, Award, Briefcase } from "lucide-react";

export default function AboutPage() {
  const stats = [
    { icon: <Briefcase size={40} />, value: "63+", label: "Completed Projects" },
    { icon: <Users size={40} />, value: "6", label: "Professional Team Members" },
    { icon: <Award size={40} />, value: "11", label: "Years of Experience" },
  ];

  return (
    <main className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-forest-50">
        <div className="container-custom">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl md:text-6xl font-bold text-center mb-6 text-forest-900"
          >
            About Canvas Architects
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-sans text-xl text-center text-forest-700 max-w-3xl mx-auto"
          >
            Transforming visions into iconic structures with 11 years of architectural excellence
          </motion.p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-serif text-4xl font-bold mb-6 text-forest-900">Our Story</h2>
              <p className="font-sans text-lg text-forest-700 mb-4 leading-relaxed">
                Canvas Architects was founded with a singular vision: to create architecture that transcends the
                ordinary and enriches lives. Based in Dwarka, we have spent 11 years transforming this vision
                into reality through thoughtful design and meticulous execution.
              </p>
              <p className="font-sans text-lg text-forest-700 mb-6 leading-relaxed">
                Innovative solutions for modern living challenges - this is not just our motto, but the driving
                force behind every project we undertake. We believe that great architecture is born from the
                perfect blend of creativity, functionality, and sustainability.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative h-[400px] rounded-lg overflow-hidden"
            >
              <Image
                src="/images/about-hero.png"
                alt="About Canvas Architects"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-forest-900 text-white">
        <div className="container-custom">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-4xl font-bold text-center mb-12"
          >
            Our Credentials
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="flex justify-center mb-4 text-forest-400">{stat.icon}</div>
                <div className="font-serif text-5xl font-bold mb-2">{stat.value}</div>
                <div className="font-sans text-lg text-forest-200">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-4xl font-bold text-center mb-12 text-forest-900"
          >
            Our Approach
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Client-Centric Design",
                description:
                  "We listen carefully to understand your vision, needs, and aspirations, ensuring every design reflects your unique requirements.",
              },
              {
                title: "Sustainable Solutions",
                description:
                  "Environmental responsibility is at the core of our practice. We integrate sustainable materials and energy-efficient systems.",
              },
              {
                title: "Innovative Excellence",
                description:
                  "Combining cutting-edge technology with timeless design principles to create spaces that are both beautiful and functional.",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="border border-forest-200 p-8 rounded-lg hover:border-forest-500 transition-colors"
              >
                <h3 className="font-serif text-2xl font-bold mb-4 text-forest-900">{item.title}</h3>
                <p className="font-sans text-forest-700 leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
