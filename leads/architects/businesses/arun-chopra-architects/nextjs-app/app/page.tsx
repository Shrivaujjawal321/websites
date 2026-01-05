"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Award, Users, Building2, CheckCircle2 } from "lucide-react";
import { Vortex } from "@/components/ui/vortex";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";

const services = [
  {
    title: "Heritage Conservation",
    description: "Expert heritage conservation services delivered with expertise, innovation, and attention to detail.",
    icon: Building2,
  },
  {
    title: "Commercial Spaces",
    description: "Professional commercial spaces designed to maximize functionality and aesthetic appeal.",
    icon: Building2,
  },
  {
    title: "Educational Spaces",
    description: "Innovative educational environments that foster learning and creativity.",
    icon: Building2,
  },
  {
    title: "Healthcare Architecture",
    description: "Specialized healthcare facilities designed with patient-centered approach.",
    icon: Building2,
  },
];

const stats = [
  { value: "41+", label: "Completed Projects" },
  { value: "12", label: "Years Experience" },
  { value: "15", label: "Team Members" },
  { value: "98%", label: "Client Satisfaction" },
];

const projects = [
  {
    title: "Modern Family Residence",
    category: "Residential",
    location: "Civil Lines",
    image: "/images/project-1.png",
  },
  {
    title: "Corporate Headquarters",
    category: "Commercial",
    location: "Delhi",
    image: "/images/project-2.png",
  },
  {
    title: "Boutique Office",
    category: "Commercial",
    location: "Gurgaon",
    image: "/images/project-3.png",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
};

export default function HomePage() {
  return (
    <>
      {/* Hero Section with Vortex */}
      <section className="relative min-h-screen w-full overflow-hidden">
        <Vortex
          backgroundColor="transparent"
          rangeY={800}
          particleCount={500}
          baseHue={45}
          className="flex items-center flex-col justify-center px-6 md:px-10 py-4 w-full h-full"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center relative z-20"
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-5xl md:text-7xl font-serif font-bold mb-6 text-slate-50"
            >
              Transforming Spaces with{" "}
              <span className="text-yellow-500">Sustainable Architecture</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-xl md:text-2xl text-slate-300 mb-12 max-w-2xl mx-auto"
            >
              Award-winning architectural excellence in Delhi NCR. Creating designs that respect environment and culture.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Link
                href="/portfolio"
                className="px-8 py-4 bg-yellow-600 text-slate-950 font-semibold rounded-md hover:bg-yellow-500 transition-all duration-300 flex items-center gap-2 group"
              >
                Explore Projects
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/contact"
                className="px-8 py-4 bg-transparent border-2 border-slate-700 text-slate-50 font-semibold rounded-md hover:border-yellow-600 hover:text-yellow-500 transition-all duration-300"
              >
                Get Consultation
              </Link>
            </motion.div>
          </motion.div>
        </Vortex>
      </section>

      {/* Stats Section */}
      <section className="relative py-20 bg-slate-900/50 backdrop-blur-sm border-y border-slate-800/50">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-serif font-bold text-yellow-500 mb-2">
                  {stat.value}
                </div>
                <div className="text-sm md:text-base text-slate-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-50 mb-4">
              Our <span className="text-yellow-500">Services</span>
            </h2>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              Comprehensive architectural solutions tailored to your vision
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {services.map((service, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="group relative p-8 bg-slate-900/50 backdrop-blur-sm border border-slate-800/50 rounded-lg hover:border-yellow-600/50 transition-all duration-300"
              >
                <div className="w-16 h-16 mb-6 bg-yellow-600/10 rounded-lg flex items-center justify-center group-hover:bg-yellow-600/20 transition-colors">
                  <service.icon size={32} className="text-yellow-500" />
                </div>
                <h3 className="text-xl font-semibold text-slate-50 mb-3">
                  {service.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-center mt-12"
          >
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-6 py-3 border border-slate-700 text-slate-300 font-medium rounded-md hover:border-yellow-600 hover:text-yellow-500 transition-all duration-300"
            >
              View All Services
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="relative py-24 bg-slate-900/30 backdrop-blur-sm">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-50 mb-4">
              Featured <span className="text-yellow-500">Projects</span>
            </h2>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              Explore our portfolio of award-winning architectural designs
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {projects.map((project, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="group relative overflow-hidden rounded-lg border border-slate-800/50 hover:border-yellow-600/50 transition-all duration-300"
              >
                <div className="relative h-80 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-2xl font-serif font-bold text-slate-50 mb-2">
                    {project.title}
                  </h3>
                  <div className="flex items-center gap-2 text-sm text-slate-300">
                    <span className="px-3 py-1 bg-yellow-600/20 text-yellow-500 rounded-full">
                      {project.category}
                    </span>
                    <span>•</span>
                    <span>{project.location}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-center mt-12"
          >
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 px-8 py-4 bg-yellow-600 text-slate-950 font-semibold rounded-md hover:bg-yellow-500 transition-all duration-300"
            >
              View All Projects
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="relative py-24 overflow-hidden">
        <AnimatedGridPattern
          numSquares={30}
          maxOpacity={0.1}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(500px_circle_at_center,white,transparent)]",
            "inset-x-0 inset-y-[-30%] h-[200%] skew-y-12 fill-yellow-500/10 stroke-yellow-500/10"
          )}
        />
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-50 mb-4">
              Why Choose <span className="text-yellow-500">Us</span>
            </h2>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              Excellence in every detail, innovation in every design
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              "12+ Years of Industry Experience",
              "41+ Successfully Delivered Projects",
              "Sustainable & Eco-friendly Designs",
              "Experienced Team of 15 Professionals",
              "Client-Centric Approach",
              "Award-Winning Architecture",
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="flex items-start gap-3"
              >
                <CheckCircle2 size={24} className="text-yellow-500 flex-shrink-0 mt-1" />
                <span className="text-slate-300">{feature}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 bg-gradient-to-r from-slate-900 to-slate-800 border-y border-slate-700/50">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-50 mb-6">
              Ready to Start Your <span className="text-yellow-500">Project?</span>
            </h2>
            <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
              Let's collaborate to bring your architectural vision to life. Contact us today for a free consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/contact"
                className="px-8 py-4 bg-yellow-600 text-slate-950 font-semibold rounded-md hover:bg-yellow-500 transition-all duration-300 flex items-center gap-2"
              >
                Schedule Consultation
                <ArrowRight size={20} />
              </Link>
              <a
                href="tel:+911185876935"
                className="px-8 py-4 bg-transparent border-2 border-slate-600 text-slate-50 font-semibold rounded-md hover:border-yellow-600 hover:text-yellow-500 transition-all duration-300"
              >
                Call Now
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
