"use client";

import { BackgroundPaths } from "@/components/ui/background-paths";
import { Vortex } from "@/components/ui/vortex";
import { motion } from "framer-motion";
import { Building2, Users, Award, TrendingUp, ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  const services = [
    {
      icon: Building2,
      title: "Heritage Conservation",
      description: "Expert heritage conservation solutions preserving architectural legacy with modern techniques.",
    },
    {
      icon: Building2,
      title: "Residential Design",
      description: "Custom residential designs that blend functionality with timeless aesthetic appeal.",
    },
    {
      icon: Building2,
      title: "Commercial Spaces",
      description: "Innovative commercial architecture that drives business success and brand identity.",
    },
  ];

  const stats = [
    { number: "29+", label: "Projects Completed" },
    { number: "24", label: "Years Experience" },
    { number: "5", label: "Team Members" },
    { number: "95%", label: "Client Satisfaction" },
  ];

  const projects = [
    {
      title: "Commercial Excellence",
      category: "Commercial",
      image: "/assets/images/project-1.png",
      year: "2024",
    },
    {
      title: "Residential Harmony",
      category: "Residential",
      image: "/assets/images/project-2.png",
      year: "2024",
    },
    {
      title: "Urban Innovation",
      category: "Mixed Use",
      image: "/assets/images/project-3.png",
      year: "2023",
    },
  ];

  return (
    <>
      {/* Hero Section with Background Paths */}
      <BackgroundPaths
        title="Sanjay Verma Architectural Services"
        subtitle="Transforming Spaces with Traditional and Modern Elements Design"
        buttonText="View Our Portfolio"
        buttonHref="/portfolio"
      />

      {/* About Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-neuton font-bold text-payne-dark mb-6">
                Creating Spaces That Inspire
              </h2>
              <p className="text-lg text-payne-700 mb-6 font-chivo">
                Based in Mayur Vihar, Delhi NCR, we have spent 24 years transforming visions into
                reality through thoughtful design and meticulous execution. Our approach combines
                traditional craftsmanship with modern innovation.
              </p>
              <p className="text-lg text-payne-700 mb-8 font-chivo">
                Creating spaces that blend functionality with aesthetic appeal, we specialize in
                heritage conservation, residential design, and commercial architecture.
              </p>
              <div className="flex flex-wrap gap-4 mb-8">
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="text-payne-primary" size={24} />
                  <span className="font-chivo text-payne-700">29+ Completed Projects</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="text-payne-primary" size={24} />
                  <span className="font-chivo text-payne-700">Award-Winning Designs</span>
                </div>
              </div>
              <Link
                href="/about"
                className="inline-flex items-center bg-payne-primary text-white px-8 py-3 rounded-lg hover:bg-payne-dark transition-colors font-chivo font-semibold shadow-md hover:shadow-lg group"
              >
                Learn More About Us
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl"
            >
              <Image
                src="/assets/images/about-hero.png"
                alt="Sanjay Verma Architectural Services"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-payne-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-neuton font-bold text-payne-dark mb-4">
              Our Services
            </h2>
            <p className="text-xl text-payne-700 max-w-2xl mx-auto font-chivo">
              Comprehensive architectural solutions tailored to your vision
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-payne-200"
              >
                <div className="w-16 h-16 bg-payne-primary/10 rounded-full flex items-center justify-center mb-6">
                  <service.icon className="text-payne-primary" size={32} />
                </div>
                <h3 className="text-2xl font-neuton font-bold text-payne-dark mb-4">
                  {service.title}
                </h3>
                <p className="text-payne-700 font-chivo">{service.description}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center bg-payne-primary text-white px-8 py-3 rounded-lg hover:bg-payne-dark transition-colors font-chivo font-semibold shadow-md hover:shadow-lg group"
            >
              View All Services
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section with Vortex */}
      <section className="relative h-[500px]">
        <Vortex
          backgroundColor="#536878"
          rangeY={800}
          particleCount={500}
          baseHue={200}
          className="flex items-center flex-col justify-center px-4 py-4 w-full h-full"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-neuton font-bold text-white mb-4">
              Excellence in Numbers
            </h2>
            <p className="text-xl text-payne-100 font-chivo">
              A legacy of architectural innovation
            </p>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 w-full max-w-5xl">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-5xl font-neuton font-bold text-white mb-2">{stat.number}</div>
                <div className="text-payne-100 font-chivo">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </Vortex>
      </section>

      {/* Portfolio Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-neuton font-bold text-payne-dark mb-4">
              Featured Projects
            </h2>
            <p className="text-xl text-payne-700 max-w-2xl mx-auto font-chivo">
              Explore our portfolio of award-winning architectural designs
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="relative h-80">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-payne-dark/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-6 group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-2xl font-neuton font-bold mb-2">{project.title}</h3>
                  <div className="flex items-center space-x-4">
                    <span className="px-3 py-1 bg-payne-light/20 rounded-full text-sm font-chivo">
                      {project.category}
                    </span>
                    <span className="text-sm font-chivo">{project.year}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/portfolio"
              className="inline-flex items-center bg-payne-primary text-white px-8 py-3 rounded-lg hover:bg-payne-dark transition-colors font-chivo font-semibold shadow-md hover:shadow-lg group"
            >
              View All Projects
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-payne-dark text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-neuton font-bold mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-payne-200 mb-10 max-w-2xl mx-auto font-chivo">
              Let's collaborate to bring your architectural vision to life. Contact us today for a
              free consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center bg-payne-light text-payne-dark px-8 py-4 rounded-lg hover:bg-white transition-colors font-chivo font-semibold shadow-lg hover:shadow-xl group"
              >
                Schedule Consultation
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </Link>
              <a
                href="tel:+911123761837"
                className="inline-flex items-center justify-center border-2 border-payne-light text-white px-8 py-4 rounded-lg hover:bg-payne-light hover:text-payne-dark transition-colors font-chivo font-semibold"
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
