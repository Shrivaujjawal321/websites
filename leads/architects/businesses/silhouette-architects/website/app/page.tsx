"use client";

import { BackgroundPaths } from "@/components/ui/background-paths";
import { motion } from "framer-motion";
import { Building2, Users, Award, Lightbulb, ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const services = [
  {
    title: "Commercial Spaces",
    description: "Create dynamic commercial environments that inspire productivity and reflect corporate values.",
    icon: Building2,
  },
  {
    title: "Interior Architecture",
    description: "Professional interior architecture services delivered with expertise and attention to detail.",
    icon: Lightbulb,
  },
];

const stats = [
  { label: "Years Experience", value: "22+" },
  { label: "Projects Completed", value: "41+" },
  { label: "Team Members", value: "4" },
  { label: "Licensed Architects", value: "3" },
];

const features = [
  {
    icon: Award,
    title: "Award-Winning Design",
    description: "Committed to design excellence that exceeds industry standards.",
  },
  {
    icon: Users,
    title: "Expert Team",
    description: "4 dedicated professionals including 3 licensed architects working on your project.",
  },
  {
    icon: CheckCircle2,
    title: "Client-Centric Approach",
    description: "Innovative solutions for modern living challenges.",
  },
];

export default function Home() {
  return (
    <div className="pt-20">
      {/* Hero Section with Background Paths */}
      <BackgroundPaths
        title="Silhouette Architects"
        subtitle="Architecture With Purpose"
        buttonText="Start Your Project"
        buttonHref="/contact"
      />

      {/* Introduction Section */}
      <section className="py-24 bg-gradient-to-b from-white to-primary/5">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary mb-6">
                Transforming Visions Into Iconic Structures
              </h2>
              <p className="font-body text-lg text-primary/80 leading-relaxed mb-8">
                With 22 years of architectural excellence in Nehru Place, Silhouette Architects
                specializes in Commercial Spaces and Interior Architecture. We create spaces that
                inspire, function flawlessly, and stand the test of time.
              </p>
              <div className="flex flex-wrap justify-center gap-6">
                <Link
                  href="/portfolio"
                  className="px-8 py-3 bg-primary text-white rounded-lg font-body font-medium hover:bg-primary/90 transition-colors inline-flex items-center gap-2"
                >
                  View Portfolio
                  <ArrowRight size={18} />
                </Link>
                <Link
                  href="/about"
                  className="px-8 py-3 border-2 border-primary text-primary rounded-lg font-body font-medium hover:bg-primary/5 transition-colors"
                >
                  Learn More
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="font-heading text-5xl md:text-6xl font-bold mb-2">
                  {stat.value}
                </div>
                <div className="font-body text-sm md:text-base text-white/80">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary mb-4">
              What We Do
            </h2>
            <p className="font-body text-lg text-primary/70 max-w-2xl mx-auto">
              Comprehensive architectural services tailored to your needs
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-12">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="group p-8 bg-gradient-to-br from-primary/5 to-primary/10 rounded-2xl hover:shadow-xl transition-all duration-300"
              >
                <div className="w-14 h-14 bg-primary rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <service.icon className="text-white" size={28} />
                </div>
                <h3 className="font-heading text-2xl font-bold text-primary mb-4">
                  {service.title}
                </h3>
                <p className="font-body text-primary/70 leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center"
          >
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-primary font-body font-semibold hover:gap-4 transition-all"
            >
              Explore All Services
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-gradient-to-b from-primary/5 to-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary mb-4">
              Why Silhouette Architects?
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="text-center p-6"
              >
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                  <feature.icon className="text-white" size={32} />
                </div>
                <h3 className="font-heading text-xl font-bold text-primary mb-3">
                  {feature.title}
                </h3>
                <p className="font-body text-primary/70 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-24 bg-primary text-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <div className="text-6xl mb-6">"</div>
            <blockquote className="font-heading text-2xl md:text-3xl font-medium leading-relaxed mb-8">
              Working with Silhouette Architects was an exceptional experience. Their attention
              to detail and understanding of our vision resulted in a space that exceeded our expectations.
            </blockquote>
            <div className="font-body">
              <div className="font-semibold text-lg">Satisfied Client</div>
              <div className="text-white/70">Residential Project, Nehru Place</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-primary-dark to-primary text-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="font-body text-xl text-white/90 mb-10">
              Let's discuss your vision and bring it to life with exceptional architecture.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary rounded-lg font-body text-lg font-semibold hover:bg-white/90 transition-colors"
            >
              Schedule a Consultation
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
