"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { CanvasRevealEffect } from "@/components/ui/canvas-reveal-effect";
import { useState } from "react";
import { ArrowRight, Building2, Heart, Map } from "lucide-react";

export default function Home() {
  return (
    <>
      {/* Hero Section with Canvas Reveal */}
      <HeroSection />

      {/* About Preview */}
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-heading text-4xl md:text-5xl font-bold text-espresso mb-6">
                About Innovative Space Designers
              </h2>
              <p className="font-body text-lg text-espresso-light leading-relaxed mb-8">
                With 9 years of architectural excellence in Connaught Place, we transform visions into iconic structures.
                Specializing in Landscape Architecture, Healthcare Architecture, and Urban Planning, we create spaces that
                inspire, function flawlessly, and stand the test of time.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 bg-mocha text-cream px-8 py-4 rounded-lg hover:bg-mocha-600 transition-colors font-body font-medium"
              >
                Learn More
                <ArrowRight size={20} />
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative h-96 rounded-2xl overflow-hidden shadow-2xl"
            >
              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80"
                alt="About Innovative Space Designers"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <ServicesSection />

      {/* Featured Projects */}
      <section className="py-24 bg-mocha-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-espresso mb-4">
              Featured Projects
            </h2>
            <p className="font-body text-lg text-espresso-light max-w-2xl mx-auto">
              Explore our collection of 57+ projects spanning residential, commercial, and institutional architecture
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {[
              {
                title: "Modern Family Residence",
                category: "Residential",
                location: "Connaught Place",
                image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80",
              },
              {
                title: "Corporate Headquarters",
                category: "Commercial",
                location: "Delhi",
                image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80",
              },
              {
                title: "Luxury Apartment",
                category: "Residential",
                location: "Noida",
                image: "https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=600&q=80",
              },
            ].map((project, idx) => (
              <ProjectCard key={idx} {...project} index={idx} />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center"
          >
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 bg-espresso text-cream px-8 py-4 rounded-lg hover:bg-espresso-light transition-colors font-body font-medium"
            >
              View All Projects
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-espresso text-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="font-body text-xl text-cream-dark mb-10 leading-relaxed">
              Let&apos;s discuss your vision and bring it to life with exceptional architecture.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-mocha text-cream px-10 py-5 rounded-lg hover:bg-mocha-600 transition-colors font-body font-medium text-lg"
            >
              Get in Touch
              <ArrowRight size={24} />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}

function HeroSection() {
  const [hovered, setHovered] = useState(false);

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-espresso">
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="h-full w-full absolute inset-0"
          >
            <CanvasRevealEffect
              animationSpeed={3}
              containerClassName="bg-espresso"
              colors={[
                [150, 121, 105], // mocha
                [195, 170, 154], // mocha-300
              ]}
              dotSize={2}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div
        className="relative z-10 text-center px-4 cursor-pointer"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-heading text-5xl md:text-7xl lg:text-8xl font-bold text-cream mb-6"
        >
          Innovative Space Designers
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-body text-xl md:text-2xl text-mocha-200 mb-12 max-w-3xl mx-auto"
        >
          Designing Spaces That Inspire
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link
            href="/portfolio"
            className="inline-flex items-center justify-center gap-2 bg-mocha text-cream px-8 py-4 rounded-lg hover:bg-mocha-600 transition-colors font-body font-medium"
          >
            View Portfolio
            <ArrowRight size={20} />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 bg-transparent border-2 border-mocha text-mocha px-8 py-4 rounded-lg hover:bg-mocha hover:text-cream transition-colors font-body font-medium"
          >
            Contact Us
          </Link>
        </motion.div>
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-espresso via-transparent to-transparent pointer-events-none" />
    </section>
  );
}

function ServicesSection() {
  const services = [
    {
      title: "Landscape Architecture",
      description: "Professional landscape architecture services delivered with expertise, innovation, and attention to detail.",
      icon: Map,
    },
    {
      title: "Healthcare Architecture",
      description: "Professional healthcare architecture services delivered with expertise, innovation, and attention to detail.",
      icon: Heart,
    },
    {
      title: "Urban Planning",
      description: "Professional urban planning services delivered with expertise, innovation, and attention to detail.",
      icon: Building2,
    },
  ];

  return (
    <section className="py-24 bg-espresso text-cream relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">Our Services</h2>
          <p className="font-body text-lg text-cream-dark max-w-2xl mx-auto">
            Comprehensive architectural services tailored to meet your unique requirements
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <ServiceCard key={idx} {...service} index={idx} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <Link
            href="/services"
            className="inline-flex items-center gap-2 bg-mocha text-cream px-8 py-4 rounded-lg hover:bg-mocha-600 transition-colors font-body font-medium"
          >
            All Services
            <ArrowRight size={20} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

function ServiceCard({ title, description, icon: Icon, index }: any) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="bg-mocha-900 p-8 rounded-2xl hover:bg-mocha-800 transition-all duration-300 border border-mocha-700"
    >
      <Icon className="w-12 h-12 text-mocha mb-4" />
      <h3 className="font-heading text-2xl font-bold mb-4">{title}</h3>
      <p className="font-body text-cream-dark leading-relaxed">{description}</p>
    </motion.div>
  );
}

function ProjectCard({ title, category, location, image, index }: any) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group cursor-pointer"
    >
      <div className="relative h-80 rounded-2xl overflow-hidden mb-4 shadow-lg">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
      </div>
      <h3 className="font-heading text-2xl font-bold text-espresso mb-2">{title}</h3>
      <p className="font-body text-espresso-light">
        {category} • {location}
      </p>
    </motion.article>
  );
}
