"use client";
import { Vortex } from "@/components/ui/vortex";
import { CanvasRevealEffect } from "@/components/ui/canvas-reveal-effect";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Building2, Users, Award, Sparkles, ArrowRight, CheckCircle } from "lucide-react";
import { useState } from "react";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section with Vortex */}
      <HeroSection />

      {/* Services Section with Canvas Reveal */}
      <ServicesSection />

      {/* Why Choose Us Section */}
      <WhyChooseUsSection />

      {/* Featured Projects */}
      <FeaturedProjectsSection />

      {/* Testimonials */}
      <TestimonialsSection />

      {/* CTA Section */}
      <CTASection />
    </div>
  );
}

function HeroSection() {
  return (
    <div className="h-screen w-full">
      <Vortex
        backgroundColor="#1a0a12"
        rangeY={800}
        particleCount={500}
        baseHue={45}
        className="flex items-center flex-col justify-center px-4 md:px-10 py-4 w-full h-full"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-5xl mx-auto"
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-vollkorn font-bold text-gold-100 mb-6 leading-tight"
          >
            Creative Architecture Studio
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl text-gold-300 font-inter mb-4"
          >
            Modern Design, Timeless Value
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-base md:text-lg text-gold-200/80 font-inter max-w-3xl mx-auto mb-10 leading-relaxed"
          >
            With 11 years of architectural excellence in Preet Vihar, we transform visions into iconic structures.
            Specializing in Hospitality Design, Educational Spaces, and Healthcare Architecture.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/contact">
              <Button size="lg" className="text-base px-8 py-6 shadow-2xl shadow-gold-600/20">
                Start Your Project
                <ArrowRight className="ml-2" size={20} />
              </Button>
            </Link>
            <Link href="/portfolio">
              <Button size="lg" variant="outline" className="text-base px-8 py-6">
                View Portfolio
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </Vortex>
    </div>
  );
}

function ServicesSection() {
  const services = [
    {
      title: "Hospitality Design",
      description: "Create memorable hospitality experiences through architecture that delights guests and drives business.",
      icon: Building2,
      colors: [[212, 160, 23], [184, 134, 11]],
    },
    {
      title: "Educational Spaces",
      description: "Professional educational spaces services delivered with expertise and attention to detail.",
      icon: Users,
      colors: [[212, 160, 23], [139, 105, 20]],
    },
    {
      title: "Healthcare Architecture",
      description: "Professional healthcare architecture services delivered with expertise, innovation, and attention to detail.",
      icon: Award,
      colors: [[212, 160, 23], [90, 82, 20]],
    },
  ];

  return (
    <section className="py-24 px-4 bg-deep-plum-900/30">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-vollkorn font-bold text-gold-100 mb-4">
            What We Do
          </h2>
          <p className="text-lg text-gold-300/80 font-inter max-w-2xl mx-auto">
            Comprehensive architectural services tailored to your needs
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} service={service} index={index} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center mt-12"
        >
          <Link href="/services">
            <Button variant="outline" size="lg" className="text-base">
              Explore All Services
              <ArrowRight className="ml-2" size={20} />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

function ServiceCard({ service, index }: { service: any; index: number }) {
  const [hovered, setHovered] = useState(false);
  const Icon = service.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.2 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative border-2 border-gold-600/20 group flex items-center justify-center overflow-hidden rounded-2xl p-8 h-[400px] bg-deep-plum-950/50 backdrop-blur-sm"
    >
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
              containerClassName="bg-deep-plum-950"
              colors={service.colors}
              dotSize={2}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-20 text-center">
        <div className="flex justify-center mb-6 group-hover:-translate-y-2 transition-transform duration-300">
          <div className="w-16 h-16 bg-gold-600/20 rounded-2xl flex items-center justify-center group-hover:bg-gold-600 transition-all">
            <Icon size={32} className="text-gold-400 group-hover:text-white transition-colors" />
          </div>
        </div>
        <h3 className="text-2xl font-vollkorn font-bold text-gold-100 mb-4 group-hover:text-white transition-colors">
          {service.title}
        </h3>
        <p className="text-gold-200/70 font-inter group-hover:text-gold-100 transition-colors">
          {service.description}
        </p>
      </div>
    </motion.div>
  );
}

function WhyChooseUsSection() {
  const features = [
    {
      icon: Award,
      title: "11+ Years Experience",
      description: "Proven track record with 96+ successful projects across Preet Vihar and beyond.",
    },
    {
      icon: Sparkles,
      title: "Award-Winning Design",
      description: "Recognized with 2 industry awards for design excellence and innovation.",
    },
    {
      icon: Users,
      title: "Expert Team",
      description: "8 dedicated professionals including 5 licensed architects working on your project.",
    },
    {
      icon: CheckCircle,
      title: "Client-Centric Approach",
      description: "Sustainable design that respects environment and culture",
    },
  ];

  return (
    <section className="py-24 px-4 bg-deep-plum-950">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-vollkorn font-bold text-gold-100 mb-4">
            Why Creative Architecture Studio?
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="text-center p-6 rounded-xl bg-deep-plum-900/30 border border-gold-600/10 hover:border-gold-600/30 transition-all"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 bg-gold-600/20 rounded-xl mb-4">
                  <Icon size={28} className="text-gold-400" />
                </div>
                <h3 className="text-xl font-vollkorn font-bold text-gold-100 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gold-200/70 font-inter text-sm">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function FeaturedProjectsSection() {
  const projects = [
    {
      name: "Luxury Resort & Spa",
      category: "Hospitality",
      location: "Delhi NCR",
      image: "/images/project-1.jpg",
    },
    {
      name: "Modern University Campus",
      category: "Educational",
      location: "Preet Vihar",
      image: "/images/project-2.jpg",
    },
    {
      name: "Healthcare Center",
      category: "Healthcare",
      location: "Delhi",
      image: "/images/project-3.jpg",
    },
    {
      name: "Corporate Office Complex",
      category: "Commercial",
      location: "Delhi NCR",
      image: "/images/project-4.jpg",
    },
  ];

  return (
    <section className="py-24 px-4 bg-deep-plum-900/30">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-vollkorn font-bold text-gold-100 mb-4">
            Our Latest Work
          </h2>
          <p className="text-lg text-gold-300/80 font-inter max-w-2xl mx-auto">
            Explore our recent projects showcasing innovation and excellence
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-2xl border-2 border-gold-600/20 hover:border-gold-600/40 transition-all"
            >
              <div className="relative h-80 bg-deep-plum-900">
                <Image
                  src={project.image}
                  alt={project.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep-plum-950 via-deep-plum-950/50 to-transparent" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <span className="inline-block px-3 py-1 bg-gold-600 text-white text-xs font-inter font-semibold rounded-full mb-3">
                  {project.category}
                </span>
                <h3 className="text-2xl font-vollkorn font-bold text-gold-100 mb-2">
                  {project.name}
                </h3>
                <p className="text-gold-300/80 font-inter text-sm">
                  {project.location}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center mt-12"
        >
          <Link href="/portfolio">
            <Button size="lg" className="text-base">
              View All Projects
              <ArrowRight className="ml-2" size={20} />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section className="py-24 px-4 bg-deep-plum-950">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h2 className="text-4xl md:text-5xl font-vollkorn font-bold text-gold-100 mb-12">
            What Our Clients Say
          </h2>
          <div className="bg-deep-plum-900/30 border-2 border-gold-600/20 rounded-2xl p-10">
            <p className="text-xl md:text-2xl font-inter text-gold-200 mb-8 leading-relaxed italic">
              &quot;Working with Creative Architecture Studio was an exceptional experience. Their attention to detail
              and understanding of our vision resulted in a space that exceeded our expectations.&quot;
            </p>
            <div className="border-t border-gold-600/20 pt-6">
              <p className="font-vollkorn font-semibold text-gold-100 text-lg">
                Satisfied Client
              </p>
              <p className="font-inter text-gold-300/70 text-sm">
                Residential Project, Preet Vihar
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-24 px-4 bg-gradient-to-br from-deep-plum-900 to-deep-plum-950">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-vollkorn font-bold text-gold-100 mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl text-gold-300/80 font-inter mb-10 max-w-2xl mx-auto">
            Let&apos;s discuss your vision and bring it to life with exceptional architecture.
          </p>
          <Link href="/contact">
            <Button size="lg" className="text-lg px-10 py-7 shadow-2xl shadow-gold-600/20">
              Schedule a Consultation
              <ArrowRight className="ml-2" size={22} />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
