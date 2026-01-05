"use client";

import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { BackgroundPaths } from "@/components/ui/background-paths";
import { motion } from "framer-motion";
import { Target, Heart, Lightbulb, Users } from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Precision & Excellence",
    description: "Every detail matters in creating spaces that inspire and endure.",
  },
  {
    icon: Heart,
    title: "Sustainable Design",
    description: "Respect for environment and culture guides our creative process.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "Pushing boundaries with industrial chic and modern aesthetics.",
  },
  {
    icon: Users,
    title: "Client Partnership",
    description: "Collaborative approach ensuring your vision comes to life.",
  },
];

export default function About() {
  return (
    <main>
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center bg-gradient-ocean text-white overflow-hidden">
        <BackgroundPaths pathColor="#ffffff" className="opacity-10" />
        <div className="container-custom relative z-10 pt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="font-heading text-6xl md:text-7xl font-bold mb-6">
              About Us
            </h1>
            <p className="text-xl md:text-2xl text-ocean-100">
              8 years of architectural excellence in Noida
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/about-hero.jpg"
                  alt="Creative Building Designers Studio"
                  fill
                  className="object-cover"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6 text-sand-900">
                Our Story
              </h2>
              <div className="space-y-4 text-sand-700 leading-relaxed text-lg">
                <p>
                  Founded in 2016, Creative Building Designers has been at the forefront
                  of architectural innovation in Noida Sector 18. Our journey began with
                  a simple vision: to create spaces that harmonize functionality with
                  aesthetic excellence.
                </p>
                <p>
                  With a signature <strong>Industrial Chic</strong> style, we've specialized
                  in Healthcare and Landscape Architecture, bringing sustainable design
                  principles to every project we undertake.
                </p>
                <p>
                  Our philosophy centers on sustainable design that respects both environment
                  and culture. Each project is an opportunity to push creative boundaries
                  while maintaining our commitment to ecological responsibility.
                </p>
                <p>
                  Over the past 8 years, we've completed over 150 projects, earning the
                  trust of clients who value innovation, quality, and timeless design.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding bg-sand-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-5xl md:text-6xl font-bold mb-4 text-sand-900">
              Our Values
            </h2>
            <p className="text-xl text-sand-600 max-w-2xl mx-auto">
              The principles that guide everything we create
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 text-center card-hover"
              >
                <div className="w-16 h-16 bg-gradient-ocean rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-heading text-xl font-bold mb-3 text-sand-900">
                  {value.title}
                </h3>
                <p className="text-sand-600">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Design Philosophy */}
      <section className="section-padding bg-white relative overflow-hidden">
        <BackgroundPaths className="opacity-20" />
        <div className="container-custom relative z-10">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="font-heading text-5xl md:text-6xl font-bold mb-6 text-sand-900">
                Design Philosophy
              </h2>
              <div className="w-24 h-1 bg-gradient-ocean mx-auto mb-8"></div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="space-y-6 text-sand-700 text-lg leading-relaxed"
            >
              <p className="text-2xl font-heading text-sand-900 italic text-center">
                "Sustainable design that respects environment and culture"
              </p>
              <p>
                Our approach to architecture is rooted in the belief that great design
                must serve both people and planet. We don't just create buildings—we
                craft experiences that enhance lives while minimizing environmental impact.
              </p>
              <p>
                The Industrial Chic aesthetic we're known for isn't just a style—it's
                a reflection of our commitment to honest materials, functional beauty,
                and spaces that age gracefully. We celebrate raw textures, exposed
                structures, and the inherent beauty of authentic materials.
              </p>
              <p>
                Every project begins with deep listening. We immerse ourselves in
                understanding your needs, the site's context, and the cultural
                narratives that make each location unique. This research informs
                designs that are both globally informed and locally resonant.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="section-padding bg-gradient-ocean text-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="font-heading text-6xl font-bold mb-2">150+</div>
              <div className="text-ocean-100 text-lg">Completed Projects</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.5 }}
            >
              <div className="font-heading text-6xl font-bold mb-2">8</div>
              <div className="text-ocean-100 text-lg">Years of Excellence</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <div className="font-heading text-6xl font-bold mb-2">95%</div>
              <div className="text-ocean-100 text-lg">Client Satisfaction</div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
