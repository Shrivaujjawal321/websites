"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Building2, Heart, TreePine, Store, Award, Users, CheckCircle } from "lucide-react";
import { Boxes } from "@/components/ui/background-boxes";
import { AnimatedTooltip } from "@/components/ui/animated-tooltip";

const services = [
  {
    icon: Building2,
    title: "Residential Design",
    description: "Transform your living spaces with thoughtful residential architecture that balances aesthetics, functionality, and your unique lifestyle needs.",
  },
  {
    icon: Heart,
    title: "Healthcare Architecture",
    description: "Professional healthcare architecture services delivered with expertise and attention to detail.",
  },
  {
    icon: TreePine,
    title: "Landscape Architecture",
    description: "Design outdoor spaces that harmonize with architecture and enhance the natural environment.",
  },
  {
    icon: Store,
    title: "Commercial Spaces",
    description: "Create dynamic commercial environments that inspire productivity and reflect corporate values.",
  },
];

const projects = [
  {
    title: "Modern Villa",
    category: "Residential",
    location: "Hauz Khas",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop",
  },
  {
    title: "Healthcare Center",
    category: "Healthcare",
    location: "Delhi NCR",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&h=600&fit=crop",
  },
  {
    title: "Urban Garden",
    category: "Landscape",
    location: "Delhi",
    image: "https://images.unsplash.com/photo-1558904541-efa843a96f01?w=800&h=600&fit=crop",
  },
  {
    title: "Corporate Office",
    category: "Commercial",
    location: "Hauz Khas",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop",
  },
];

const teamMembers = [
  {
    id: 1,
    name: "Nikhil Jain",
    designation: "Principal Architect",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
  },
  {
    id: 2,
    name: "Senior Architect",
    designation: "Design Lead",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
  },
  {
    id: 3,
    name: "Project Manager",
    designation: "Operations",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop",
  },
  {
    id: 4,
    name: "Design Architect",
    designation: "Conceptual Design",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop",
  },
];

const stats = [
  { value: "101+", label: "Projects Completed" },
  { value: "9+", label: "Years Experience" },
  { value: "15", label: "Team Members" },
  { value: "2", label: "Awards Won" },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section with Background Boxes */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-byzantium-950">
        <div className="absolute inset-0 w-full h-full bg-byzantium-950 z-20 [mask-image:radial-gradient(transparent,white)] pointer-events-none" />
        <Boxes />

        <div className="relative z-30 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-italiana text-5xl md:text-7xl lg:text-8xl text-white mb-6"
          >
            Architecture Beyond Imagination
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-byzantium-100 mb-8 max-w-3xl mx-auto"
          >
            With 9 years of architectural excellence in Hauz Khas, we transform visions into iconic structures.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link
              href="/contact"
              className="bg-byzantium-500 text-white px-8 py-4 rounded-md hover:bg-byzantium-600 transition-colors duration-200 font-karla font-medium flex items-center gap-2 group"
            >
              Start Your Project
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </Link>
            <Link
              href="/portfolio"
              className="border-2 border-byzantium-300 text-byzantium-100 px-8 py-4 rounded-md hover:bg-byzantium-900 transition-colors duration-200 font-karla font-medium"
            >
              View Portfolio
            </Link>
          </motion.div>

          {/* Team Members with Animated Tooltip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-16 flex flex-col items-center gap-4"
          >
            <p className="text-byzantium-200 text-sm">Meet Our Expert Team</p>
            <AnimatedTooltip items={teamMembers} />
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-byzantium-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="font-italiana text-4xl md:text-5xl text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-byzantium-200 font-karla">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-italiana text-4xl md:text-5xl text-byzantium-900 mb-4">
              What We Do
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive architectural services tailored to your needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group p-6 bg-white border border-gray-200 rounded-lg hover:border-byzantium-500 hover:shadow-xl transition-all duration-300"
              >
                <div className="w-16 h-16 bg-byzantium-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-byzantium-500 transition-colors duration-300">
                  <service.icon className="text-byzantium-500 group-hover:text-white transition-colors duration-300" size={32} />
                </div>
                <h3 className="font-italiana text-xl text-byzantium-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {service.description}
                </p>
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
              href="/services"
              className="inline-flex items-center gap-2 text-byzantium-600 hover:text-byzantium-700 font-karla font-medium group"
            >
              Explore All Services
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-italiana text-4xl md:text-5xl text-byzantium-900 mb-4">
              Our Latest Work
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Explore our recent projects showcasing innovation and excellence
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-lg mb-4 aspect-[4/3]">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-byzantium-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <span className="text-white font-karla text-sm">{project.location}</span>
                  </div>
                </div>
                <h3 className="font-italiana text-xl text-byzantium-900 mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-600 text-sm">{project.category}</p>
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
              className="bg-byzantium-500 text-white px-8 py-4 rounded-md hover:bg-byzantium-600 transition-colors duration-200 font-karla font-medium inline-flex items-center gap-2 group"
            >
              View All Projects
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-italiana text-4xl md:text-5xl text-byzantium-900 mb-4">
              Why Nikhil Jain Design Associates?
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { title: "9+ Years Experience", description: "Proven track record with 101+ successful projects across Hauz Khas and beyond." },
              { title: "Award-Winning Design", description: "Recognized with 2 industry awards for design excellence and innovation." },
              { title: "Expert Team", description: "15 dedicated professionals including 2 licensed architects working on your project." },
              { title: "Client-Centric Approach", description: "Sustainable design that respects environment and culture" },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex gap-4"
              >
                <div className="flex-shrink-0">
                  <CheckCircle className="text-byzantium-500" size={24} />
                </div>
                <div>
                  <h3 className="font-italiana text-xl text-byzantium-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-byzantium-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="font-italiana text-4xl md:text-5xl mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-byzantium-100 mb-8">
              Let's discuss your vision and bring it to life with exceptional architecture.
            </p>
            <Link
              href="/contact"
              className="bg-white text-byzantium-900 px-8 py-4 rounded-md hover:bg-gray-100 transition-colors duration-200 font-karla font-medium inline-flex items-center gap-2 group"
            >
              Schedule a Consultation
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
