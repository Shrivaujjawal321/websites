"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { BackgroundPaths } from "@/components/ui/background-paths";
import { AnimatedGrid } from "@/components/ui/animated-grid";
import { ArrowRight, Award, Users, Building2, CheckCircle } from "lucide-react";

const services = [
  {
    title: "Hospitality Design",
    description:
      "Expert hospitality design solutions delivered with expertise, innovation, and attention to detail.",
    icon: Building2,
  },
  {
    title: "Heritage Conservation",
    description:
      "Professional heritage conservation services that preserve history while embracing modern functionality.",
    icon: Award,
  },
];

const stats = [
  { value: "89+", label: "Completed Projects" },
  { value: "15", label: "Years Experience" },
  { value: "3", label: "Team Members" },
  { value: "100%", label: "Client Satisfaction" },
];

const projects = [
  {
    title: "Luxury Hotel Resort",
    category: "Hospitality Design",
    description: "A stunning hospitality project that redefines luxury and comfort",
    year: "2024",
  },
  {
    title: "Historic Building Restoration",
    category: "Heritage Conservation",
    description: "Preserving architectural heritage with modern techniques",
    year: "2023",
  },
  {
    title: "Boutique Hospitality Space",
    category: "Hospitality Design",
    description: "Contemporary design meets traditional hospitality values",
    year: "2024",
  },
];

export default function Home() {
  return (
    <div className="pt-16 md:pt-20">
      {/* Hero Section with Background Paths */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <BackgroundPaths title="">
          <div className="container mx-auto px-4 md:px-6 text-center">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 tracking-tight font-heading text-gray-900"
            >
              Nikhil Malhotra
              <br />
              <span className="text-primary">Urban Designers</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto"
            >
              Creating spaces that blend functionality with aesthetic appeal
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link
                href="/portfolio"
                className="inline-flex items-center px-8 py-4 bg-primary text-white rounded-md hover:bg-primary-dark transition-colors font-medium text-lg group"
              >
                View Our Work
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center px-8 py-4 border-2 border-primary text-primary rounded-md hover:bg-primary hover:text-white transition-colors font-medium text-lg"
              >
                Get Started
              </Link>
            </motion.div>
          </div>
        </BackgroundPaths>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold mb-2 font-heading">
                  {stat.value}
                </div>
                <div className="text-primary-light text-sm md:text-base">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section with Animated Grid */}
      <section className="py-20 bg-gray-50 relative">
        <AnimatedGrid className="absolute inset-0" />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 font-heading">
              Our Services
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Comprehensive architectural solutions tailored to your vision
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow border border-primary/10"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                  <service.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-4 font-heading">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              href="/services"
              className="inline-flex items-center px-8 py-3 bg-primary text-white rounded-md hover:bg-primary-dark transition-colors font-medium"
            >
              All Services
              <ArrowRight className="ml-2" size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 font-heading">
              Featured Projects
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Explore our portfolio of award-winning architectural designs
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/20"
              >
                <div className="aspect-video bg-gradient-to-br from-primary/20 to-primary/40 flex items-center justify-center">
                  <Building2 className="w-20 h-20 text-primary opacity-50" />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
                      {project.category}
                    </span>
                    <span className="text-xs font-medium text-gray-500">
                      {project.year}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold mb-2 font-heading group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 text-sm">{project.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              href="/portfolio"
              className="inline-flex items-center px-8 py-3 bg-primary text-white rounded-md hover:bg-primary-dark transition-colors font-medium"
            >
              View All Projects
              <ArrowRight className="ml-2" size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 font-heading">
              Why Choose Us
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Excellence in every aspect of architectural design and execution
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                title: "15 Years of Excellence",
                description: "Over a decade of proven expertise in architectural design",
              },
              {
                title: "Award-Winning Designs",
                description: "Recognition for innovative and sustainable architecture",
              },
              {
                title: "Client-Centric Approach",
                description: "Your vision brought to life with personalized attention",
              },
              {
                title: "Expert Team",
                description: "Skilled professionals dedicated to quality craftsmanship",
              },
              {
                title: "Sustainable Solutions",
                description: "Environmentally conscious design that stands the test of time",
              },
              {
                title: "On-Time Delivery",
                description: "Committed to meeting deadlines without compromising quality",
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start space-x-4"
              >
                <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-lg mb-2 font-heading">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-primary-dark text-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 font-heading">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-primary-light mb-8 max-w-2xl mx-auto">
              Let's collaborate to bring your architectural vision to life.
              Contact us today for a free consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center px-8 py-4 bg-white text-primary rounded-md hover:bg-gray-100 transition-colors font-medium text-lg"
              >
                Schedule Consultation
              </Link>
              <a
                href="tel:+911195985986"
                className="inline-flex items-center px-8 py-4 border-2 border-white text-white rounded-md hover:bg-white hover:text-primary transition-colors font-medium text-lg"
              >
                Call Now
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
