"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Boxes } from "@/components/ui/background-boxes";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";
import { ArrowRight, Award, Users, TrendingUp, Star } from "lucide-react";

const services = [
  {
    title: "Interior Architecture",
    description:
      "Professional interior architecture services delivered with expertise and attention to detail.",
    icon: "🏛️",
  },
  {
    title: "Healthcare Architecture",
    description:
      "Professional healthcare architecture services delivered with expertise and attention to detail.",
    icon: "🏥",
  },
  {
    title: "Hospitality Design",
    description:
      "Create memorable hospitality experiences through architecture that delights guests and drives business.",
    icon: "🏨",
  },
];

const projects = [
  {
    title: "Commercial Excellence",
    category: "Commercial",
    location: "Delhi NCR",
    year: "2024",
    image: "/images/project-1.png",
  },
  {
    title: "Residential Harmony",
    category: "Residential",
    location: "Chanakyapuri",
    year: "2024",
    image: "/images/project-2.png",
  },
  {
    title: "Urban Innovation",
    category: "Mixed Use",
    location: "Delhi NCR",
    year: "2023",
    image: "/images/project-3.png",
  },
  {
    title: "Contemporary Living",
    category: "Residential",
    location: "Chanakyapuri",
    year: "2023",
    image: "/images/project-4.png",
  },
];

const stats = [
  { label: "Years Experience", value: "18+", icon: TrendingUp },
  { label: "Completed Projects", value: "25+", icon: Award },
  { label: "Team Members", value: "11", icon: Users },
  { label: "Industry Awards", value: "1", icon: Star },
];

export default function HomePage() {
  return (
    <div className="bg-white">
      {/* Hero Section with Background Boxes */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-feldgrau-800">
        <div className="absolute inset-0 w-full h-full bg-feldgrau-900 z-20 [mask-image:radial-gradient(transparent,white)] pointer-events-none" />
        <Boxes />

        <div className="relative z-20 mx-auto max-w-7xl px-6 py-32 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-heading font-bold text-white mb-6"
          >
            Premium Design & Build
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-feldgrau-100 mb-8 max-w-3xl mx-auto"
          >
            Shaping Spaces, Shaping Lives
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-lg text-feldgrau-200 mb-12 max-w-4xl mx-auto"
          >
            With 18 years of architectural excellence in Chanakyapuri, we transform visions into iconic structures. Specializing in Interior Architecture, Healthcare Architecture, and Hospitality Design.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-md bg-feldgrau-500 px-8 py-3 text-lg font-semibold text-white shadow-lg hover:bg-feldgrau-400 transition-all duration-300"
            >
              Start Your Project
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 rounded-md border-2 border-feldgrau-300 px-8 py-3 text-lg font-semibold text-white hover:bg-feldgrau-700 transition-all duration-300"
            >
              View Portfolio
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-feldgrau-700">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <Icon className="h-8 w-8 mx-auto mb-4 text-feldgrau-300" />
                  <div className="text-4xl font-heading font-bold text-white mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm text-feldgrau-300">{stat.label}</div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-white relative">
        <AnimatedGridPattern
          numSquares={30}
          maxOpacity={0.1}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(500px_circle_at_center,white,transparent)]",
            "inset-x-0 inset-y-[-30%] h-[200%] skew-y-12 text-feldgrau-500"
          )}
        />
        <div className="mx-auto max-w-7xl px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-feldgrau-800 mb-4">
              What We Do
            </h2>
            <p className="text-xl text-feldgrau-600 max-w-2xl mx-auto">
              Comprehensive architectural services tailored to your needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-feldgrau-50 border border-feldgrau-200 rounded-lg p-8 hover:shadow-xl hover:border-feldgrau-400 transition-all duration-300"
              >
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="text-2xl font-heading font-bold text-feldgrau-800 mb-4">
                  {service.title}
                </h3>
                <p className="text-feldgrau-600">{service.description}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-feldgrau-700 font-semibold hover:text-feldgrau-500 transition-colors"
            >
              Explore All Services
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-24 bg-feldgrau-50">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-feldgrau-800 mb-4">
              Our Latest Work
            </h2>
            <p className="text-xl text-feldgrau-600 max-w-2xl mx-auto">
              Explore our recent projects showcasing innovation and excellence
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group relative overflow-hidden rounded-lg bg-white shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="relative h-80 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-heading font-bold text-feldgrau-800 mb-2">
                    {project.title}
                  </h3>
                  <div className="flex gap-4 text-sm text-feldgrau-600">
                    <span className="px-3 py-1 bg-feldgrau-100 rounded-full">
                      {project.category}
                    </span>
                    <span>{project.location}</span>
                    <span>{project.year}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 rounded-md bg-feldgrau-700 px-8 py-3 text-lg font-semibold text-white hover:bg-feldgrau-600 transition-all duration-300"
            >
              View All Projects
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-4xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-feldgrau-800 mb-12">
              What Our Clients Say
            </h2>
            <div className="bg-feldgrau-50 border-l-4 border-feldgrau-500 p-8 rounded-lg">
              <p className="text-xl text-feldgrau-700 italic mb-6">
                "Working with Premium Design & Build was an exceptional experience. Their attention to detail and understanding of our vision resulted in a space that exceeded our expectations."
              </p>
              <div className="text-feldgrau-600 font-semibold">
                - Satisfied Client
              </div>
              <div className="text-sm text-feldgrau-500">
                Residential Project, Chanakyapuri
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-feldgrau-800 text-white">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-feldgrau-200 mb-8">
              Let's discuss your vision and bring it to life with exceptional architecture.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-md bg-feldgrau-500 px-8 py-3 text-lg font-semibold text-white shadow-lg hover:bg-feldgrau-400 transition-all duration-300"
            >
              Schedule a Consultation
              <ArrowRight className="h-5 w-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
