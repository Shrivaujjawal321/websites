"use client";

import { Vortex } from "@/components/ui/vortex";
import { AnimatedTooltip } from "@/components/ui/animated-tooltip";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Building2,
  Users,
  Award,
  TrendingUp,
  Palmtree,
  Hotel,
} from "lucide-react";

const teamMembers = [
  {
    id: 1,
    name: "Pooja Verma",
    designation: "Principal Architect",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop",
  },
  {
    id: 2,
    name: "Rajesh Kumar",
    designation: "Lead Designer",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop",
  },
  {
    id: 3,
    name: "Anjali Sharma",
    designation: "Project Manager",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop",
  },
  {
    id: 4,
    name: "Vikram Singh",
    designation: "Senior Architect",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
  },
];

const stats = [
  { icon: Building2, value: "132+", label: "Projects Completed" },
  { icon: Users, value: "12", label: "Team Members" },
  { icon: Award, value: "23", label: "Years Experience" },
  { icon: TrendingUp, value: "95%", label: "Client Satisfaction" },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section with Vortex */}
      <section className="relative h-[90vh] w-full overflow-hidden">
        <Vortex
          backgroundColor="#4A2C0D"
          baseHue={30}
          particleCount={500}
          rangeY={800}
          className="flex items-center flex-col justify-center px-2 md:px-10 py-4 w-full h-full"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-sepia-50 mb-6">
              Pooja Verma Design & Build
            </h1>
            <p className="text-xl md:text-2xl text-sepia-100 mb-8 max-w-2xl mx-auto">
              Transforming Spaces with Timeless Design and Architectural Excellence
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/portfolio"
                className="px-8 py-4 bg-sepia-gradient-light text-sepia-50 rounded-lg hover:shadow-2xl transition-all duration-300 font-semibold flex items-center gap-2 group"
              >
                View Our Work
                <ArrowRight
                  size={20}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Link>
              <Link
                href="/contact"
                className="px-8 py-4 bg-transparent border-2 border-sepia-200 text-sepia-50 rounded-lg hover:bg-sepia-50 hover:text-sepia-900 transition-all duration-300 font-semibold"
              >
                Get In Touch
              </Link>
            </div>
          </motion.div>
        </Vortex>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-sepia-gradient text-sepia-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <stat.icon className="w-12 h-12 mx-auto mb-4 text-sepia-300" />
                <div className="text-4xl md:text-5xl font-bold mb-2">
                  {stat.value}
                </div>
                <div className="text-sepia-200 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-sepia-50 relative overflow-hidden">
        <AnimatedGridPattern
          numSquares={30}
          maxOpacity={0.1}
          duration={3}
          className="absolute inset-0"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-sepia-900 mb-6">
                Creating Spaces That Inspire
              </h2>
              <p className="text-lg text-sepia-700 mb-6">
                Based in Karol Bagh, Delhi NCR, Pooja Verma Design & Build has
                been transforming architectural visions into reality for over 23
                years. Our commitment to innovative solutions and meticulous
                attention to detail sets us apart.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="text-sepia-600 mt-1 flex-shrink-0" />
                  <p className="text-sepia-700">
                    Award-winning designs recognized for excellence and innovation
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="text-sepia-600 mt-1 flex-shrink-0" />
                  <p className="text-sepia-700">
                    Sustainable practices integrated into every project
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="text-sepia-600 mt-1 flex-shrink-0" />
                  <p className="text-sepia-700">
                    Client-focused approach ensuring satisfaction at every stage
                  </p>
                </div>
              </div>
              <Link
                href="/about"
                className="inline-block mt-8 px-8 py-3 bg-sepia-gradient text-sepia-50 rounded-lg hover:shadow-xl transition-all duration-300 font-semibold"
              >
                Learn More About Us
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop"
                alt="Modern Architecture"
                className="rounded-2xl shadow-2xl w-full h-[400px] object-cover"
              />
              <div className="absolute -bottom-6 -left-6 bg-sepia-800 text-sepia-50 p-6 rounded-xl shadow-xl max-w-xs">
                <p className="text-3xl font-bold mb-2">23 Years</p>
                <p className="text-sepia-200">Of Architectural Excellence</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-sepia-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-sepia-900 mb-4">
              Our Services
            </h2>
            <p className="text-lg text-sepia-700 max-w-2xl mx-auto">
              Comprehensive architectural solutions tailored to your vision
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
              className="bg-sepia-50 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 group"
            >
              <div className="bg-sepia-gradient w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Palmtree className="text-sepia-50" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-sepia-900 mb-4">
                Landscape Architecture
              </h3>
              <p className="text-sepia-700 mb-6">
                Professional landscape architecture services delivered with
                expertise, innovation, and attention to detail that defines
                Pooja Verma Design & Build.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-start gap-2 text-sepia-700">
                  <CheckCircle2 size={20} className="text-sepia-600 mt-1" />
                  Comprehensive design documentation
                </li>
                <li className="flex items-start gap-2 text-sepia-700">
                  <CheckCircle2 size={20} className="text-sepia-600 mt-1" />
                  3D visualizations and renderings
                </li>
                <li className="flex items-start gap-2 text-sepia-700">
                  <CheckCircle2 size={20} className="text-sepia-600 mt-1" />
                  Project coordination and supervision
                </li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-sepia-50 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 group"
            >
              <div className="bg-sepia-gradient w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Hotel className="text-sepia-50" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-sepia-900 mb-4">
                Hospitality Design
              </h3>
              <p className="text-sepia-700 mb-6">
                Professional hospitality design services delivered with
                expertise, innovation, and attention to detail that defines
                Pooja Verma Design & Build.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-start gap-2 text-sepia-700">
                  <CheckCircle2 size={20} className="text-sepia-600 mt-1" />
                  Comprehensive design documentation
                </li>
                <li className="flex items-start gap-2 text-sepia-700">
                  <CheckCircle2 size={20} className="text-sepia-600 mt-1" />
                  3D visualizations and renderings
                </li>
                <li className="flex items-start gap-2 text-sepia-700">
                  <CheckCircle2 size={20} className="text-sepia-600 mt-1" />
                  Project coordination and supervision
                </li>
              </ul>
            </motion.div>
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-block px-8 py-3 bg-sepia-gradient text-sepia-50 rounded-lg hover:shadow-xl transition-all duration-300 font-semibold"
            >
              Explore All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Team Section with Animated Tooltip */}
      <section className="py-20 bg-sepia-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-sepia-900 mb-4">
              Meet Our Team
            </h2>
            <p className="text-lg text-sepia-700 max-w-2xl mx-auto mb-8">
              Our talented team of 12 professionals brings expertise and passion
              to every project
            </p>
            <div className="flex justify-center">
              <AnimatedTooltip items={teamMembers} />
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-sepia-gradient text-sepia-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-sepia-100 mb-8">
              Let's collaborate to bring your architectural vision to life.
              Contact us today for a free consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="px-8 py-4 bg-sepia-50 text-sepia-900 rounded-lg hover:bg-sepia-100 transition-all duration-300 font-semibold"
              >
                Schedule Consultation
              </Link>
              <a
                href="tel:+911192334344"
                className="px-8 py-4 bg-transparent border-2 border-sepia-200 text-sepia-50 rounded-lg hover:bg-sepia-800 transition-all duration-300 font-semibold"
              >
                Call +91-11-92334344
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
