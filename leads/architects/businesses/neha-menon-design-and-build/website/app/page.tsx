"use client";
import Link from "next/link";
import { Vortex } from "@/components/ui/vortex";
import { motion } from "framer-motion";
import { ArrowRight, Award, Users, Building2, Lightbulb } from "lucide-react";

export default function Home() {
  return (
    <>
      {/* Hero Section with Vortex */}
      <section className="relative h-screen w-full overflow-hidden">
        <Vortex
          backgroundColor="#1a0a0d"
          rangeY={800}
          particleCount={500}
          baseHue={348}
          className="flex items-center flex-col justify-center px-4 md:px-10 py-4 w-full h-full"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-5xl mx-auto"
          >
            <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6">
              Neha Menon <span className="text-crimson">Design & Build</span>
            </h1>
            <p className="font-heading text-2xl md:text-3xl text-gray-300 mb-8">
              Spaces That Tell Stories
            </p>
            <p className="font-body text-lg md:text-xl text-gray-400 mb-12 max-w-3xl mx-auto">
              With 9 years of architectural excellence in Pitampura, we transform visions into iconic structures.
              Specializing in Interior Architecture, Sustainable Architecture, and Heritage Conservation.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="group font-body px-8 py-4 bg-crimson hover:bg-crimson-700 text-white rounded-md transition-all duration-200 flex items-center gap-2"
              >
                Start Your Project
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
              </Link>
              <Link
                href="/portfolio"
                className="font-body px-8 py-4 border-2 border-crimson text-crimson hover:bg-crimson hover:text-white rounded-md transition-all duration-200"
              >
                View Portfolio
              </Link>
            </div>
          </motion.div>
        </Vortex>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-dark-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">
              Why <span className="text-crimson">Neha Menon Design & Build</span>?
            </h2>
            <p className="font-body text-xl text-gray-400 max-w-3xl mx-auto">
              Excellence backed by experience, innovation, and dedication
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Building2,
                title: "9+ Years Experience",
                description: "Proven track record with 38+ successful projects across Pitampura and beyond.",
              },
              {
                icon: Award,
                title: "Award-Winning Design",
                description: "Recognized with 4 industry awards for design excellence and innovation.",
              },
              {
                icon: Users,
                title: "Expert Team",
                description: "13 dedicated professionals including 7 licensed architects working on your project.",
              },
              {
                icon: Lightbulb,
                title: "Client-Centric Approach",
                description: "Timeless architecture rooted in contextual sensitivity.",
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-dark-950 border border-crimson/20 rounded-lg p-6 hover:border-crimson/50 transition-colors duration-300"
              >
                <feature.icon className="text-crimson mb-4" size={40} />
                <h3 className="font-heading text-2xl font-semibold text-white mb-3">
                  {feature.title}
                </h3>
                <p className="font-body text-gray-400">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24 bg-dark-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">
              What We <span className="text-crimson">Do</span>
            </h2>
            <p className="font-body text-xl text-gray-400 max-w-3xl mx-auto">
              Comprehensive architectural services tailored to your needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Interior Architecture",
                description:
                  "Professional interior architecture services delivered with expertise and attention to detail.",
              },
              {
                title: "Sustainable Architecture",
                description:
                  "Build responsibly with green design principles that reduce environmental impact while maximizing efficiency.",
              },
              {
                title: "Heritage Conservation",
                description:
                  "Preserve architectural heritage while adapting historic structures for contemporary use and relevance.",
              },
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-dark-900 border border-crimson/20 rounded-lg p-8 hover:border-crimson/50 transition-all duration-300 hover:transform hover:-translate-y-2"
              >
                <h3 className="font-heading text-2xl font-semibold text-white mb-4">
                  {service.title}
                </h3>
                <p className="font-body text-gray-400 mb-6">{service.description}</p>
                <Link
                  href="/services"
                  className="font-body text-crimson hover:text-crimson-400 inline-flex items-center gap-2 group"
                >
                  Learn More
                  <ArrowRight className="group-hover:translate-x-1 transition-transform" size={18} />
                </Link>
              </motion.div>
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
              className="inline-block font-body px-8 py-4 border-2 border-crimson text-crimson hover:bg-crimson hover:text-white rounded-md transition-all duration-200"
            >
              Explore All Services
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-24 bg-dark-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-12">
              What Our <span className="text-crimson">Clients Say</span>
            </h2>
            <div className="bg-dark-950 border border-crimson/20 rounded-lg p-8 md:p-12">
              <p className="font-body text-xl md:text-2xl text-gray-300 italic mb-8">
                "Working with Neha Menon Design & Build was an exceptional experience. Their attention to detail
                and understanding of our vision resulted in a space that exceeded our expectations."
              </p>
              <div className="border-t border-crimson/20 pt-6">
                <p className="font-heading text-lg font-semibold text-white">Satisfied Client</p>
                <p className="font-body text-gray-400">Residential Project, Pitampura</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-crimson via-crimson-700 to-scarlet">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="font-body text-xl text-white/90 mb-8">
              Let's discuss your vision and bring it to life with exceptional architecture.
            </p>
            <Link
              href="/contact"
              className="inline-block font-body px-8 py-4 bg-white text-crimson hover:bg-gray-100 rounded-md transition-all duration-200 font-semibold"
            >
              Schedule a Consultation
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
