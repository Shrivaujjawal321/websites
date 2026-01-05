"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Boxes } from "@/components/ui/background-boxes";
import { ArrowRight, Award, Users, Building2, Leaf } from "lucide-react";

export default function Home() {
  const services = [
    {
      title: "Educational Spaces",
      description: "Expert educational spaces solutions for your project",
      icon: Building2,
    },
    {
      title: "Healthcare Architecture",
      description: "Expert healthcare architecture solutions for your project",
      icon: Users,
    },
    {
      title: "Hospitality Design",
      description: "Expert hospitality design solutions for your project",
      icon: Award,
    },
    {
      title: "Sustainable Green Design",
      description: "Eco-friendly and sustainable architecture solutions",
      icon: Leaf,
    },
  ];

  const projects = [
    {
      title: "Commercial Excellence",
      description: "Modern commercial space with sustainable design principles",
      category: "Commercial",
      year: "2024",
      image: "/images/project-1.png",
    },
    {
      title: "Residential Harmony",
      description: "Luxurious family home blending comfort with elegance",
      category: "Residential",
      year: "2024",
      image: "/images/project-2.png",
    },
    {
      title: "Urban Innovation",
      description: "Contemporary urban development with smart integration",
      category: "Mixed Use",
      year: "2023",
      image: "/images/project-3.png",
    },
  ];

  const stats = [
    { value: "150+", label: "Projects Completed" },
    { value: "25+", label: "Years Experience" },
    { value: "40+", label: "Awards Won" },
    { value: "95%", label: "Client Satisfaction" },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] overflow-hidden bg-gradient-to-br from-terracotta-50 to-clay-100">
        <Boxes />
        <div className="relative z-10 container mx-auto px-4 h-full flex items-center min-h-[90vh]">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl md:text-7xl font-bold mb-6 text-terracotta-900">
                Connaught Place Architect & Associates
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-clay-800">
                Transforming Spaces with Sustainable Green Architecture Design
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" asChild>
                  <Link href="/portfolio">
                    View Projects
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/contact">Contact Us</Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-terracotta-900">
              Our Services
            </h2>
            <p className="text-lg text-clay-700 max-w-2xl mx-auto">
              Comprehensive architectural solutions tailored to your vision
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="group p-6 bg-gradient-to-br from-terracotta-50 to-clay-50 rounded-xl hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-terracotta-200"
                >
                  <div className="w-16 h-16 rounded-full bg-terracotta-600 text-white flex items-center justify-center mb-4 group-hover:bg-terracotta-700 transition-colors">
                    <Icon size={32} />
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-terracotta-900">
                    {service.title}
                  </h3>
                  <p className="text-clay-700">{service.description}</p>
                </motion.div>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <Button size="lg" variant="outline" asChild>
              <Link href="/services">All Services</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="py-20 bg-gradient-to-br from-clay-50 to-terracotta-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-terracotta-900">
              Featured Projects
            </h2>
            <p className="text-lg text-clay-700 max-w-2xl mx-auto">
              Explore our portfolio of award-winning architectural designs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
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
                  <h3 className="text-2xl font-semibold mb-2 text-terracotta-900">
                    {project.title}
                  </h3>
                  <p className="text-clay-700 mb-4">{project.description}</p>
                  <div className="flex gap-2">
                    <span className="px-3 py-1 bg-terracotta-100 text-terracotta-800 rounded-full text-sm">
                      {project.category}
                    </span>
                    <span className="px-3 py-1 bg-clay-100 text-clay-800 rounded-full text-sm">
                      {project.year}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button size="lg" asChild>
              <Link href="/portfolio">View All Projects</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-terracotta-700 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold mb-2">
                  {stat.value}
                </div>
                <div className="text-terracotta-100">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-clay-100 to-terracotta-100">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-terracotta-900">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto text-clay-800">
              Let's collaborate to bring your architectural vision to life. Contact us today for a free consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="/contact">Schedule Consultation</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="tel:+919999999999">Call Now</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
