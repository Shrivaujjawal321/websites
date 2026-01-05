"use client";

import { Boxes } from "@/components/ui/background-boxes";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Award, Users, Building2, CheckCircle2 } from "lucide-react";

export default function Home() {
  const services = [
    {
      title: "Residential Design",
      description: "Expert residential design solutions for your project",
      icon: Building2,
    },
    {
      title: "Urban Planning",
      description: "Expert urban planning solutions for your project",
      icon: Users,
    },
    {
      title: "Commercial Spaces",
      description: "Expert commercial spaces solutions for your project",
      icon: Building2,
    },
  ];

  const stats = [
    { value: "97+", label: "Projects Completed" },
    { value: "23", label: "Years Experience" },
    { value: "11", label: "Team Members" },
    { value: "95%", label: "Client Satisfaction" },
  ];

  const testimonials = [
    {
      text: "Exceptional attention to detail and innovative design solutions. They transformed our vision into reality beyond our expectations.",
      author: "Satisfied Client",
    },
    {
      text: "Professional team that delivered on time and within budget. The final result exceeded all our expectations.",
      author: "Happy Homeowner",
    },
  ];

  return (
    <div className="page-transition">
      {/* Hero Section with Background Boxes */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-gamboge-50 to-white pt-20">
        <div className="absolute inset-0 w-full h-full bg-gamboge-50 z-20 [mask-image:radial-gradient(transparent,white)] pointer-events-none" />
        <Boxes />

        <div className="container mx-auto px-4 md:px-6 relative z-30">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-5xl mx-auto"
          >
            <motion.h1
              className={cn(
                "text-5xl md:text-7xl lg:text-8xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-gamboge-800 via-gamboge-600 to-gamboge-800"
              )}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Saket Design Associates
            </motion.h1>

            <motion.p
              className="text-xl md:text-2xl text-gamboge-700 mb-8 font-medium"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Transforming Spaces with Modern Contemporary Design
            </motion.p>

            <motion.p
              className="text-lg text-gamboge-600 mb-10 max-w-2xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              Innovative solutions for modern living challenges
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <Link
                href="/portfolio"
                className="group bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 hover:shadow-xl hover:shadow-primary/50 hover:-translate-y-1 inline-flex items-center justify-center"
              >
                View Our Work
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </Link>
              <Link
                href="/contact"
                className="bg-white hover:bg-gamboge-50 text-gamboge-800 border-2 border-primary px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 hover:shadow-lg inline-flex items-center justify-center"
              >
                Get in Touch
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-primary-dark text-white">
        <div className="container mx-auto px-4 md:px-6">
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
                <div className="text-4xl md:text-5xl font-bold mb-2">{stat.value}</div>
                <div className="text-gamboge-100 font-medium">{stat.label}</div>
              </motion.div>
            ))}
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
            <h2 className="text-4xl md:text-5xl font-bold text-gamboge-800 mb-4">
              Our Services
            </h2>
            <p className="text-lg text-gamboge-600 max-w-2xl mx-auto">
              Comprehensive architectural solutions tailored to your vision
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group bg-gradient-to-br from-gamboge-50 to-white p-8 rounded-2xl border-2 border-gamboge-200 hover:border-primary hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="w-16 h-16 bg-primary text-white rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <service.icon size={32} />
                </div>
                <h3 className="text-2xl font-bold text-gamboge-800 mb-3">
                  {service.title}
                </h3>
                <p className="text-gamboge-600">{service.description}</p>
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
              className="inline-flex items-center bg-primary hover:bg-primary-dark text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-primary/50"
            >
              View All Services
              <ArrowRight className="ml-2" size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gradient-to-br from-gamboge-50 to-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gamboge-800 mb-4">
              What Our Clients Say
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-lg border-2 border-gamboge-100 hover:border-primary transition-all duration-300"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Award key={i} className="text-primary fill-primary" size={20} />
                  ))}
                </div>
                <p className="text-gamboge-700 italic mb-4 text-lg">
                  "{testimonial.text}"
                </p>
                <p className="text-gamboge-900 font-semibold">- {testimonial.author}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-gamboge-800 to-gamboge-900 text-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-gamboge-100 mb-8">
              Let's collaborate to bring your architectural vision to life. Contact us today for a free consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="bg-white text-gamboge-800 hover:bg-gamboge-50 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 hover:shadow-xl inline-flex items-center justify-center"
              >
                Schedule Consultation
                <ArrowRight className="ml-2" size={20} />
              </Link>
              <a
                href="tel:+911171049614"
                className="bg-transparent border-2 border-white hover:bg-white hover:text-gamboge-800 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 inline-flex items-center justify-center"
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
