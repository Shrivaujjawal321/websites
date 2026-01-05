"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CanvasRevealEffect } from "@/components/ui/canvas-reveal-effect";
import { AnimatedTooltip } from "@/components/ui/animated-tooltip";
import { AnimatedGrid } from "@/components/ui/animated-grid";
import { ArrowRight, Building2, Users, Award, TrendingUp, CheckCircle2 } from "lucide-react";
import Link from "next/link";

const teamMembers = [
  {
    id: 1,
    name: "Architect Lead",
    designation: "Principal Architect",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop",
  },
  {
    id: 2,
    name: "Design Head",
    designation: "Senior Designer",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop",
  },
  {
    id: 3,
    name: "Project Manager",
    designation: "Project Coordinator",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop",
  },
];

const services = [
  {
    title: "Educational Spaces",
    description: "Creating inspiring learning environments that foster creativity and knowledge",
    icon: Building2,
    color: "229, 43, 80",
  },
  {
    title: "Commercial Spaces",
    description: "Innovative commercial designs that enhance business productivity and brand identity",
    icon: TrendingUp,
    color: "163, 29, 58",
  },
  {
    title: "Healthcare Architecture",
    description: "Patient-centered healthcare facilities designed for healing and comfort",
    icon: Users,
    color: "244, 122, 148",
  },
  {
    title: "Heritage Conservation",
    description: "Preserving architectural heritage while adapting to modern needs",
    icon: Award,
    color: "229, 43, 80",
  },
];

const Card = ({
  title,
  description,
  icon: Icon,
  children,
}: {
  title: string;
  description: string;
  icon: any;
  children?: React.ReactNode;
}) => {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="border border-amaranth/20 group/canvas-card flex items-center justify-center max-w-sm w-full mx-auto p-6 relative h-[30rem] rounded-2xl hover:border-amaranth/40 transition-all duration-300 bg-white shadow-lg hover:shadow-2xl"
    >
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="h-full w-full absolute inset-0 rounded-2xl overflow-hidden"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-20 text-center">
        <div className="text-center group-hover/canvas-card:-translate-y-4 group-hover/canvas-card:opacity-0 transition duration-200 w-full mx-auto flex items-center justify-center">
          <Icon className="w-16 h-16 text-amaranth" />
        </div>
        <h2 className="font-fraunces text-2xl opacity-0 group-hover/canvas-card:opacity-100 relative z-10 text-black mt-4 font-bold group-hover/canvas-card:text-white group-hover/canvas-card:-translate-y-2 transition duration-200">
          {title}
        </h2>
        <p className="text-sm opacity-0 group-hover/canvas-card:opacity-100 relative z-10 text-gray-600 mt-2 group-hover/canvas-card:text-white/90 transition duration-200">
          {description}
        </p>
      </div>
    </div>
  );
};

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section with Animated Grid */}
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
        <AnimatedGrid className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/50 to-white"></div>
        </AnimatedGrid>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 relative z-10">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="font-fraunces text-5xl md:text-7xl lg:text-8xl font-bold mb-6 bg-gradient-to-r from-amaranth via-amaranth-dark to-amaranth bg-clip-text text-transparent leading-tight">
                Transforming Spaces with Minimalist Design
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed"
            >
              19 years of architectural excellence in Educational Spaces, Commercial Spaces, Healthcare Architecture, and Heritage Conservation
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16"
            >
              <Link href="/portfolio">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-amaranth text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-amaranth-dark transition-colors duration-300 shadow-xl hover:shadow-2xl flex items-center space-x-2"
                >
                  <span>View Our Work</span>
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
              </Link>
              <Link href="/contact">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="border-2 border-amaranth text-amaranth px-8 py-4 rounded-full font-semibold text-lg hover:bg-amaranth hover:text-white transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  Get Consultation
                </motion.button>
              </Link>
            </motion.div>

            {/* Team Members with Animated Tooltip */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col items-center space-y-4"
            >
              <p className="text-gray-600 font-medium">Meet Our Expert Team</p>
              <AnimatedTooltip items={teamMembers} />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section with Canvas Reveal */}
      <section className="py-32 bg-gradient-to-b from-white to-amaranth-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <h2 className="font-fraunces text-4xl md:text-6xl font-bold mb-6 text-gray-900">
              Our Specialized Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive architectural solutions tailored to your unique vision and requirements
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
              >
                <Card title={service.title} description={service.description} icon={service.icon}>
                  <CanvasRevealEffect
                    animationSpeed={3}
                    containerClassName="bg-amaranth"
                    colors={[[parseInt(service.color.split(",")[0]), parseInt(service.color.split(",")[1]), parseInt(service.color.split(",")[2])]]}
                    dotSize={2}
                  />
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mt-16"
          >
            <Link href="/services">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-amaranth text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-amaranth-dark transition-colors duration-300 shadow-xl hover:shadow-2xl inline-flex items-center space-x-2"
              >
                <span>Explore All Services</span>
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-amaranth text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff22_1px,transparent_1px),linear-gradient(to_bottom,#ffffff22_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            {[
              { value: "114+", label: "Projects Completed" },
              { value: "19", label: "Years Experience" },
              { value: "3", label: "Expert Team Members" },
              { value: "95%", label: "Client Satisfaction" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="font-fraunces text-5xl md:text-6xl font-bold mb-2">{stat.value}</div>
                <div className="text-amaranth-100 text-lg">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <h2 className="font-fraunces text-4xl md:text-6xl font-bold mb-6 text-gray-900">
              Why Choose Us
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Sustainable design that respects environment and culture
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Sustainable Design",
                description: "Environmentally conscious architecture that minimizes ecological impact",
              },
              {
                title: "Cultural Respect",
                description: "Designs that honor local heritage and cultural significance",
              },
              {
                title: "Expert Team",
                description: "Skilled professionals with 19 years of combined experience",
              },
              {
                title: "Client-Centric",
                description: "Your vision and satisfaction are our top priorities",
              },
              {
                title: "Innovation",
                description: "Cutting-edge design solutions with modern technology",
              },
              {
                title: "Quality Assurance",
                description: "Meticulous attention to detail in every project phase",
              },
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-gradient-to-br from-amaranth-50 to-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300 border border-amaranth/10"
              >
                <CheckCircle2 className="w-12 h-12 text-amaranth mb-4" />
                <h3 className="font-fraunces text-2xl font-bold mb-3 text-gray-900">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-gradient-to-br from-amaranth via-amaranth-dark to-amaranth-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff22_1px,transparent_1px),linear-gradient(to_bottom,#ffffff22_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-fraunces text-4xl md:text-6xl font-bold mb-6">
              Ready to Transform Your Space?
            </h2>
            <p className="text-xl md:text-2xl mb-12 text-amaranth-100">
              Let&apos;s collaborate to bring your architectural vision to life
            </p>
            <Link href="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-amaranth px-10 py-5 rounded-full font-bold text-xl hover:bg-amaranth-50 transition-colors duration-300 shadow-2xl inline-flex items-center space-x-2"
              >
                <span>Start Your Project</span>
                <ArrowRight className="w-6 h-6" />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
