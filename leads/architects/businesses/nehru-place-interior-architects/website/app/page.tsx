"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { CanvasRevealEffect } from "@/components/ui/canvas-reveal-effect";
import { Vortex } from "@/components/ui/vortex";
import { AnimatedTooltip } from "@/components/ui/animated-tooltip";
import Link from "next/link";
import { ArrowRight, CheckCircle, Award, Users, Building2 } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section with Canvas Reveal */}
      <HeroSection />

      {/* Featured Projects */}
      <FeaturedProjects />

      {/* Services with Vortex */}
      <ServicesSection />

      {/* Why Choose Us */}
      <WhyChooseUs />

      {/* Team with Animated Tooltip */}
      <TeamSection />

      {/* CTA Section */}
      <CTASection />
    </div>
  );
}

const HeroSection = () => {
  const [hovered, setHovered] = useState(false);

  return (
    <section
      className="relative h-screen flex items-center justify-center overflow-hidden"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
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
              containerClassName="bg-cream"
              colors={[[114, 47, 55], [123, 63, 69]]}
              dotSize={2}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-10 text-center max-w-5xl mx-auto px-4">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-bold text-claret mb-6"
        >
          Nehru Place Interior Architects
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl md:text-2xl text-wine mb-4"
        >
          Architecture With Purpose
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-lg text-claret/80 max-w-3xl mx-auto mb-8"
        >
          With 20 years of architectural excellence in Kalkaji, we transform visions into iconic structures.
          Specializing in Urban Planning, Healthcare Architecture, and Hospitality Design.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link
            href="/contact"
            className="px-8 py-4 bg-claret text-cream rounded-lg font-semibold hover:bg-wine transition-all duration-300 hover:shadow-xl inline-flex items-center gap-2"
          >
            Start Your Project <ArrowRight size={20} />
          </Link>
          <Link
            href="/portfolio"
            className="px-8 py-4 border-2 border-claret text-claret rounded-lg font-semibold hover:bg-claret hover:text-cream transition-all duration-300"
          >
            View Portfolio
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

const FeaturedProjects = () => {
  const projects = [
    {
      name: "Urban Plaza Development",
      category: "Urban Planning",
      location: "Kalkaji",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop",
    },
    {
      name: "Modern Healthcare Center",
      category: "Healthcare Architecture",
      location: "Delhi NCR",
      image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&h=600&fit=crop",
    },
    {
      name: "Luxury Hotel Design",
      category: "Hospitality Design",
      location: "New Delhi",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop",
    },
    {
      name: "Educational Campus",
      category: "Educational Spaces",
      location: "Kalkaji",
      image: "https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=600&fit=crop",
    },
  ];

  return (
    <section className="py-20 px-4 bg-cream">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-claret mb-4">Our Latest Work</h2>
          <p className="text-lg text-wine">Explore our recent projects showcasing innovation and excellence</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-claret via-claret/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <h3 className="text-xl font-bold text-cream mb-2">{project.name}</h3>
                <p className="text-cream-dark text-sm mb-1">{project.category}</p>
                <p className="text-cream-dark text-sm">{project.location}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ServicesSection = () => {
  const services = [
    {
      title: "Urban Planning",
      description: "Shape communities through strategic urban design that promotes livability, connectivity, and sustainable growth.",
    },
    {
      title: "Healthcare Architecture",
      description: "Professional healthcare architecture services delivered with expertise and attention to detail.",
    },
    {
      title: "Hospitality Design",
      description: "Create memorable hospitality experiences through architecture that delights guests and drives business.",
    },
    {
      title: "Educational Spaces",
      description: "Professional educational spaces services delivered with expertise and attention to detail.",
    },
  ];

  return (
    <section className="relative h-auto min-h-screen overflow-hidden">
      <Vortex
        backgroundColor="#722f37"
        rangeY={800}
        particleCount={500}
        baseHue={340}
        className="flex items-center flex-col justify-center px-4 md:px-10 py-20 w-full h-full"
      >
        <div className="max-w-6xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-cream mb-6">What We Do</h2>
          <p className="text-xl text-cream-dark max-w-2xl mx-auto">
            Comprehensive architectural services tailored to your needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-cream/10 backdrop-blur-md border border-cream/20 rounded-lg p-8 hover:bg-cream/20 transition-all duration-300"
            >
              <h3 className="text-2xl font-bold text-cream mb-4">{service.title}</h3>
              <p className="text-cream-dark">{service.description}</p>
            </motion.div>
          ))}
        </div>

        <Link
          href="/services"
          className="mt-12 px-8 py-4 bg-cream text-claret rounded-lg font-semibold hover:bg-cream-dark transition-all duration-300 inline-flex items-center gap-2"
        >
          Explore All Services <ArrowRight size={20} />
        </Link>
      </Vortex>
    </section>
  );
};

const WhyChooseUs = () => {
  const features = [
    {
      icon: <Award className="w-12 h-12" />,
      title: "20+ Years Experience",
      description: "Proven track record with 113+ successful projects across Kalkaji and beyond.",
    },
    {
      icon: <CheckCircle className="w-12 h-12" />,
      title: "Award-Winning Design",
      description: "Recognized with 4 industry awards for design excellence and innovation.",
    },
    {
      icon: <Users className="w-12 h-12" />,
      title: "Expert Team",
      description: "7 dedicated professionals including 6 licensed architects working on your project.",
    },
    {
      icon: <Building2 className="w-12 h-12" />,
      title: "Client-Centric Approach",
      description: "Human-centric design focused on user experience.",
    },
  ];

  return (
    <section className="py-20 px-4 bg-cream">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-claret mb-4">
            Why Nehru Place Interior Architects?
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center p-6"
            >
              <div className="text-wine mb-4 flex justify-center">{feature.icon}</div>
              <h3 className="text-xl font-bold text-claret mb-3">{feature.title}</h3>
              <p className="text-wine">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const TeamSection = () => {
  const team = [
    {
      id: 1,
      name: "Rajesh Kumar",
      designation: "Principal Architect",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop",
    },
    {
      id: 2,
      name: "Priya Sharma",
      designation: "Senior Architect",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop",
    },
    {
      id: 3,
      name: "Amit Patel",
      designation: "Urban Planner",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop",
    },
    {
      id: 4,
      name: "Sneha Reddy",
      designation: "Interior Designer",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop",
    },
    {
      id: 5,
      name: "Vikram Singh",
      designation: "Project Manager",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
    },
  ];

  return (
    <section className="py-20 px-4 bg-wine">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-cream mb-4">Meet Our Team</h2>
          <p className="text-lg text-cream-dark">Expert professionals dedicated to your success</p>
        </motion.div>

        <div className="flex justify-center">
          <AnimatedTooltip items={team} />
        </div>
      </div>
    </section>
  );
};

const CTASection = () => {
  return (
    <section className="py-20 px-4 bg-claret">
      <div className="max-w-4xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-cream mb-6"
        >
          Ready to Start Your Project?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          className="text-xl text-cream-dark mb-8"
        >
          Let's discuss your vision and bring it to life with exceptional architecture.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <Link
            href="/contact"
            className="px-8 py-4 bg-cream text-claret rounded-lg font-semibold hover:bg-cream-dark transition-all duration-300 inline-flex items-center gap-2"
          >
            Schedule a Consultation <ArrowRight size={20} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};
