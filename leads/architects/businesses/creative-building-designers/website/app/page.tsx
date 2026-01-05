"use client";

import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Vortex } from "@/components/ui/vortex";
import { BackgroundPaths } from "@/components/ui/background-paths";
import { ArrowRight, CheckCircle2, Award, Users, Building2 } from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    title: "Healthcare Architecture",
    description: "Specialized healthcare facilities designed for optimal patient care and operational efficiency.",
    icon: "🏥",
  },
  {
    title: "Landscape Architecture",
    description: "Sustainable outdoor spaces that harmonize with nature and enhance urban environments.",
    icon: "🌳",
  },
];

const projects = [
  {
    title: "Modern Healthcare Center",
    category: "Healthcare",
    image: "/images/project-1.jpg",
    year: "2024",
  },
  {
    title: "Urban Garden Plaza",
    category: "Landscape",
    image: "/images/project-2.jpg",
    year: "2024",
  },
  {
    title: "Industrial Loft Complex",
    category: "Commercial",
    image: "/images/project-3.jpg",
    year: "2023",
  },
];

const stats = [
  { icon: Building2, value: "150+", label: "Projects Completed" },
  { icon: Users, value: "8", label: "Years Experience" },
  { icon: Award, value: "40+", label: "Awards Won" },
  { icon: CheckCircle2, value: "95%", label: "Client Satisfaction" },
];

export default function Home() {
  return (
    <main>
      <Navbar />

      {/* Hero Section with Vortex */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <Vortex
          baseHue={200}
          particleCount={500}
          className="absolute inset-0"
          containerClassName="absolute inset-0"
        >
          <div className="container-custom relative z-10 pt-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-4xl mx-auto text-center"
            >
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="font-heading text-6xl md:text-7xl lg:text-8xl font-bold mb-6 text-sand-900"
              >
                Creative Building Designers
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="text-xl md:text-2xl text-sand-700 mb-8 max-w-3xl mx-auto"
              >
                Sustainable design that respects environment and culture.
                Specializing in Industrial Chic architecture.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="flex flex-col sm:flex-row gap-4 justify-center"
              >
                <Link href="/portfolio" className="btn-primary inline-flex items-center gap-2">
                  View Our Work <ArrowRight className="w-5 h-5" />
                </Link>
                <Link href="/contact" className="btn-secondary">
                  Get In Touch
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </Vortex>
      </section>

      {/* Services Section */}
      <section className="section-padding bg-white relative">
        <BackgroundPaths className="opacity-30" />
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-5xl md:text-6xl font-bold mb-4 text-sand-900">
              Our Specializations
            </h2>
            <p className="text-xl text-sand-600 max-w-2xl mx-auto">
              Expert architectural solutions tailored to your unique vision
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                className="bg-gradient-to-br from-ocean-50 to-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-ocean-100"
              >
                <div className="text-6xl mb-4">{service.icon}</div>
                <h3 className="font-heading text-2xl font-bold mb-3 text-sand-900">
                  {service.title}
                </h3>
                <p className="text-sand-600 leading-relaxed">{service.description}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/services" className="btn-primary inline-flex items-center gap-2">
              All Services <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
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
              Featured Projects
            </h2>
            <p className="text-xl text-sand-600 max-w-2xl mx-auto">
              Explore our portfolio of innovative architectural designs
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="group card-hover bg-white rounded-2xl overflow-hidden shadow-lg"
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-sand-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-semibold px-3 py-1 bg-ocean-100 text-ocean-700 rounded-full">
                      {project.category}
                    </span>
                    <span className="text-xs font-semibold px-3 py-1 bg-sand-100 text-sand-700 rounded-full">
                      {project.year}
                    </span>
                  </div>
                  <h3 className="font-heading text-xl font-bold text-sand-900 mb-2">
                    {project.title}
                  </h3>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/portfolio" className="btn-primary inline-flex items-center gap-2">
              View All Projects <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding bg-gradient-ocean text-white relative overflow-hidden">
        <BackgroundPaths pathColor="#ffffff" className="opacity-10" />
        <div className="container-custom relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="text-center"
              >
                <stat.icon className="w-12 h-12 mx-auto mb-4" />
                <div className="font-heading text-4xl md:text-5xl font-bold mb-2">
                  {stat.value}
                </div>
                <div className="text-ocean-100 text-sm md:text-base">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="bg-gradient-ocean rounded-3xl p-12 md:p-16 text-center text-white shadow-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
                Ready to Start Your Project?
              </h2>
              <p className="text-xl text-ocean-100 mb-8 max-w-2xl mx-auto">
                Let's collaborate to bring your architectural vision to life
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-white text-ocean-600 hover:bg-ocean-50 px-8 py-4 rounded-lg font-semibold transition-all duration-300 hover:scale-105 shadow-lg"
              >
                Schedule a Consultation <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
