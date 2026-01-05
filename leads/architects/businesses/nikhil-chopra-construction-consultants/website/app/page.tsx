"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Building2, Users, Award, TrendingUp, CheckCircle } from "lucide-react";
import { Vortex } from "@/components/ui/vortex";
import { CanvasRevealEffect } from "@/components/ui/canvas-reveal-effect";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section with Vortex */}
      <section className="relative h-screen w-full overflow-hidden bg-bronze-950">
        <Vortex
          backgroundColor="#0f0e05"
          rangeY={800}
          particleCount={500}
          baseHue={40}
          className="flex items-center flex-col justify-center px-4 md:px-10 py-4 w-full h-full"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-5xl md:text-7xl font-bodoni font-bold text-bronze-100 mb-6">
              Nikhil Chopra
              <span className="block text-bronze-400 mt-2">Construction Consultants</span>
            </h1>
            <p className="text-xl md:text-2xl text-bronze-200 mb-8 max-w-2xl mx-auto">
              Transforming Spaces with Human-Centric Design
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
              <Link
                href="/portfolio"
                className="group px-8 py-4 bg-bronze-500 hover:bg-bronze-600 transition-all duration-300 rounded-lg text-white shadow-lg hover:shadow-xl font-medium flex items-center gap-2"
              >
                View Our Work
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
              </Link>
              <Link
                href="/contact"
                className="px-8 py-4 border-2 border-bronze-400 text-bronze-100 hover:bg-bronze-400 hover:text-bronze-950 transition-all duration-300 rounded-lg font-medium"
              >
                Get Consultation
              </Link>
            </div>
          </motion.div>
        </Vortex>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-bronze-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Building2, value: "116+", label: "Projects Completed" },
              { icon: Users, value: "9", label: "Team Members" },
              { icon: Award, value: "13", label: "Years Experience" },
              { icon: TrendingUp, value: "95%", label: "Client Satisfaction" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <stat.icon className="w-12 h-12 mx-auto text-bronze-500 mb-4" />
                <div className="text-4xl font-bodoni font-bold text-bronze-700 mb-2">
                  {stat.value}
                </div>
                <div className="text-bronze-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section with Canvas Reveal */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bodoni font-bold text-bronze-700 mb-4">
              Our Services
            </h2>
            <p className="text-xl text-bronze-600 max-w-2xl mx-auto">
              Comprehensive architectural solutions tailored to your vision
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Sustainable Architecture",
                description: "Expert sustainable architecture solutions for your project",
                colors: [[102, 93, 30], [184, 168, 79]],
              },
              {
                title: "Hospitality Design",
                description: "Expert hospitality design solutions for your project",
                colors: [[61, 55, 17], [102, 93, 30]],
              },
              {
                title: "Landscape Architecture",
                description: "Expert landscape architecture solutions for your project",
                colors: [[184, 168, 79], [102, 93, 30]],
              },
            ].map((service, index) => (
              <ServiceCard key={index} {...service} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-8 py-3 bg-bronze-500 text-white rounded-lg hover:bg-bronze-600 transition-all duration-300 font-medium shadow-md hover:shadow-lg"
            >
              View All Services
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Projects with Animated Grid */}
      <section className="py-20 bg-bronze-50 relative">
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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bodoni font-bold text-bronze-700 mb-4">
              Featured Projects
            </h2>
            <p className="text-xl text-bronze-600 max-w-2xl mx-auto">
              Explore our portfolio of award-winning architectural designs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Commercial Excellence",
                category: "Commercial",
                year: "2024",
                image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
              },
              {
                title: "Residential Harmony",
                category: "Residential",
                year: "2024",
                image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
              },
              {
                title: "Urban Innovation",
                category: "Mixed Use",
                year: "2023",
                image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
              },
            ].map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bronze-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bodoni font-semibold text-bronze-700 mb-2">
                    {project.title}
                  </h3>
                  <div className="flex gap-2 mt-4">
                    <span className="px-3 py-1 bg-bronze-100 text-bronze-700 rounded-full text-sm">
                      {project.category}
                    </span>
                    <span className="px-3 py-1 bg-bronze-500 text-white rounded-full text-sm">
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
              className="inline-flex items-center gap-2 px-8 py-3 bg-bronze-500 text-white rounded-lg hover:bg-bronze-600 transition-all duration-300 font-medium shadow-md hover:shadow-lg"
            >
              View All Projects
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bodoni font-bold text-bronze-700 mb-4">
              Why Choose Us
            </h2>
            <p className="text-xl text-bronze-600 max-w-2xl mx-auto">
              Our commitment to excellence sets us apart
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              "Human-centric design focused on user experience",
              "Sustainable and eco-friendly solutions",
              "13 years of proven expertise",
              "Dedicated team of 9 professionals",
              "116+ successfully completed projects",
              "Comprehensive design documentation",
              "3D visualizations and renderings",
              "End-to-end project supervision",
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                viewport={{ once: true }}
                className="flex items-start gap-4"
              >
                <CheckCircle className="text-bronze-500 flex-shrink-0 mt-1" size={24} />
                <span className="text-lg text-bronze-700">{feature}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-bronze-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bodoni font-bold mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl mb-8 text-bronze-100">
              Let's collaborate to bring your architectural vision to life. Contact us today for a
              free consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="px-8 py-4 bg-white text-bronze-700 rounded-lg hover:bg-bronze-50 transition-all duration-300 font-medium shadow-lg"
              >
                Schedule Consultation
              </Link>
              <a
                href="tel:+911144784319"
                className="px-8 py-4 border-2 border-white text-white hover:bg-white hover:text-bronze-700 transition-all duration-300 rounded-lg font-medium"
              >
                Call Now
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

// Service Card Component with Canvas Reveal
function ServiceCard({
  title,
  description,
  colors,
}: {
  title: string;
  description: string;
  colors: number[][];
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="border-2 border-bronze-300 group/canvas-card flex items-center justify-center max-w-sm w-full mx-auto p-6 relative h-80 rounded-lg overflow-hidden bg-white hover:border-bronze-500 transition-colors duration-300"
    >
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="h-full w-full absolute inset-0"
          >
            <CanvasRevealEffect
              animationSpeed={3}
              containerClassName="bg-bronze-900"
              colors={colors}
              dotSize={2}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-20 text-center">
        <h3 className="text-2xl font-bodoni font-semibold text-bronze-700 group-hover/canvas-card:text-white transition duration-200 mb-4">
          {title}
        </h3>
        <p className="text-bronze-600 group-hover/canvas-card:text-bronze-100 transition duration-200">
          {description}
        </p>
      </div>
    </div>
  );
}
