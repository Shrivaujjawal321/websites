"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Vortex } from "@/components/ui/vortex";
import { AnimatedTooltip } from "@/components/ui/animated-tooltip";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowRight } from "lucide-react";

const teamMembers = [
  {
    id: 1,
    name: "Lead Architect",
    designation: "Principal Designer",
    image: "/images/project-1.png",
  },
  {
    id: 2,
    name: "Senior Designer",
    designation: "Healthcare Specialist",
    image: "/images/project-2.png",
  },
  {
    id: 3,
    name: "Project Manager",
    designation: "Construction Lead",
    image: "/images/project-3.png",
  },
];

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section with Vortex */}
      <section className="relative h-screen overflow-hidden">
        <Vortex
          backgroundColor="#0a3580"
          particleCount={500}
          rangeY={800}
          baseHue={214}
          className="flex items-center flex-col justify-center px-4 md:px-10 py-4 w-full h-full"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center z-10"
          >
            <h1 className="font-lora text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
              Canvas Design Studio
            </h1>
            <p className="text-xl md:text-2xl text-sapphire-100 mb-8 max-w-2xl mx-auto">
              Designing Spaces That Inspire
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/portfolio"
                className="px-8 py-3 bg-white text-sapphire-700 rounded-lg font-semibold hover:bg-sapphire-50 transition-colors shadow-lg"
              >
                View Portfolio
              </Link>
              <Link
                href="/contact"
                className="px-8 py-3 border-2 border-white text-white rounded-lg font-semibold hover:bg-white/10 transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        </Vortex>
      </section>

      {/* About Preview */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div {...fadeInUp}>
              <h2 className="font-lora text-4xl font-bold text-sapphire-900 mb-6">
                About Canvas Design Studio
              </h2>
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                With 10 years of architectural excellence in Vasant Vihar, we transform visions into iconic structures. Specializing in Healthcare Architecture, Hospitality Design, and Heritage Conservation, we create spaces that inspire, function flawlessly, and stand the test of time.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-sapphire-600 font-semibold hover:text-sapphire-700 transition-colors"
              >
                Learn More <ArrowRight size={20} />
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="relative h-96 rounded-2xl overflow-hidden shadow-2xl"
            >
              <Image
                src="/images/about-hero.png"
                alt="About Canvas Design Studio"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 px-4 bg-sapphire-50">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeInUp} className="text-center mb-12">
            <h2 className="font-lora text-4xl font-bold text-sapphire-900 mb-4">
              Featured Projects
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Explore our portfolio of exceptional architectural designs
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Modern Residence", category: "Residential", location: "Vasant Vihar", image: "/images/project-1.png" },
              { title: "Corporate Office", category: "Commercial", location: "Delhi", image: "/images/project-2.png" },
              { title: "Luxury Villa", category: "Residential", location: "Gurgaon", image: "/images/project-3.png" },
            ].map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300"
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-lora text-2xl font-bold text-sapphire-900 mb-2">
                    {project.title}
                  </h3>
                  <p className="text-gray-600">
                    {project.category} • {project.location}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/portfolio"
              className="inline-block px-8 py-3 bg-sapphire-600 text-white rounded-lg font-semibold hover:bg-sapphire-700 transition-colors shadow-lg"
            >
              View All Projects
            </Link>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeInUp} className="text-center mb-12">
            <h2 className="font-lora text-4xl font-bold text-sapphire-900 mb-4">
              Our Services
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Comprehensive architectural solutions tailored to your needs
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              "Healthcare Architecture",
              "Hospitality Design",
              "Heritage Conservation",
              "Residential Design"
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-6 bg-sapphire-50 rounded-xl hover:bg-sapphire-100 transition-colors cursor-pointer border border-sapphire-200"
              >
                <h3 className="font-lora text-xl font-bold text-sapphire-900 mb-3">
                  {service}
                </h3>
                <p className="text-gray-600">
                  Professional {service.toLowerCase()} services delivered with expertise and innovation.
                </p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-block px-8 py-3 bg-sapphire-600 text-white rounded-lg font-semibold hover:bg-sapphire-700 transition-colors shadow-lg"
            >
              All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Team Section with Animated Tooltip */}
      <section className="py-20 px-4 bg-sapphire-900 text-white">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div {...fadeInUp}>
            <h2 className="font-lora text-4xl font-bold mb-6">
              Meet Our Team
            </h2>
            <p className="text-sapphire-200 text-lg mb-12 max-w-2xl mx-auto">
              Expert architects and designers dedicated to bringing your vision to life
            </p>
            <div className="flex justify-center">
              <AnimatedTooltip items={teamMembers} />
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-sapphire-700 to-sapphire-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div {...fadeInUp}>
            <h2 className="font-lora text-4xl font-bold mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-sapphire-100 text-lg mb-8">
              Let's discuss your vision and bring it to life with exceptional architecture.
            </p>
            <Link
              href="/contact"
              className="inline-block px-8 py-3 bg-white text-sapphire-700 rounded-lg font-semibold hover:bg-sapphire-50 transition-colors shadow-lg"
            >
              Get in Touch
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
