"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CanvasRevealEffect } from "@/components/ui/canvas-reveal-effect";
import { IconCloud } from "@/components/ui/interactive-icon-cloud";
import { ArrowRight, Award, Users, Briefcase, CheckCircle } from "lucide-react";

export default function Home() {
  return (
    <div className="pt-20">
      {/* Hero Section with Canvas Reveal */}
      <HeroSection />

      {/* Services Section with Icon Cloud */}
      <ServicesSection />

      {/* Why Choose Us */}
      <WhyChooseUs />

      {/* Stats Section */}
      <StatsSection />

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
      className="relative h-screen flex items-center justify-center overflow-hidden bg-primary-light"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-heading text-5xl md:text-7xl text-primary-deep mb-6"
        >
          Meera Bhatia Planning Studio
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-heading text-2xl md:text-3xl text-primary mb-8"
        >
          Architectural Visionaries
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-body text-lg md:text-xl text-gray-700 mb-12 max-w-3xl mx-auto"
        >
          With 17 years of architectural excellence in Malviya Nagar, we transform visions into iconic structures. Specializing in Sustainable Architecture, Commercial Spaces, and Healthcare Architecture.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link
            href="/contact"
            className="px-8 py-4 bg-primary text-white font-body text-lg rounded-md hover:bg-primary-deep transition-colors duration-200 flex items-center justify-center gap-2"
          >
            Start Your Project <ArrowRight size={20} />
          </Link>
          <Link
            href="/portfolio"
            className="px-8 py-4 bg-white text-primary border-2 border-primary font-body text-lg rounded-md hover:bg-primary hover:text-white transition-colors duration-200"
          >
            View Portfolio
          </Link>
        </motion.div>
      </div>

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
              containerClassName="bg-transparent"
              colors={[
                [204, 119, 34],
                [153, 101, 21],
              ]}
              opacities={[0.2, 0.2, 0.2, 0.2, 0.2, 0.3, 0.3, 0.3, 0.3, 0.5]}
              dotSize={2}
            />
          </motion.div>
        )}
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-light/50 to-primary-light" />
    </section>
  );
}

function ServicesSection() {
  const services = [
    {
      title: "Sustainable Architecture",
      description: "Build responsibly with green design principles that reduce environmental impact while maximizing efficiency.",
      icon: "🌿",
    },
    {
      title: "Commercial Spaces",
      description: "Create dynamic commercial environments that inspire productivity and reflect corporate values.",
      icon: "🏢",
    },
    {
      title: "Healthcare Architecture",
      description: "Professional healthcare architecture services delivered with expertise and attention to detail.",
      icon: "🏥",
    },
  ];

  const iconSlugs = [
    "autocad",
    "revit",
    "sketchup",
    "rhino",
    "vray",
    "lumion",
    "photoshop",
    "illustrator",
    "blender",
    "archicad",
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl text-primary-deep mb-4">
            What We Do
          </h2>
          <p className="font-body text-xl text-gray-600">
            Comprehensive architectural services tailored to your needs
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-12">
          <div className="relative h-[400px] flex items-center justify-center">
            <IconCloud iconSlugs={iconSlugs} />
          </div>

          <div className="space-y-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-primary-light p-6 rounded-lg border-l-4 border-primary"
              >
                <div className="flex items-start gap-4">
                  <span className="text-4xl">{service.icon}</span>
                  <div>
                    <h3 className="font-heading text-2xl text-primary-deep mb-2">
                      {service.title}
                    </h3>
                    <p className="font-body text-gray-700">
                      {service.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white font-body text-lg rounded-md hover:bg-primary-deep transition-colors duration-200"
          >
            Explore All Services <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </section>
  );
}

function WhyChooseUs() {
  const features = [
    {
      icon: <Award className="text-primary" size={32} />,
      title: "17+ Years Experience",
      description: "Proven track record with 39+ successful projects across Malviya Nagar and beyond.",
    },
    {
      icon: <Award className="text-primary" size={32} />,
      title: "Award-Winning Design",
      description: "Recognized with 2 industry awards for design excellence and innovation.",
    },
    {
      icon: <Users className="text-primary" size={32} />,
      title: "Expert Team",
      description: "10 dedicated professionals including 2 licensed architects working on your project.",
    },
    {
      icon: <CheckCircle className="text-primary" size={32} />,
      title: "Client-Centric Approach",
      description: "Human-centric design focused on user experience and satisfaction.",
    },
  ];

  return (
    <section className="py-24 bg-primary-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl text-primary-deep mb-4">
            Why Meera Bhatia Planning Studio?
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
              className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="mb-4">{feature.icon}</div>
              <h3 className="font-heading text-xl text-primary-deep mb-2">
                {feature.title}
              </h3>
              <p className="font-body text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function StatsSection() {
  const stats = [
    { number: "17+", label: "Years Experience" },
    { number: "39+", label: "Projects Completed" },
    { number: "255K+", label: "Sq.Ft Designed" },
    { number: "10", label: "Team Members" },
  ];

  return (
    <section className="py-16 bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="font-heading text-4xl md:text-5xl mb-2">
                {stat.number}
              </div>
              <div className="font-body text-primary-light">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialSection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="font-heading text-4xl md:text-5xl text-primary-deep mb-12">
          What Our Clients Say
        </h2>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-primary-light p-8 md:p-12 rounded-lg"
        >
          <p className="font-body text-xl text-gray-700 mb-6 italic">
            "Working with Meera Bhatia Planning Studio was an exceptional experience. Their attention to detail and understanding of our vision resulted in a space that exceeded our expectations."
          </p>
          <div className="font-body text-primary-deep">
            <p className="font-semibold">Satisfied Client</p>
            <p className="text-gray-600">Residential Project, Malviya Nagar</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-24 bg-gradient-to-br from-primary-deep to-primary text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="font-heading text-4xl md:text-5xl mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="font-body text-xl mb-8 text-primary-light">
            Let's discuss your vision and bring it to life with exceptional architecture.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary font-body text-lg rounded-md hover:bg-primary-light transition-colors duration-200"
          >
            Schedule a Consultation <ArrowRight size={20} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
