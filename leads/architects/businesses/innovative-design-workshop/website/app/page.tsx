"use client";

import Link from "next/link";
import { Vortex } from "@/components/ui/vortex";
import { ArrowRight, Award, Users, Building2, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const services = [
    {
      title: "Landscape Architecture",
      description:
        "Design outdoor spaces that harmonize with architecture and enhance the natural environment.",
    },
    {
      title: "Urban Planning",
      description:
        "Shape communities through strategic urban design that promotes livability, connectivity, and sustainable growth.",
    },
    {
      title: "Sustainable Architecture",
      description:
        "Build responsibly with green design principles that reduce environmental impact while maximizing efficiency.",
    },
    {
      title: "Commercial Spaces",
      description:
        "Create dynamic commercial environments that inspire productivity and reflect corporate values.",
    },
  ];

  const stats = [
    { icon: Building2, value: "141+", label: "Projects Completed" },
    { icon: Users, value: "7", label: "Expert Team Members" },
    { icon: Award, value: "5", label: "Industry Awards" },
    { icon: CheckCircle2, value: "431,787", label: "Sq.ft Designed" },
  ];

  return (
    <div className="bg-dark">
      {/* Hero Section with Vortex */}
      <section className="relative h-screen w-full overflow-hidden">
        <Vortex
          backgroundColor="#1a1a2e"
          rangeY={800}
          particleCount={500}
          baseHue={240}
          className="flex items-center flex-col justify-center px-2 md:px-10 py-4 w-full h-full"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center space-y-6 max-w-4xl mx-auto"
          >
            <h1 className="text-4xl md:text-7xl font-alegreya font-bold text-primary">
              Innovative Design Workshop
            </h1>
            <p className="text-xl md:text-3xl text-primary-light font-alegreya">
              Spaces That Tell Stories
            </p>
            <p className="text-base md:text-xl text-primary-light/80 font-alegreyaSans max-w-2xl mx-auto">
              With 10 years of architectural excellence in Hauz Khas, we
              transform visions into iconic structures that inspire, function
              flawlessly, and stand the test of time.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
              <Link
                href="/contact"
                className="px-8 py-4 bg-secondary hover:bg-secondary-dark transition duration-200 rounded-lg text-white font-alegreyaSans font-semibold shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                Start Your Project
              </Link>
              <Link
                href="/portfolio"
                className="px-8 py-4 border-2 border-primary text-primary hover:bg-primary hover:text-dark transition duration-200 rounded-lg font-alegreyaSans font-semibold"
              >
                View Portfolio
              </Link>
            </div>
          </motion.div>
        </Vortex>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-dark-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <stat.icon className="w-12 h-12 text-secondary mx-auto mb-4" />
                <div className="text-4xl font-alegreya font-bold text-primary mb-2">
                  {stat.value}
                </div>
                <div className="text-primary-light font-alegreyaSans">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-alegreya font-bold text-primary mb-4">
              What We Do
            </h2>
            <p className="text-xl text-primary-light font-alegreyaSans max-w-2xl mx-auto">
              Comprehensive architectural services tailored to your needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-dark-light border border-primary/20 rounded-lg p-8 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10"
              >
                <h3 className="text-2xl font-alegreya font-bold text-primary mb-4">
                  {service.title}
                </h3>
                <p className="text-primary-light font-alegreyaSans mb-6">
                  {service.description}
                </p>
                <Link
                  href="/services"
                  className="inline-flex items-center text-secondary hover:text-secondary-light transition-colors font-alegreyaSans font-semibold"
                >
                  Learn More <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center px-8 py-4 bg-primary text-dark hover:bg-primary-dark transition duration-200 rounded-lg font-alegreyaSans font-semibold"
            >
              Explore All Services <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-dark-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-alegreya font-bold text-primary mb-4">
              Why Innovative Design Workshop?
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "10+ Years Experience",
                description:
                  "Proven track record with 141+ successful projects across Hauz Khas and beyond.",
              },
              {
                title: "Award-Winning Design",
                description:
                  "Recognized with 5 industry awards for design excellence and innovation.",
              },
              {
                title: "Expert Team",
                description:
                  "7 dedicated professionals including licensed architects working on your project.",
              },
              {
                title: "Client-Centric Approach",
                description:
                  "Timeless architecture rooted in contextual sensitivity and your unique vision.",
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8 text-secondary" />
                </div>
                <h3 className="text-xl font-alegreya font-bold text-primary mb-3">
                  {item.title}
                </h3>
                <p className="text-primary-light font-alegreyaSans text-sm">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-20 bg-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-4xl md:text-5xl font-alegreya font-bold text-primary mb-12">
              What Our Clients Say
            </h2>
            <div className="bg-dark-light border border-primary/20 rounded-lg p-12">
              <svg
                className="w-12 h-12 text-secondary mx-auto mb-6"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
              <p className="text-xl md:text-2xl text-primary-light font-alegreyaSans italic mb-6">
                Working with Innovative Design Workshop was an exceptional
                experience. Their attention to detail and understanding of our
                vision resulted in a space that exceeded our expectations.
              </p>
              <div className="border-t border-primary/20 pt-6">
                <p className="text-primary font-alegreya font-semibold text-lg">
                  Satisfied Client
                </p>
                <p className="text-primary-light font-alegreyaSans text-sm">
                  Residential Project, Hauz Khas
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-secondary to-secondary-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-alegreya font-bold text-white mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-white/90 font-alegreyaSans mb-8">
              Let&apos;s discuss your vision and bring it to life with
              exceptional architecture.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center px-8 py-4 bg-white text-secondary hover:bg-primary-light transition duration-200 rounded-lg font-alegreyaSans font-semibold shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              Schedule a Consultation <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
