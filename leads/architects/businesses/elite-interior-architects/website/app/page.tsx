"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CanvasRevealEffect } from "@/components/ui/canvas-reveal-effect";
import { Building2, Users, Award, Clock } from "lucide-react";

export default function Home() {
  return (
    <div className="pt-16">
      {/* Hero Section with Canvas Reveal */}
      <section className="relative h-screen w-full overflow-hidden bg-prussian">
        <div className="absolute inset-0">
          <CanvasRevealEffect
            animationSpeed={3}
            containerClassName="bg-prussian"
            colors={[
              [0, 49, 83],
              [26, 82, 118],
              [232, 244, 248],
            ]}
            dotSize={3}
            showGradient={true}
          />
        </div>

        <div className="relative z-10 h-full flex items-center justify-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-heading text-5xl md:text-7xl font-bold text-light mb-6"
            >
              Elite Interior Architects
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="font-heading text-2xl md:text-3xl text-light/90 mb-4"
            >
              Where Vision Meets Structure
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="font-body text-lg md:text-xl text-light/80 max-w-3xl mx-auto mb-12"
            >
              With 19 years of architectural excellence in Punjabi Bagh, we transform visions into iconic structures.
              Specializing in Residential Design, Educational Spaces, and Healthcare Architecture.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link
                href="/contact"
                className="px-8 py-4 bg-light text-prussian font-body font-semibold rounded-lg hover:bg-light/90 transition-all duration-200 transform hover:scale-105"
              >
                Start Your Project
              </Link>
              <Link
                href="/portfolio"
                className="px-8 py-4 bg-transparent border-2 border-light text-light font-body font-semibold rounded-lg hover:bg-light/10 transition-all duration-200"
              >
                View Portfolio
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <Clock className="w-12 h-12 text-ocean" />
              </div>
              <div className="font-heading text-4xl font-bold text-prussian mb-2">19+</div>
              <div className="font-body text-prussian/70">Years Experience</div>
            </div>

            <div className="text-center">
              <div className="flex justify-center mb-4">
                <Building2 className="w-12 h-12 text-ocean" />
              </div>
              <div className="font-heading text-4xl font-bold text-prussian mb-2">44+</div>
              <div className="font-body text-prussian/70">Projects Completed</div>
            </div>

            <div className="text-center">
              <div className="flex justify-center mb-4">
                <Award className="w-12 h-12 text-ocean" />
              </div>
              <div className="font-heading text-4xl font-bold text-prussian mb-2">4</div>
              <div className="font-body text-prussian/70">Industry Awards</div>
            </div>

            <div className="text-center">
              <div className="flex justify-center mb-4">
                <Users className="w-12 h-12 text-ocean" />
              </div>
              <div className="font-heading text-4xl font-bold text-prussian mb-2">6</div>
              <div className="font-body text-prussian/70">Expert Professionals</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-prussian mb-4">
              What We Do
            </h2>
            <p className="font-body text-xl text-prussian/70 max-w-2xl mx-auto">
              Comprehensive architectural services tailored to your needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Residential Design",
                description: "Transform your living spaces with thoughtful residential architecture that balances aesthetics, functionality, and your unique lifestyle needs.",
              },
              {
                title: "Educational Spaces",
                description: "Professional educational spaces services delivered with expertise and attention to detail.",
              },
              {
                title: "Healthcare Architecture",
                description: "Professional healthcare architecture services delivered with expertise and attention to detail.",
              },
              {
                title: "Heritage Conservation",
                description: "Preserve architectural heritage while adapting historic structures for contemporary use and relevance.",
              },
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <h3 className="font-heading text-xl font-bold text-prussian mb-4">
                  {service.title}
                </h3>
                <p className="font-body text-prussian/70">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-block px-8 py-4 bg-prussian text-light font-body font-semibold rounded-lg hover:bg-ocean transition-colors duration-200"
            >
              Explore All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-prussian mb-4">
              Why Elite Interior Architects?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: "19+ Years Experience",
                description: "Proven track record with 44+ successful projects across Punjabi Bagh and beyond.",
              },
              {
                title: "Award-Winning Design",
                description: "Recognized with 4 industry awards for design excellence and innovation.",
              },
              {
                title: "Expert Team",
                description: "6 dedicated professionals including 3 licensed architects working on your project.",
              },
              {
                title: "Client-Centric Approach",
                description: "Timeless architecture rooted in contextual sensitivity.",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-light p-8 rounded-lg border-2 border-ocean/20"
              >
                <h3 className="font-heading text-2xl font-bold text-prussian mb-3">
                  {item.title}
                </h3>
                <p className="font-body text-prussian/70">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-prussian">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-light mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="font-body text-xl text-light/80 mb-12">
            Let's discuss your vision and bring it to life with exceptional architecture.
          </p>
          <Link
            href="/contact"
            className="inline-block px-8 py-4 bg-light text-prussian font-body font-semibold rounded-lg hover:bg-light/90 transition-all duration-200 transform hover:scale-105"
          >
            Schedule a Consultation
          </Link>
        </div>
      </section>
    </div>
  );
}
