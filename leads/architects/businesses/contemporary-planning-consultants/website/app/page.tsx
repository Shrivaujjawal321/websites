"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Vortex } from "@/components/ui/vortex";
import { Button } from "@/components/ui/button";
import { Award, Users, Target, Lightbulb } from "lucide-react";

export default function Home() {
  const projects = [
    {
      name: "Residential Villa",
      category: "Residential",
      location: "Mayur Vihar",
      image: "/images/project-1.jpg",
    },
    {
      name: "Commercial Complex",
      category: "Commercial",
      location: "Delhi NCR",
      image: "/images/project-2.jpg",
    },
    {
      name: "Educational Institution",
      category: "Institutional",
      location: "Delhi",
      image: "/images/project-3.jpg",
    },
    {
      name: "Boutique Hotel",
      category: "Hospitality",
      location: "Mayur Vihar",
      image: "/images/project-4.jpg",
    },
  ];

  const services = [
    {
      title: "Sustainable Architecture",
      description: "Build responsibly with green design principles that reduce environmental impact while maximizing efficiency.",
      icon: Target,
    },
    {
      title: "Hospitality Design",
      description: "Create memorable hospitality experiences through architecture that delights guests and drives business.",
      icon: Lightbulb,
    },
  ];

  const stats = [
    { label: "Years Experience", value: "24+" },
    { label: "Completed Projects", value: "47+" },
    { label: "Expert Team", value: "5" },
    { label: "Industry Awards", value: "4" },
  ];

  return (
    <main className="min-h-screen">
      {/* Hero Section with Vortex */}
      <section className="relative h-screen">
        <Vortex
          backgroundColor="#faf8fb"
          rangeY={800}
          particleCount={500}
          baseHue={280}
          className="flex items-center justify-center px-4 md:px-10 py-4 w-full h-full"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold text-mauve-900 mb-6">
              Contemporary Planning Consultants
            </h1>
            <p className="text-xl md:text-2xl text-mauve-700 mb-8 max-w-2xl mx-auto">
              Transforming Ideas Into Reality
            </p>
            <p className="text-lg text-mauve-600 mb-10 max-w-3xl mx-auto">
              With 24 years of architectural excellence in Mayur Vihar, we create spaces that inspire, function flawlessly, and stand the test of time.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact/">
                <Button size="lg" className="text-base px-8 py-6 bg-mauve-800 hover:bg-mauve-900">
                  Start Your Project
                </Button>
              </Link>
              <Link href="/portfolio/">
                <Button size="lg" variant="outline" className="text-base px-8 py-6 border-mauve-600 text-mauve-800 hover:bg-mauve-100">
                  View Portfolio
                </Button>
              </Link>
            </div>
          </motion.div>
        </Vortex>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-mauve-900 text-white">
        <div className="container mx-auto px-4 md:px-6">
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
                <div className="text-4xl md:text-5xl font-heading font-bold text-mauve-300 mb-2">
                  {stat.value}
                </div>
                <div className="text-mauve-200 font-body">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 bg-mauve-50">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-mauve-900 mb-4">
              Our Latest Work
            </h2>
            <p className="text-xl text-mauve-600 max-w-2xl mx-auto">
              Explore our recent projects showcasing innovation and excellence
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group cursor-pointer"
              >
                <div className="relative h-80 rounded-lg overflow-hidden mb-4 bg-mauve-200">
                  <Image
                    src={project.image}
                    alt={project.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-mauve-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <h3 className="text-xl font-heading font-semibold text-mauve-900 mb-2">
                  {project.name}
                </h3>
                <p className="text-mauve-600 mb-1">{project.category}</p>
                <p className="text-mauve-500 text-sm">{project.location}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/portfolio/">
              <Button size="lg" variant="outline" className="border-mauve-600 text-mauve-800 hover:bg-mauve-100">
                View All Projects
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-mauve-900 mb-4">
              What We Do
            </h2>
            <p className="text-xl text-mauve-600 max-w-2xl mx-auto">
              Comprehensive architectural services tailored to your needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-mauve-50 rounded-lg p-8 hover:shadow-xl transition-shadow duration-300"
              >
                <service.icon className="w-12 h-12 text-mauve-700 mb-4" />
                <h3 className="text-2xl font-heading font-semibold text-mauve-900 mb-4">
                  {service.title}
                </h3>
                <p className="text-mauve-600 leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/services/">
              <Button size="lg" className="bg-mauve-800 hover:bg-mauve-900">
                Explore All Services
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-mauve-900 text-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-mauve-50 mb-4">
              Why Contemporary Planning Consultants?
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Award,
                title: "Award-Winning Design",
                description: "Recognized with 4 industry awards for design excellence and innovation.",
              },
              {
                icon: Users,
                title: "Expert Team",
                description: "5 dedicated professionals including 2 licensed architects working on your project.",
              },
              {
                icon: Target,
                title: "24+ Years Experience",
                description: "Proven track record with 47+ successful projects across Mayur Vihar and beyond.",
              },
              {
                icon: Lightbulb,
                title: "Client-Centric Approach",
                description: "Creating spaces that blend functionality with aesthetic appeal.",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <item.icon className="w-12 h-12 text-mauve-400 mx-auto mb-4" />
                <h3 className="text-xl font-heading font-semibold text-mauve-50 mb-3">
                  {item.title}
                </h3>
                <p className="text-mauve-300">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-mauve-100">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-mauve-900 mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-mauve-700 mb-10 max-w-2xl mx-auto">
              Let's discuss your vision and bring it to life with exceptional architecture.
            </p>
            <Link href="/contact/">
              <Button size="lg" className="text-lg px-10 py-6 bg-mauve-800 hover:bg-mauve-900">
                Schedule a Consultation
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
