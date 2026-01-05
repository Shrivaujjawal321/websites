"use client";

import Link from "next/link";
import { Vortex } from "@/components/ui/vortex";
import { motion } from "framer-motion";
import { Award, Users, Building2, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section with Vortex */}
      <section className="h-screen">
        <Vortex
          backgroundColor="#800020"
          rangeY={800}
          particleCount={500}
          baseHue={345}
          className="flex items-center flex-col justify-center px-4 md:px-10 py-4 w-full h-full"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
              Hauz Khas Urban Designers
            </h1>
            <p className="font-body text-xl md:text-2xl text-white/90 mb-4">
              Shaping Spaces, Shaping Lives
            </p>
            <p className="font-body text-base md:text-lg text-white/80 max-w-2xl mx-auto mb-8">
              With 22 years of architectural excellence in Defence Colony, we transform visions into iconic structures. Specializing in Residential Design, Landscape Architecture, and Educational Spaces.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="px-8 py-4 bg-light text-burgundy-900 font-semibold rounded-lg hover:bg-light-hover transition duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                Start Your Project
              </Link>
              <Link
                href="/portfolio"
                className="px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition duration-300"
              >
                View Portfolio
              </Link>
            </div>
          </motion.div>
        </Vortex>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-light">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-burgundy-900 mb-4">
              What We Do
            </h2>
            <p className="font-body text-lg text-burgundy-800/80 max-w-2xl mx-auto">
              Comprehensive architectural services tailored to your needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Residential Design",
                description: "Transform your living spaces with thoughtful residential architecture that balances aesthetics, functionality, and your unique lifestyle needs.",
                icon: Building2,
              },
              {
                title: "Landscape Architecture",
                description: "Design outdoor spaces that harmonize with architecture and enhance the natural environment.",
                icon: Building2,
              },
              {
                title: "Educational Spaces",
                description: "Professional educational spaces services delivered with expertise and attention to detail.",
                icon: Building2,
              },
            ].map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <service.icon className="w-12 h-12 text-burgundy-900 mb-4" />
                <h3 className="font-heading text-2xl font-bold text-burgundy-900 mb-4">
                  {service.title}
                </h3>
                <p className="font-body text-burgundy-800/80 mb-6">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              href="/services"
              className="inline-flex items-center font-body text-burgundy-900 font-semibold hover:text-maroon transition-colors"
            >
              Explore All Services
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-burgundy-900 mb-4">
              Why Hauz Khas Urban Designers?
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "22+ Years Experience",
                description: "Proven track record with 101+ successful projects across Defence Colony and beyond.",
                icon: Award,
              },
              {
                title: "Award-Winning Design",
                description: "Recognized with industry awards for design excellence and innovation.",
                icon: Award,
              },
              {
                title: "Expert Team",
                description: "4 dedicated professionals including 2 licensed architects working on your project.",
                icon: Users,
              },
              {
                title: "Client-Centric Approach",
                description: "Human-centric design focused on user experience",
                icon: Building2,
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-burgundy-900 text-white rounded-full mb-4">
                  <item.icon className="w-8 h-8" />
                </div>
                <h3 className="font-heading text-xl font-bold text-burgundy-900 mb-2">
                  {item.title}
                </h3>
                <p className="font-body text-burgundy-800/80">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-burgundy-900 text-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-3xl md:text-5xl font-bold mb-4">
              Ready to Start Your Project?
            </h2>
            <p className="font-body text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Let&apos;s discuss your vision and bring it to life with exceptional architecture.
            </p>
            <Link
              href="/contact"
              className="inline-block px-8 py-4 bg-light text-burgundy-900 font-semibold rounded-lg hover:bg-light-hover transition duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              Schedule a Consultation
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
