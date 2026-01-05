"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { BackgroundPaths } from "@/components/ui/background-paths";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";
import {
  Building2,
  Home,
  Hotel,
  Award,
  Users,
  Briefcase,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const services = [
  {
    icon: Building2,
    title: "Healthcare Architecture",
    description:
      "Professional healthcare architecture services delivered with expertise and attention to detail.",
    href: "/services#healthcare",
  },
  {
    icon: Home,
    title: "Residential Design",
    description:
      "Transform your living spaces with thoughtful residential architecture that balances aesthetics and functionality.",
    href: "/services#residential",
  },
  {
    icon: Hotel,
    title: "Hospitality Design",
    description:
      "Create memorable hospitality experiences through architecture that delights guests and drives business.",
    href: "/services#hospitality",
  },
];

const stats = [
  { value: "20+", label: "Years Experience" },
  { value: "92+", label: "Projects Completed" },
  { value: "355K+", label: "Sq.Ft Designed" },
  { value: "5", label: "Expert Team" },
];

const differentiators = [
  {
    icon: Award,
    title: "Award-Winning Design",
    description: "Recognized with 2 industry awards for design excellence and innovation.",
  },
  {
    icon: Users,
    title: "Expert Team",
    description: "5 dedicated professionals including 3 licensed architects working on your project.",
  },
  {
    icon: Briefcase,
    title: "Proven Track Record",
    description: "92+ successful projects across Gurugram DLF Phase 1 and beyond.",
  },
  {
    icon: CheckCircle2,
    title: "Client-Centric Approach",
    description: "Creating spaces that blend functionality with aesthetic appeal.",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero Section with Background Paths */}
      <section className="relative min-h-screen">
        <BackgroundPaths
          title="Sanjay Chopra Planning Studio"
          subtitle="Creating Timeless Spaces"
        />
      </section>

      {/* Introduction Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center space-y-6"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              Transforming Visions into{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-caribbean-primary to-caribbean-dark">
                Iconic Structures
              </span>
            </h2>
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
              With 20 years of architectural excellence in Gurugram DLF Phase 1, Sanjay Chopra
              Planning Studio transforms visions into iconic structures. Specializing in Healthcare
              Architecture, Residential Design, and Hospitality Design, we create spaces that
              inspire, function flawlessly, and stand the test of time.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
              <Link href="/contact">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-3 bg-gradient-to-r from-caribbean-primary to-caribbean-dark text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-shadow duration-300"
                >
                  Start Your Project
                </motion.button>
              </Link>
              <Link href="/portfolio">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-3 border-2 border-caribbean-primary text-caribbean-primary rounded-full font-semibold hover:bg-caribbean-primary hover:text-white transition-all duration-300"
                >
                  View Portfolio
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-br from-caribbean-primary to-caribbean-dark">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center text-white"
              >
                <div className="text-4xl md:text-5xl font-bold mb-2">{stat.value}</div>
                <div className="text-sm md:text-base text-caribbean-light">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gray-50 relative overflow-hidden">
        <AnimatedGridPattern
          numSquares={30}
          maxOpacity={0.1}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(500px_circle_at_center,white,transparent)]",
            "inset-x-0 inset-y-[-30%] h-[200%] skew-y-12"
          )}
        />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">What We Do</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive architectural services tailored to your needs
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -8 }}
                  className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <div className="w-14 h-14 bg-gradient-to-br from-caribbean-primary to-caribbean-dark rounded-xl flex items-center justify-center mb-6">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                  <Link
                    href={service.href}
                    className="inline-flex items-center text-caribbean-primary font-semibold hover:text-caribbean-dark transition-colors"
                  >
                    Learn More
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </motion.div>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link href="/services">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-gradient-to-r from-caribbean-primary to-caribbean-dark text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                Explore All Services
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Why Sanjay Chopra Planning Studio?
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {differentiators.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center space-y-4"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-caribbean-light to-caribbean-primary rounded-full flex items-center justify-center mx-auto">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-20 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center space-y-8"
          >
            <h2 className="text-3xl md:text-4xl font-bold">What Our Clients Say</h2>
            <blockquote className="text-xl md:text-2xl italic leading-relaxed">
              "Working with Sanjay Chopra Planning Studio was an exceptional experience. Their
              attention to detail and understanding of our vision resulted in a space that exceeded
              our expectations."
            </blockquote>
            <div className="pt-4">
              <p className="font-semibold text-lg">Satisfied Client</p>
              <p className="text-caribbean-light">Residential Project, Gurugram DLF Phase 1</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-caribbean-primary">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center space-y-6"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              Let's discuss your vision and bring it to life with exceptional architecture.
            </p>
            <Link href="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-white text-caribbean-primary rounded-full font-semibold shadow-lg hover:shadow-xl transition-shadow duration-300 text-lg"
              >
                Schedule a Consultation
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
