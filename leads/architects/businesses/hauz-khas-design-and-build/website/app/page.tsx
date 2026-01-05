"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { CanvasRevealEffect } from "@/components/ui/canvas-reveal-effect";
import { ArrowRight, Award, Users, Building2, CheckCircle2 } from "lucide-react";
import { useState } from "react";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section with Canvas Reveal */}
      <HeroSection />

      {/* Featured Projects */}
      <FeaturedProjects />

      {/* Services Overview */}
      <ServicesOverview />

      {/* Why Choose Us */}
      <WhyChooseUs />

      {/* Testimonial */}
      <TestimonialSection />

      {/* CTA Section */}
      <CTASection />
    </div>
  );
}

function HeroSection() {
  const [hovered, setHovered] = useState(false);

  return (
    <section
      className="relative h-screen flex items-center justify-center overflow-hidden"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Canvas Reveal Background */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-0"
          >
            <CanvasRevealEffect
              animationSpeed={3}
              containerClassName="bg-primary"
              colors={[
                [0, 128, 128],
                [0, 102, 102],
              ]}
              dotSize={2}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-dark-cyan/85 to-primary/90 z-0" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            Hauz Khas Design & Build
          </h1>
          <p className="text-xl md:text-3xl text-light-teal mb-4 font-heading">
            Spaces That Tell Stories
          </p>
          <p className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto mb-8">
            With 15 years of architectural excellence in Noida Sector 18, we transform visions into iconic structures. Specializing in Urban Planning, Sustainable Architecture, and Residential Design.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/contact"
              className="bg-white text-primary px-8 py-4 rounded-lg font-semibold hover:bg-light-teal transition-all duration-300 flex items-center gap-2 shadow-lg hover:shadow-xl"
            >
              Start Your Project <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/portfolio"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-primary transition-all duration-300"
            >
              View Portfolio
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10">
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-white rounded-full flex justify-center"
        >
          <div className="w-1 h-3 bg-white rounded-full mt-2"></div>
        </motion.div>
      </div>
    </section>
  );
}

function FeaturedProjects() {
  const projects = [
    {
      title: "Modern Residential Complex",
      category: "Residential",
      location: "Noida Sector 18",
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop",
    },
    {
      title: "Sustainable Office Campus",
      category: "Commercial",
      location: "Delhi NCR",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop",
    },
    {
      title: "Heritage Restoration",
      category: "Conservation",
      location: "Old Delhi",
      image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=800&h=600&fit=crop",
    },
    {
      title: "Urban Planning Project",
      category: "Urban Planning",
      location: "Greater Noida",
      image: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800&h=600&fit=crop",
    },
  ];

  return (
    <section className="py-20 bg-light-teal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Latest Work
          </h2>
          <p className="text-xl text-gray-600">
            Explore our recent projects showcasing innovation and excellence
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6 flex flex-col justify-end">
                  <p className="text-primary text-sm font-semibold mb-1">
                    {project.category}
                  </p>
                  <h3 className="text-white text-xl font-bold mb-1">
                    {project.title}
                  </h3>
                  <p className="text-gray-300 text-sm">{project.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServicesOverview() {
  const services = [
    {
      icon: Building2,
      title: "Urban Planning",
      description: "Shape communities through strategic urban design that promotes livability, connectivity, and sustainable growth.",
    },
    {
      icon: Building2,
      title: "Sustainable Architecture",
      description: "Build responsibly with green design principles that reduce environmental impact while maximizing efficiency.",
    },
    {
      icon: Building2,
      title: "Residential Design",
      description: "Transform your living spaces with thoughtful residential architecture that balances aesthetics and functionality.",
    },
    {
      icon: Building2,
      title: "Heritage Conservation",
      description: "Preserve architectural heritage while adapting historic structures for contemporary use and relevance.",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            What We Do
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive architectural services tailored to your needs
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="p-8 border-2 border-gray-100 rounded-lg hover:border-primary hover:shadow-lg transition-all duration-300"
            >
              <service.icon className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600">{service.description}</p>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-4 transition-all duration-300"
          >
            Explore All Services <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function WhyChooseUs() {
  const stats = [
    { icon: Award, label: "Years Experience", value: "15+" },
    { icon: Building2, label: "Projects Completed", value: "115+" },
    { icon: Users, label: "Team Members", value: "12" },
    { icon: Award, label: "Industry Awards", value: "5" },
  ];

  return (
    <section className="py-20 bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Why Hauz Khas Design & Build?
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center"
            >
              <stat.icon className="w-12 h-12 mx-auto mb-4 text-light-teal" />
              <div className="text-4xl font-bold mb-2">{stat.value}</div>
              <div className="text-light-teal">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {[
            "15+ Years Experience with proven track record",
            "Award-Winning Design recognized with 5 industry awards",
            "Expert Team of 12 dedicated professionals",
            "Client-Centric Approach blending functionality with aesthetic appeal",
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="flex items-start gap-3"
            >
              <CheckCircle2 className="w-6 h-6 text-light-teal flex-shrink-0 mt-1" />
              <p className="text-lg">{item}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialSection() {
  return (
    <section className="py-20 bg-light-teal">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">
            What Our Clients Say
          </h2>
          <blockquote className="text-2xl text-gray-700 italic mb-8">
            &ldquo;Working with Hauz Khas Design & Build was an exceptional experience. Their attention to detail and understanding of our vision resulted in a space that exceeded our expectations.&rdquo;
          </blockquote>
          <div className="text-gray-600">
            <p className="font-semibold">Satisfied Client</p>
            <p>Residential Project, Noida Sector 18</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-20 bg-dark-cyan text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl mb-8 text-light-teal">
            Let&apos;s discuss your vision and bring it to life with exceptional architecture.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-white text-primary px-8 py-4 rounded-lg font-semibold hover:bg-light-teal transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Schedule a Consultation <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
