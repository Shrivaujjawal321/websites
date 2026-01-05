"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Award, Users, Building2, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Vortex } from "@/components/ui/vortex";

export default function Home() {
  const services = [
    {
      title: "Educational Spaces",
      description: "Professional educational spaces services delivered with expertise, innovation, and attention to detail.",
      icon: Building2,
    },
    {
      title: "Healthcare Architecture",
      description: "Professional healthcare architecture services delivered with expertise, innovation, and attention to detail.",
      icon: Building2,
    },
  ];

  const stats = [
    { label: "Projects Completed", value: "74+", icon: Award },
    { label: "Years Experience", value: "18", icon: TrendingUp },
    { label: "Team Members", value: "5", icon: Users },
    { label: "Client Satisfaction", value: "95%", icon: Award },
  ];

  const projects = [
    {
      title: "Commercial Excellence",
      description: "Modern commercial space with sustainable design principles",
      category: "Commercial",
      year: "2024",
      image: "/assets/images/project-1.png",
    },
    {
      title: "Residential Harmony",
      description: "Luxurious family home blending comfort with elegance",
      category: "Residential",
      year: "2024",
      image: "/assets/images/project-2.png",
    },
    {
      title: "Urban Innovation",
      description: "Contemporary urban development with smart integration",
      category: "Mixed Use",
      year: "2023",
      image: "/assets/images/project-3.png",
    },
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section with Vortex */}
      <section className="relative min-h-screen flex items-center justify-center">
        <Vortex
          backgroundColor="#893F45"
          rangeY={800}
          particleCount={500}
          baseHue={355}
          className="flex items-center flex-col justify-center px-4 md:px-10 py-4 w-full h-full"
          containerClassName="min-h-screen"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-5xl mx-auto"
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-heading text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight"
            >
              Vikram Khanna
              <br />
              <span className="text-burgundy-200">Architecture Studio</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="font-body text-xl md:text-2xl text-burgundy-100 mb-12 max-w-3xl mx-auto"
            >
              Transforming Spaces with Traditional with Modern Elements Design
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Button asChild size="lg" variant="secondary" className="text-lg">
                <Link href="/portfolio">
                  View Projects
                  <ArrowRight className="ml-2" size={20} />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="text-lg bg-white/10 backdrop-blur-sm border-white text-white hover:bg-white hover:text-cordovan-600">
                <Link href="/contact">Contact Us</Link>
              </Button>
            </motion.div>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2"
            >
              <motion.div className="w-1.5 h-3 bg-white rounded-full" />
            </motion.div>
          </motion.div>
        </Vortex>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-gradient-to-br from-burgundy-50 via-white to-cordovan-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-cordovan-600 mb-4">
              Our Services
            </h2>
            <p className="font-body text-lg text-burgundy-800 max-w-2xl mx-auto">
              Comprehensive architectural solutions tailored to your vision
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-cordovan-100 hover:border-cordovan-300"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-cordovan-600 to-burgundy-700 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <service.icon className="text-white" size={32} />
                </div>
                <h3 className="font-heading text-2xl font-bold text-cordovan-600 mb-3">
                  {service.title}
                </h3>
                <p className="font-body text-burgundy-700">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-center mt-12"
          >
            <Button asChild size="lg" variant="outline">
              <Link href="/services">
                View All Services
                <ArrowRight className="ml-2" size={20} />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-br from-cordovan-600 via-burgundy-800 to-wine-900 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <stat.icon className="mx-auto mb-4 text-burgundy-200" size={40} />
                <div className="font-heading text-4xl md:text-5xl font-bold mb-2">
                  {stat.value}
                </div>
                <div className="font-body text-burgundy-100">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Preview */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-cordovan-600 mb-4">
              Featured Projects
            </h2>
            <p className="font-body text-lg text-burgundy-800 max-w-2xl mx-auto">
              Explore our portfolio of award-winning architectural designs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-cordovan-100"
              >
                <div className="relative h-64 bg-gradient-to-br from-cordovan-200 to-burgundy-200 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-cordovan-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-xl font-bold text-cordovan-600 mb-2">
                    {project.title}
                  </h3>
                  <p className="font-body text-burgundy-700 mb-4">
                    {project.description}
                  </p>
                  <div className="flex gap-2">
                    <span className="px-3 py-1 bg-cordovan-100 text-cordovan-700 rounded-full text-sm font-body">
                      {project.category}
                    </span>
                    <span className="px-3 py-1 bg-burgundy-100 text-burgundy-700 rounded-full text-sm font-body">
                      {project.year}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-center mt-12"
          >
            <Button asChild size="lg">
              <Link href="/portfolio">
                View All Projects
                <ArrowRight className="ml-2" size={20} />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-burgundy-900 via-cordovan-800 to-wine-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent_50%)]" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="font-body text-xl mb-8 text-burgundy-100">
              Let's collaborate to bring your architectural vision to life. Contact us today for a free consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" variant="secondary">
                <Link href="/contact">Schedule Consultation</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="bg-white/10 backdrop-blur-sm border-white text-white hover:bg-white hover:text-cordovan-600">
                <Link href="tel:+911191708154">Call Now</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
