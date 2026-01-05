"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { BackgroundPaths } from "@/components/ui/background-paths";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";
import { ArrowRight, Building2, Leaf, Heart, Trees } from "lucide-react";

const services = [
  {
    icon: Building2,
    title: "Hospitality Design",
    description: "Creating memorable spaces that enhance guest experiences and operational efficiency.",
  },
  {
    icon: Trees,
    title: "Landscape Architecture",
    description: "Harmonious outdoor environments that blend nature with architectural vision.",
  },
  {
    icon: Leaf,
    title: "Sustainable Architecture",
    description: "Eco-friendly designs that minimize environmental impact while maximizing efficiency.",
  },
  {
    icon: Heart,
    title: "Healthcare Architecture",
    description: "Healing environments designed for patient comfort and medical excellence.",
  },
];

const projects = [
  {
    title: "Modern Wellness Resort",
    category: "Hospitality",
    year: "2024",
    image: "/images/project-1.png",
  },
  {
    title: "Urban Green Spaces",
    category: "Landscape",
    year: "2024",
    image: "/images/project-2.png",
  },
  {
    title: "Sustainable Community Center",
    category: "Sustainable",
    year: "2023",
    image: "/images/project-3.png",
  },
];

const stats = [
  { value: "90+", label: "Completed Projects" },
  { value: "15", label: "Years Experience" },
  { value: "15+", label: "Team Members" },
  { value: "95%", label: "Client Satisfaction" },
];

export default function Home() {
  return (
    <div className="pt-20">
      {/* Hero Section with Background Paths */}
      <BackgroundPaths>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-bold text-slate-900 mb-6"
            >
              Architecture That{" "}
              <span className="text-sky-500">Transforms Lives</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl sm:text-2xl text-slate-600 mb-8 leading-relaxed"
            >
              Human-centric design focused on creating spaces that inspire, heal, and connect.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Link
                href="/portfolio"
                className="group bg-sky-500 text-white px-8 py-4 rounded-full hover:bg-sky-600 transition-all duration-300 font-medium text-lg flex items-center gap-2"
              >
                View Our Work
                <ArrowRight
                  size={20}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Link>
              <Link
                href="/contact"
                className="bg-white text-sky-600 px-8 py-4 rounded-full hover:bg-sky-50 transition-colors border-2 border-sky-200 font-medium text-lg"
              >
                Start Your Project
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </BackgroundPaths>

      {/* Services Section with Animated Grid */}
      <section className="py-20 bg-white relative overflow-hidden">
        <AnimatedGridPattern
          numSquares={30}
          maxOpacity={0.15}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(600px_circle_at_center,white,transparent)]",
            "inset-x-0 inset-y-[-30%] h-[200%] skew-y-12 fill-sky-100/50 stroke-sky-200/50"
          )}
        />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
              Our Expertise
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Comprehensive architectural solutions tailored to your vision
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group bg-white p-8 rounded-2xl border-2 border-sky-100 hover:border-sky-300 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
              >
                <div className="w-14 h-14 bg-sky-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-sky-500 transition-colors">
                  <service.icon className="w-7 h-7 text-sky-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sky-600 hover:text-sky-700 font-semibold text-lg group"
            >
              Explore All Services
              <ArrowRight
                size={20}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
              Featured Projects
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Explore our portfolio of award-winning architectural designs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-slate-900 mb-2">
                    {project.title}
                  </h3>
                  <div className="flex items-center gap-4 text-sm">
                    <span className="text-sky-600 font-medium">
                      {project.category}
                    </span>
                    <span className="text-slate-500">{project.year}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              href="/portfolio"
              className="bg-sky-500 text-white px-8 py-4 rounded-full hover:bg-sky-600 transition-colors font-medium text-lg inline-block"
            >
              View All Projects
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-sky-500">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-4xl sm:text-5xl font-bold text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-sky-100 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-sky-500 to-sky-600 rounded-3xl p-12 md:p-16 text-center"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
              Ready to Transform Your Space?
            </h2>
            <p className="text-xl text-sky-100 mb-8 max-w-2xl mx-auto">
              Let's collaborate to bring your architectural vision to life. Contact us today for a free consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="bg-white text-sky-600 px-8 py-4 rounded-full hover:bg-sky-50 transition-colors font-medium text-lg"
              >
                Schedule Consultation
              </Link>
              <a
                href="tel:+911125266274"
                className="bg-transparent text-white px-8 py-4 rounded-full hover:bg-white/10 transition-colors border-2 border-white font-medium text-lg"
              >
                Call +91-11-25266274
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
