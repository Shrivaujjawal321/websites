"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Boxes } from "@/components/ui/background-boxes";
import { IconCloud } from "@/components/ui/interactive-icon-cloud";
import { ArrowRight, Award, Users, Building2, CheckCircle } from "lucide-react";

const architectureIcons = [
  "autocad",
  "sketchup",
  "revit",
  "archicad",
  "rhinoceros",
  "blender",
  "adobephotoshop",
  "adobeillustrator",
  "figma",
  "canva",
];

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section with Background Boxes */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-rose-dark">
        <div className="absolute inset-0 w-full h-full bg-rose-dark z-20 [mask-image:radial-gradient(transparent,white)] pointer-events-none" />
        <Boxes />

        <div className="relative z-30 container mx-auto px-4 sm:px-6 lg:px-8 pt-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-5xl mx-auto"
          >
            <h1 className="font-cinzel text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
              Nehru Place Design Workshop
            </h1>
            <p className="font-lato text-xl md:text-2xl text-rose-dusty mb-8 max-w-3xl mx-auto">
              Designing Spaces That Inspire
            </p>
            <p className="font-lato text-base md:text-lg text-gray-300 mb-10 max-w-3xl mx-auto leading-relaxed">
              With 13 years of architectural excellence in Noida Sector 18, we transform visions into iconic structures. Specializing in Sustainable Architecture and Interior Architecture, we create spaces that inspire, function flawlessly, and stand the test of time.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/contact"
                className="bg-rose-primary text-white px-8 py-4 rounded-full font-lato text-base font-semibold hover:bg-rose-dusty transition-all duration-300 hover:shadow-xl flex items-center gap-2"
              >
                Start Your Project
                <ArrowRight size={20} />
              </Link>
              <Link
                href="/portfolio"
                className="bg-transparent border-2 border-rose-dusty text-rose-dusty px-8 py-4 rounded-full font-lato text-base font-semibold hover:bg-rose-dusty hover:text-white transition-all duration-300"
              >
                View Portfolio
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-cinzel text-3xl md:text-5xl font-bold text-rose-dark mb-4">
              Why Nehru Place Design Workshop?
            </h2>
            <p className="font-lato text-lg text-gray-600 max-w-2xl mx-auto">
              Excellence, innovation, and client satisfaction at every step
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Building2,
                title: "13+ Years Experience",
                description: "Proven track record with 50+ successful projects across Noida Sector 18 and beyond.",
              },
              {
                icon: Award,
                title: "Award-Winning Design",
                description: "Recognized with 2 industry awards for design excellence and innovation.",
              },
              {
                icon: Users,
                title: "Expert Team",
                description: "13 dedicated professionals including 2 licensed architects working on your project.",
              },
              {
                icon: CheckCircle,
                title: "Client-Centric Approach",
                description: "Creating spaces that blend functionality with aesthetic appeal",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-rose-dark/5 p-8 rounded-2xl hover:bg-rose-primary/10 transition-all duration-300 hover:shadow-lg"
              >
                <item.icon className="w-12 h-12 text-rose-primary mb-4" />
                <h3 className="font-cinzel text-xl font-bold text-rose-dark mb-3">
                  {item.title}
                </h3>
                <p className="font-lato text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section with Icon Cloud */}
      <section className="py-20 md:py-28 bg-rose-dark/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-cinzel text-3xl md:text-5xl font-bold text-rose-dark mb-4">
              What We Do
            </h2>
            <p className="font-lato text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive architectural services tailored to your needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                <h3 className="font-cinzel text-2xl font-bold text-rose-primary mb-4">
                  Sustainable Architecture
                </h3>
                <p className="font-lato text-gray-600 leading-relaxed mb-4">
                  Build responsibly with green design principles that reduce environmental impact while maximizing efficiency.
                </p>
                <Link
                  href="/services"
                  className="font-lato text-rose-primary font-semibold inline-flex items-center gap-2 hover:gap-3 transition-all"
                >
                  Learn More
                  <ArrowRight size={18} />
                </Link>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                <h3 className="font-cinzel text-2xl font-bold text-rose-primary mb-4">
                  Interior Architecture
                </h3>
                <p className="font-lato text-gray-600 leading-relaxed mb-4">
                  Professional interior architecture services delivered with expertise and attention to detail.
                </p>
                <Link
                  href="/services"
                  className="font-lato text-rose-primary font-semibold inline-flex items-center gap-2 hover:gap-3 transition-all"
                >
                  Learn More
                  <ArrowRight size={18} />
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex justify-center"
            >
              <div className="relative w-full max-w-lg h-96">
                <IconCloud iconSlugs={architectureIcons} />
              </div>
            </motion.div>
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="bg-rose-primary text-white px-8 py-4 rounded-full font-lato text-base font-semibold hover:bg-rose-dusty transition-all duration-300 hover:shadow-xl inline-flex items-center gap-2"
            >
              Explore All Services
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-cinzel text-3xl md:text-5xl font-bold text-rose-dark mb-4">
              What Our Clients Say
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-4xl mx-auto"
          >
            <div className="bg-rose-dark/5 p-8 md:p-12 rounded-2xl">
              <svg
                className="w-12 h-12 text-rose-primary mb-6"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
              <p className="font-lato text-xl md:text-2xl text-gray-700 mb-6 leading-relaxed">
                Working with Nehru Place Design Workshop was an exceptional experience. Their attention to detail and understanding of our vision resulted in a space that exceeded our expectations.
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-rose-primary rounded-full flex items-center justify-center text-white font-cinzel font-bold text-xl">
                  S
                </div>
                <div>
                  <p className="font-lato font-semibold text-rose-dark">Satisfied Client</p>
                  <p className="font-lato text-sm text-gray-600">Residential Project, Noida Sector 18</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-28 bg-rose-primary text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="font-cinzel text-3xl md:text-5xl font-bold mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="font-lato text-lg md:text-xl mb-10 text-white/90">
              Let's discuss your vision and bring it to life with exceptional architecture.
            </p>
            <Link
              href="/contact"
              className="bg-white text-rose-primary px-10 py-5 rounded-full font-lato text-lg font-semibold hover:bg-rose-dark hover:text-white transition-all duration-300 hover:shadow-2xl inline-flex items-center gap-2"
            >
              Schedule a Consultation
              <ArrowRight size={24} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
