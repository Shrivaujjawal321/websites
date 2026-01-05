"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { AnimatedGridBackground } from "@/components/ui/animated-grid";
import { ArrowRight, Building2, Landmark, School, MapPin } from "lucide-react";

export default function HomePage() {
  const services = [
    {
      icon: Building2,
      title: "Commercial Spaces",
      description: "Expert commercial spaces solutions for your project",
    },
    {
      icon: Landmark,
      title: "Heritage Conservation",
      description: "Expert heritage conservation solutions for your project",
    },
    {
      icon: School,
      title: "Educational Spaces",
      description: "Expert educational spaces solutions for your project",
    },
    {
      icon: MapPin,
      title: "Urban Planning",
      description: "Expert urban planning solutions for your project",
    },
  ];

  const projects = [
    {
      image: "/images/project-1.png",
      title: "Commercial Excellence",
      description: "Modern commercial space with sustainable design principles",
      category: "Commercial",
      year: "2024",
    },
    {
      image: "/images/project-2.png",
      title: "Residential Harmony",
      description: "Luxurious family home blending comfort with elegance",
      category: "Residential",
      year: "2024",
    },
    {
      image: "/images/project-3.png",
      title: "Urban Innovation",
      description: "Contemporary urban development with smart integration",
      category: "Mixed Use",
      year: "2023",
    },
  ];

  const stats = [
    { value: "150+", label: "Projects Completed" },
    { value: "25", label: "Years Experience" },
    { value: "40+", label: "Awards Won" },
    { value: "95%", label: "Client Satisfaction" },
  ];

  return (
    <div className="page-transition">
      {/* Hero Section with Animated Grid */}
      <section className="relative min-h-[90vh] w-full flex items-center justify-center overflow-hidden bg-gradient-to-br from-burgundy-50 via-white to-wine-50">
        <div className="absolute inset-0 w-full h-full">
          <AnimatedGridBackground />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent pointer-events-none" />

        <div className="relative z-10 container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 text-burgundy-900 leading-tight">
              Connaught Place Interior Architects
            </h1>
            <p className="text-xl md:text-2xl text-burgundy-700 mb-8 max-w-2xl mx-auto">
              Transforming Spaces with Timeless Design Excellence
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="text-lg">
                <Link href="/portfolio">
                  View Projects <ArrowRight className="ml-2" size={20} />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="text-lg">
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-burgundy-700 rounded-full flex items-start justify-center p-2">
            <motion.div
              className="w-1.5 h-1.5 bg-burgundy-700 rounded-full"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>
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
            <h2 className="text-4xl md:text-5xl font-bold text-burgundy-900 mb-4">
              Our Services
            </h2>
            <p className="text-lg text-burgundy-700 max-w-2xl mx-auto">
              Comprehensive architectural solutions tailored to your vision
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group bg-burgundy-50 hover:bg-burgundy-700 rounded-lg p-6 transition-all duration-300 hover:shadow-xl"
              >
                <div className="w-14 h-14 rounded-full bg-burgundy-700 group-hover:bg-white text-white group-hover:text-burgundy-700 flex items-center justify-center mb-4 transition-colors">
                  <service.icon size={28} />
                </div>
                <h3 className="text-xl font-bold text-burgundy-900 group-hover:text-white mb-2 transition-colors">
                  {service.title}
                </h3>
                <p className="text-burgundy-700 group-hover:text-burgundy-100 transition-colors">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild variant="outline" size="lg">
              <Link href="/services">All Services</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="py-20 bg-gradient-to-br from-burgundy-50 to-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-burgundy-900 mb-4">
              Featured Projects
            </h2>
            <p className="text-lg text-burgundy-700 max-w-2xl mx-auto">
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
                className="group bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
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
                  <h3 className="text-2xl font-bold text-burgundy-900 mb-2">
                    {project.title}
                  </h3>
                  <p className="text-burgundy-700 mb-4">{project.description}</p>
                  <div className="flex gap-2">
                    <span className="px-3 py-1 bg-burgundy-100 text-burgundy-700 rounded-full text-sm">
                      {project.category}
                    </span>
                    <span className="px-3 py-1 bg-wine-700 text-white rounded-full text-sm">
                      {project.year}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg">
              <Link href="/portfolio">
                View All Projects <ArrowRight className="ml-2" size={20} />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-burgundy-900 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold mb-2 text-burgundy-100">
                  {stat.value}
                </div>
                <div className="text-burgundy-300">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-wine-50 to-burgundy-100">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-burgundy-900 mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-burgundy-700 mb-8">
              Let&apos;s collaborate to bring your architectural vision to life. Contact us today for a free consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg">
                <Link href="/contact">Schedule Consultation</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="tel:+911144926356">Call Now</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
