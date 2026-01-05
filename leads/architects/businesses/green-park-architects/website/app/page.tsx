"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { CanvasRevealEffect } from "@/components/ui/canvas-reveal-effect";
import { ArrowRight, Award, Users, Building2, CheckCircle } from "lucide-react";
import { useState } from "react";

export default function Home() {
  return (
    <>
      {/* Hero Section with Canvas Reveal */}
      <HeroSection />

      {/* Services Section */}
      <ServicesSection />

      {/* Stats Section */}
      <StatsSection />

      {/* Featured Projects */}
      <ProjectsSection />

      {/* Why Choose Us */}
      <WhyChooseSection />

      {/* CTA Section */}
      <CTASection />
    </>
  );
}

function HeroSection() {
  const [hovered, setHovered] = useState(false);

  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-dark-900"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Canvas Reveal Effect */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0"
          >
            <CanvasRevealEffect
              animationSpeed={3}
              containerClassName="bg-dark-900"
              colors={[
                [255, 127, 80], // coral
                [255, 203, 164], // peach
              ]}
              dotSize={2}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-900/50 via-transparent to-dark-900" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl mx-auto"
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight">
            Green Park <span className="text-coral">Architects</span>
          </h1>
          <p className="text-xl md:text-2xl text-peach-200 mb-8 max-w-3xl mx-auto">
            Transforming Spaces with Neo-Classical Design Excellence
          </p>
          <p className="text-lg text-white/70 mb-12 max-w-2xl mx-auto">
            25+ years of creating human-centric architectural masterpieces across healthcare, hospitality, urban planning, and residential design
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/portfolio"
              className="bg-coral text-white px-8 py-4 rounded-full font-semibold hover:bg-coral/90 transition-all hover:shadow-xl flex items-center justify-center gap-2 group"
            >
              View Our Projects
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </Link>
            <Link
              href="/contact"
              className="bg-white/10 backdrop-blur-sm border-2 border-peach text-white px-8 py-4 rounded-full font-semibold hover:bg-white/20 transition-all"
            >
              Schedule Consultation
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-sm">Scroll to explore</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </motion.div>
    </section>
  );
}

function ServicesSection() {
  const services = [
    {
      title: "Healthcare Architecture",
      description: "Specialized healthcare facilities designed for optimal patient care and operational efficiency",
      icon: Building2,
    },
    {
      title: "Urban Planning",
      description: "Comprehensive urban design solutions creating sustainable and livable communities",
      icon: Building2,
    },
    {
      title: "Hospitality Design",
      description: "Exceptional hospitality spaces that blend luxury, comfort, and functionality",
      icon: Building2,
    },
    {
      title: "Residential Design",
      description: "Custom residential projects that reflect your lifestyle and aspirations",
      icon: Building2,
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-dark-900 mb-4">
            Our Specializations
          </h2>
          <p className="text-lg text-dark-700 max-w-2xl mx-auto">
            Comprehensive architectural solutions tailored to your vision
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group p-8 bg-gradient-to-br from-peach-50 to-white rounded-2xl hover:shadow-xl transition-all duration-300 border border-peach-200/50"
            >
              <div className="w-16 h-16 bg-coral rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <service.icon className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-bold text-dark-900 mb-3">
                {service.title}
              </h3>
              <p className="text-dark-700">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-coral font-semibold hover:gap-4 transition-all"
          >
            View All Services
            <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </section>
  );
}

function StatsSection() {
  const stats = [
    { value: "150+", label: "Projects Completed" },
    { value: "25+", label: "Years Experience" },
    { value: "40+", label: "Awards Won" },
    { value: "95%", label: "Client Satisfaction" },
  ];

  return (
    <section className="py-16 bg-coral text-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-5xl md:text-6xl font-bold mb-2">{stat.value}</div>
              <div className="text-white/80 text-sm md:text-base">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectsSection() {
  const projects = [
    {
      title: "Commercial Excellence",
      category: "Commercial",
      year: "2024",
      description: "Modern commercial space with sustainable design principles",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
    },
    {
      title: "Residential Harmony",
      category: "Residential",
      year: "2024",
      description: "Luxurious family home blending comfort with elegance",
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    },
    {
      title: "Urban Innovation",
      category: "Mixed Use",
      year: "2023",
      description: "Contemporary urban development with smart integration",
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-peach-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-dark-900 mb-4">
            Featured Projects
          </h2>
          <p className="text-lg text-dark-700 max-w-2xl mx-auto">
            Explore our portfolio of award-winning architectural designs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-dark-900 mb-2">
                  {project.title}
                </h3>
                <p className="text-dark-700 mb-4">{project.description}</p>
                <div className="flex gap-2">
                  <span className="px-3 py-1 bg-peach-100 text-coral text-sm rounded-full">
                    {project.category}
                  </span>
                  <span className="px-3 py-1 bg-coral/10 text-coral text-sm rounded-full">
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
            className="bg-coral text-white px-8 py-4 rounded-full font-semibold hover:bg-coral/90 transition-all hover:shadow-lg inline-flex items-center gap-2"
          >
            View All Projects
            <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </section>
  );
}

function WhyChooseSection() {
  const reasons = [
    {
      icon: Award,
      title: "Award-Winning Design",
      description: "40+ national and international awards for architectural excellence",
    },
    {
      icon: Users,
      title: "Expert Team",
      description: "Highly skilled architects and designers with decades of experience",
    },
    {
      icon: CheckCircle,
      title: "Client-Centric",
      description: "95% client satisfaction with personalized attention to every project",
    },
    {
      icon: Building2,
      title: "Neo-Classical Expertise",
      description: "Specialized in timeless neo-classical design principles",
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-dark-900 mb-4">
            Why Choose Green Park Architects
          </h2>
          <p className="text-lg text-dark-700 max-w-2xl mx-auto">
            25 years of excellence in creating architectural masterpieces
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="w-20 h-20 bg-gradient-to-br from-coral to-peach rounded-full flex items-center justify-center mx-auto mb-6">
                <reason.icon className="text-white" size={36} />
              </div>
              <h3 className="text-xl font-bold text-dark-900 mb-3">
                {reason.title}
              </h3>
              <p className="text-dark-700">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-24 bg-gradient-to-br from-coral to-peach text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00em0wLTEwYzAtMi4yMS0xLjc5LTQtNC00cy00IDEuNzktNCA0IDEuNzkgNCA0IDQgNC0xLjc5IDQtNHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-30" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl mb-8 text-white/90">
            Let's collaborate to bring your architectural vision to life. Contact us today for a free consultation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-white text-coral px-8 py-4 rounded-full font-semibold hover:bg-white/90 transition-all hover:shadow-xl"
            >
              Schedule Consultation
            </Link>
            <a
              href="tel:+918731355518"
              className="bg-dark-900 text-white px-8 py-4 rounded-full font-semibold hover:bg-dark-800 transition-all"
            >
              Call: +91-8731355518
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
