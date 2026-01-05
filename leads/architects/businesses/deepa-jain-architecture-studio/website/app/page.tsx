"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Award, Users, Building2, CheckCircle2 } from "lucide-react";
import { Vortex } from "@/components/ui/vortex";
import ProjectCard from "@/components/ui/project-card";
import ServiceCard from "@/components/ui/service-card";

export default function Home() {
  const projects = [
    {
      title: "Heritage Conservation Project",
      category: "Heritage Conservation",
      location: "Delhi NCR",
      image: "/images/project-1.jpg",
    },
    {
      title: "Luxury Hotel Design",
      category: "Hospitality Design",
      location: "Punjabi Bagh",
      image: "/images/project-2.jpg",
    },
    {
      title: "Modern Healthcare Facility",
      category: "Healthcare Architecture",
      location: "Delhi",
      image: "/images/project-3.jpg",
    },
    {
      title: "Contemporary Office Space",
      category: "Commercial",
      location: "NCR",
      image: "/images/project-4.jpg",
    },
  ];

  const services = [
    {
      icon: Building2,
      title: "Heritage Conservation",
      description: "Preserve architectural heritage while adapting historic structures for contemporary use and relevance.",
    },
    {
      icon: Building2,
      title: "Hospitality Design",
      description: "Create memorable hospitality experiences through architecture that delights guests and drives business.",
    },
    {
      icon: Building2,
      title: "Healthcare Architecture",
      description: "Professional healthcare architecture services delivered with expertise and attention to detail.",
    },
  ];

  const stats = [
    { label: "Years Experience", value: "10+" },
    { label: "Projects Completed", value: "132+" },
    { label: "Industry Awards", value: "3" },
    { label: "Team Members", value: "11" },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <Vortex
          backgroundColor="#1a0d08"
          rangeY={800}
          particleCount={500}
          baseHue={10}
          baseSpeed={0.1}
          rangeSpeed={1.5}
          className="flex items-center flex-col justify-center px-4 md:px-10 py-4 w-full h-full"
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
              className="font-heading text-5xl md:text-7xl lg:text-8xl text-white mb-6"
            >
              Deepa Jain Architecture Studio
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl md:text-2xl text-earth-200 mb-8 max-w-3xl mx-auto"
            >
              Designing Your Dreams
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-lg text-earth-300 mb-12 max-w-3xl mx-auto leading-relaxed"
            >
              With 10 years of architectural excellence in Punjabi Bagh, we transform visions into iconic structures.
              Specializing in Heritage Conservation, Hospitality Design, and Healthcare Architecture.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Link
                href="/contact/"
                className="bg-rust-600 hover:bg-rust-700 text-white px-8 py-4 rounded-full font-medium text-lg transition-all duration-300 flex items-center space-x-2 shadow-xl hover:shadow-2xl hover:scale-105"
              >
                <span>Start Your Project</span>
                <ArrowRight size={20} />
              </Link>
              <Link
                href="/portfolio/"
                className="bg-white/10 backdrop-blur-md hover:bg-white/20 text-white px-8 py-4 rounded-full font-medium text-lg transition-all duration-300 border border-white/30"
              >
                View Portfolio
              </Link>
            </motion.div>
          </motion.div>
        </Vortex>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-rust-600 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="font-heading text-5xl md:text-6xl mb-2">{stat.value}</div>
                <div className="text-rust-100 text-sm md:text-base">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="py-24 bg-earth-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl text-earth-900 mb-4">
              Our Latest Work
            </h2>
            <p className="text-xl text-earth-700 max-w-2xl mx-auto">
              Explore our recent projects showcasing innovation and excellence
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <ProjectCard {...project} />
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/portfolio/"
              className="inline-flex items-center space-x-2 bg-rust-600 hover:bg-rust-700 text-white px-8 py-4 rounded-full font-medium text-lg transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              <span>View All Projects</span>
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl text-earth-900 mb-4">
              What We Do
            </h2>
            <p className="text-xl text-earth-700 max-w-2xl mx-auto">
              Comprehensive architectural services tailored to your needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {services.map((service, index) => (
              <ServiceCard key={index} {...service} delay={index * 0.2} />
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/services/"
              className="inline-flex items-center space-x-2 bg-rust-600 hover:bg-rust-700 text-white px-8 py-4 rounded-full font-medium text-lg transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              <span>Explore All Services</span>
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-24 bg-earth-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl text-earth-900 mb-4">
              Why Deepa Jain Architecture Studio?
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {[
              {
                icon: Award,
                title: "10+ Years Experience",
                description: "Proven track record with 132+ successful projects across Punjabi Bagh and beyond.",
              },
              {
                icon: Award,
                title: "Award-Winning Design",
                description: "Recognized with 3 industry awards for design excellence and innovation.",
              },
              {
                icon: Users,
                title: "Expert Team",
                description: "11 dedicated professionals including 4 licensed architects working on your project.",
              },
              {
                icon: CheckCircle2,
                title: "Client-Centric Approach",
                description: "Timeless architecture rooted in contextual sensitivity.",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-start space-x-4 bg-white p-6 rounded-xl shadow-md"
              >
                <div className="bg-rust-100 p-3 rounded-full flex-shrink-0">
                  <item.icon className="w-6 h-6 text-rust-600" />
                </div>
                <div>
                  <h3 className="font-heading text-xl text-earth-900 mb-2">{item.title}</h3>
                  <p className="text-earth-700">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-24 bg-rust-600 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="font-heading text-3xl md:text-4xl mb-8">What Our Clients Say</h2>
            <blockquote className="text-xl md:text-2xl font-body italic mb-8 leading-relaxed">
              "Working with Deepa Jain Architecture Studio was an exceptional experience. Their attention to detail
              and understanding of our vision resulted in a space that exceeded our expectations."
            </blockquote>
            <div className="text-rust-200">
              <p className="font-medium">Satisfied Client</p>
              <p className="text-sm">Residential Project, Punjabi Bagh</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-earth-900 text-white relative overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-earth-200 mb-10">
              Let's discuss your vision and bring it to life with exceptional architecture.
            </p>
            <Link
              href="/contact/"
              className="inline-flex items-center space-x-2 bg-rust-600 hover:bg-rust-700 text-white px-10 py-5 rounded-full font-medium text-xl transition-all duration-300 shadow-2xl hover:shadow-3xl hover:scale-105"
            >
              <span>Schedule a Consultation</span>
              <ArrowRight size={24} />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
