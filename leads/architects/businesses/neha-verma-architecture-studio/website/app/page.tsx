"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { CanvasRevealEffect } from "@/components/ui/canvas-reveal-effect";
import { Award, Users, Briefcase, ArrowRight, CheckCircle } from "lucide-react";

export default function Home() {
  return (
    <div className="pt-16">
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

      {/* CTA Banner */}
      <CTABanner />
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
      {/* Canvas Reveal Effect Background */}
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
              containerClassName="bg-pewter-600"
              colors={[
                [136, 148, 153], // pewter
                [113, 121, 126], // steel
              ]}
              dotSize={2}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="absolute inset-0 bg-gradient-to-b from-pewter-900/80 via-pewter-900/60 to-pewter-900/80" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-domine text-5xl md:text-7xl font-bold text-white mb-6"
        >
          Neha Verma Architecture Studio
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl md:text-2xl text-pewter-100 mb-4 font-domine italic"
        >
          Shaping Spaces, Shaping Lives
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl text-pewter-200 mb-12 max-w-3xl mx-auto"
        >
          With 13 years of architectural excellence in Connaught Place, we transform visions into iconic structures. Specializing in Landscape Architecture and Educational Spaces, we create spaces that inspire, function flawlessly, and stand the test of time.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-4 bg-white text-pewter-800 font-semibold rounded-md hover:bg-pewter-100 transition-colors group"
          >
            Start Your Project
            <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
          </Link>
          <Link
            href="/portfolio"
            className="inline-flex items-center justify-center px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-md hover:bg-white/10 transition-colors"
          >
            View Portfolio
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

function FeaturedProjects() {
  const projects = [
    {
      name: "Urban Learning Center",
      category: "Educational Spaces",
      location: "Connaught Place",
      image: "https://images.unsplash.com/photo-1562440499-64c9a3f4efae?w=600&h=400&fit=crop"
    },
    {
      name: "Green Courtyard Residence",
      category: "Landscape Architecture",
      location: "Delhi NCR",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&h=400&fit=crop"
    },
    {
      name: "Modern Institute Campus",
      category: "Educational Spaces",
      location: "Delhi",
      image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=600&h=400&fit=crop"
    },
    {
      name: "Botanical Garden Plaza",
      category: "Landscape Architecture",
      location: "Connaught Place",
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&h=400&fit=crop"
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-domine font-bold text-pewter-800 mb-4">
            Our Latest Work
          </h2>
          <p className="text-lg text-pewter-600">
            Explore our recent projects showcasing innovation and excellence
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-lg aspect-[3/4] mb-4">
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-pewter-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <h3 className="font-domine text-lg font-semibold text-pewter-800 mb-1">
                {project.name}
              </h3>
              <p className="text-sm text-pewter-600">{project.category}</p>
              <p className="text-xs text-pewter-500">{project.location}</p>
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
      title: "Landscape Architecture",
      description: "Design outdoor spaces that harmonize with architecture and enhance the natural environment.",
    },
    {
      title: "Educational Spaces",
      description: "Professional educational spaces services delivered with expertise and attention to detail.",
    },
  ];

  return (
    <section className="py-20 bg-pewter-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-domine font-bold text-pewter-800 mb-4">
            What We Do
          </h2>
          <p className="text-lg text-pewter-600">
            Comprehensive architectural services tailored to your needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-lg shadow-sm hover:shadow-md transition-shadow"
            >
              <h3 className="font-domine text-2xl font-bold text-pewter-800 mb-4">
                {service.title}
              </h3>
              <p className="text-pewter-600 mb-6">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <Link
            href="/services"
            className="inline-flex items-center text-pewter-700 font-semibold hover:text-pewter-900 transition-colors group"
          >
            Explore All Services
            <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
          </Link>
        </div>
      </div>
    </section>
  );
}

function WhyChooseUs() {
  const features = [
    {
      icon: <Briefcase size={32} />,
      title: "13+ Years Experience",
      description: "Proven track record with 60+ successful projects across Connaught Place and beyond.",
    },
    {
      icon: <Award size={32} />,
      title: "Award-Winning Design",
      description: "Recognized with industry awards for design excellence and innovation.",
    },
    {
      icon: <Users size={32} />,
      title: "Expert Team",
      description: "8 dedicated professionals including 6 licensed architects working on your project.",
    },
    {
      icon: <CheckCircle size={32} />,
      title: "Client-Centric Approach",
      description: "Creating spaces that blend functionality with aesthetic appeal.",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-domine font-bold text-pewter-800 mb-4">
            Why Neha Verma Architecture Studio?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-pewter-100 text-pewter-700 rounded-full mb-4">
                {feature.icon}
              </div>
              <h3 className="font-domine text-xl font-bold text-pewter-800 mb-2">
                {feature.title}
              </h3>
              <p className="text-pewter-600">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialSection() {
  return (
    <section className="py-20 bg-pewter-800 text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-domine font-bold mb-8">
          What Our Clients Say
        </h2>
        <blockquote className="text-xl md:text-2xl italic mb-6 leading-relaxed">
          "Working with Neha Verma Architecture Studio was an exceptional experience. Their attention to detail and understanding of our vision resulted in a space that exceeded our expectations."
        </blockquote>
        <div className="text-pewter-200">
          <p className="font-semibold">Satisfied Client</p>
          <p className="text-sm">Residential Project, Connaught Place</p>
        </div>
      </div>
    </section>
  );
}

function CTABanner() {
  return (
    <section className="py-20 bg-pewter-700 text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl font-domine font-bold mb-4">
          Ready to Start Your Project?
        </h2>
        <p className="text-xl text-pewter-100 mb-8">
          Let's discuss your vision and bring it to life with exceptional architecture.
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center px-8 py-4 bg-white text-pewter-800 font-semibold rounded-md hover:bg-pewter-100 transition-colors group"
        >
          Schedule a Consultation
          <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
        </Link>
      </div>
    </section>
  );
}
