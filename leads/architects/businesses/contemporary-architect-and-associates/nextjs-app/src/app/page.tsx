"use client";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Vortex } from "@/components/ui/vortex";
import { ArrowRight, CheckCircle, Award, Users, Building2 } from "lucide-react";

export default function Home() {
  const projects = [
    {
      id: 1,
      title: "Commercial Excellence",
      description: "Modern commercial space with sustainable design principles",
      image: "/images/project-1.png",
      category: "Commercial",
      year: "2024",
    },
    {
      id: 2,
      title: "Residential Harmony",
      description: "Luxurious family home blending comfort with elegance",
      image: "/images/project-2.png",
      category: "Residential",
      year: "2024",
    },
    {
      id: 3,
      title: "Urban Innovation",
      description: "Contemporary urban development with smart integration",
      image: "/images/project-3.png",
      category: "Mixed Use",
      year: "2023",
    },
  ];

  const services = [
    {
      icon: <Building2 size={32} />,
      title: "Residential Design",
      description: "Creating dream homes that reflect your lifestyle and aspirations",
    },
    {
      icon: <Award size={32} />,
      title: "Commercial Projects",
      description: "Innovative commercial spaces that drive business success",
    },
    {
      icon: <CheckCircle size={32} />,
      title: "Sustainable Architecture",
      description: "Eco-friendly designs that minimize environmental impact",
    },
    {
      icon: <Users size={32} />,
      title: "Consultation Services",
      description: "Expert guidance throughout your architectural journey",
    },
  ];

  return (
    <div>
      {/* Hero Section with Vortex */}
      <section className="relative h-screen w-full overflow-hidden">
        <Vortex
          backgroundColor="#000000"
          rangeY={800}
          particleCount={500}
          baseHue={200}
          className="flex items-center flex-col justify-center px-4 md:px-10 py-4 w-full h-full"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-5xl mx-auto text-center"
          >
            <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6">
              Contemporary Architect & Associates
            </h1>
            <p className="font-body text-xl md:text-2xl text-silver-200 mb-10 max-w-3xl mx-auto">
              Transforming Spaces with Sustainable Green Architecture Design
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/portfolio"
                className="inline-flex items-center px-8 py-4 bg-white text-black font-body font-semibold rounded-sm hover:bg-silver-100 transition-all duration-200 hover:scale-105"
              >
                View Our Work
                <ArrowRight className="ml-2" size={20} />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center px-8 py-4 bg-transparent border-2 border-white text-white font-body font-semibold rounded-sm hover:bg-white hover:text-black transition-all duration-200"
              >
                Get in Touch
              </Link>
            </div>
          </motion.div>
        </Vortex>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-black mb-4">
              Our Services
            </h2>
            <p className="font-body text-lg text-pewter-600 max-w-2xl mx-auto">
              Comprehensive architectural solutions tailored to your vision
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-silver-50 p-8 rounded-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-pewter-200"
              >
                <div className="text-black mb-4">{service.icon}</div>
                <h3 className="font-heading text-xl font-bold text-black mb-3">
                  {service.title}
                </h3>
                <p className="font-body text-pewter-600">{service.description}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center px-8 py-3 bg-black text-white font-body font-semibold rounded-sm hover:bg-pewter-800 transition-colors"
            >
              View All Services
              <ArrowRight className="ml-2" size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="py-24 bg-silver-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-black mb-4">
              Featured Projects
            </h2>
            <p className="font-body text-lg text-pewter-600 max-w-2xl mx-auto">
              Explore our portfolio of award-winning architectural designs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-sm overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-xl font-bold text-black mb-2">
                    {project.title}
                  </h3>
                  <p className="font-body text-pewter-600 mb-4">{project.description}</p>
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 bg-silver-100 text-pewter-700 text-sm font-body rounded-sm">
                      {project.category}
                    </span>
                    <span className="px-3 py-1 bg-black text-white text-sm font-body rounded-sm">
                      {project.year}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/portfolio"
              className="inline-flex items-center px-8 py-3 bg-black text-white font-body font-semibold rounded-sm hover:bg-pewter-800 transition-colors"
            >
              View All Projects
              <ArrowRight className="ml-2" size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "150+", label: "Projects Completed" },
              { value: "25+", label: "Years Experience" },
              { value: "40+", label: "Awards Won" },
              { value: "95%", label: "Client Satisfaction" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="font-heading text-5xl md:text-6xl font-bold mb-2">
                  {stat.value}
                </div>
                <div className="font-body text-silver-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-pewter-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-black mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="font-body text-lg text-pewter-600 mb-10 max-w-2xl mx-auto">
              Let's collaborate to bring your architectural vision to life. Contact us today for a free consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center px-8 py-4 bg-black text-white font-body font-semibold rounded-sm hover:bg-pewter-800 transition-colors"
              >
                Schedule Consultation
                <ArrowRight className="ml-2" size={20} />
              </Link>
              <a
                href="tel:+15551234567"
                className="inline-flex items-center px-8 py-4 bg-white border-2 border-black text-black font-body font-semibold rounded-sm hover:bg-black hover:text-white transition-all duration-200"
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
