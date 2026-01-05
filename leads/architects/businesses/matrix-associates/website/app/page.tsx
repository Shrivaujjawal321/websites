"use client";

import { Vortex } from "@/components/ui/vortex";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Award, Users, Briefcase, TrendingUp } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section with Vortex */}
      <section className="relative h-screen w-full overflow-hidden">
        <Vortex
          backgroundColor="#1e1b4b"
          rangeY={800}
          particleCount={500}
          baseHue={270}
          className="flex items-center flex-col justify-center px-4 md:px-10 py-4 w-full h-full"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-5xl"
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6">
              Matrix Associates
            </h1>
            <p className="text-xl md:text-2xl lg:text-3xl text-indigo-200 mb-8 font-questrial">
              Transforming Spaces with Traditional and Modern Elements
            </p>
            <p className="text-lg md:text-xl text-indigo-300 mb-10 max-w-3xl mx-auto">
              23 years of architectural excellence in creating spaces that blend functionality with aesthetic appeal
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center">
              <Link
                href="/portfolio"
                className="px-8 py-4 bg-indigo text-white rounded-lg hover:bg-indigo-700 transition-all duration-300 font-questrial text-lg shadow-lg hover:shadow-xl flex items-center gap-2 group"
              >
                View Our Projects
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
              </Link>
              <Link
                href="/contact"
                className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white rounded-lg hover:bg-white/20 transition-all duration-300 font-questrial text-lg border border-white/30"
              >
                Get in Touch
              </Link>
            </div>
          </motion.div>
        </Vortex>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-indigo">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <div className="flex justify-center mb-4">
                <Briefcase className="text-white" size={40} />
              </div>
              <div className="text-5xl font-bold text-white mb-2">65+</div>
              <div className="text-indigo-200 font-questrial">Completed Projects</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-center"
            >
              <div className="flex justify-center mb-4">
                <TrendingUp className="text-white" size={40} />
              </div>
              <div className="text-5xl font-bold text-white mb-2">23</div>
              <div className="text-indigo-200 font-questrial">Years Experience</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-center"
            >
              <div className="flex justify-center mb-4">
                <Users className="text-white" size={40} />
              </div>
              <div className="text-5xl font-bold text-white mb-2">6</div>
              <div className="text-indigo-200 font-questrial">Team Members</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-center"
            >
              <div className="flex justify-center mb-4">
                <Award className="text-white" size={40} />
              </div>
              <div className="text-5xl font-bold text-white mb-2">95%</div>
              <div className="text-indigo-200 font-questrial">Client Satisfaction</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-4xl md:text-5xl font-bold text-indigo-950 mb-6"
            >
              Architecture That Tells Your Story
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-lg text-indigo-800 mb-8 leading-relaxed"
            >
              Based in Greater Kailash, Delhi NCR, Matrix Associates has spent over two decades transforming visions into reality through thoughtful design and meticulous execution. We specialize in creating spaces that are not just visually stunning, but also deeply functional and sustainable.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-6 py-3 bg-indigo text-white rounded-lg hover:bg-indigo-700 transition-all duration-300 group"
              >
                Learn More About Us
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-indigo-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-indigo-950 mb-4">
              Our Services
            </h2>
            <p className="text-lg text-indigo-800 max-w-2xl mx-auto">
              Comprehensive architectural solutions tailored to your unique vision
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {[
              { title: "Interior Architecture", desc: "Innovative interior solutions that maximize space and functionality" },
              { title: "Hospitality Design", desc: "Creating memorable experiences through exceptional hospitality spaces" },
              { title: "Heritage Conservation", desc: "Preserving history while adapting spaces for modern use" },
              { title: "Residential Design", desc: "Custom homes that reflect your lifestyle and aspirations" },
            ].map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <h3 className="text-xl font-bold text-indigo-950 mb-3">
                  {service.title}
                </h3>
                <p className="text-indigo-700">
                  {service.desc}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-6 py-3 bg-indigo text-white rounded-lg hover:bg-indigo-700 transition-all duration-300 group"
            >
              View All Services
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-indigo-950 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Ready to Start Your Project?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-xl text-indigo-200 mb-8 max-w-2xl mx-auto"
          >
            Let's collaborate to bring your architectural vision to life. Contact us today for a free consultation.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-indigo-950 rounded-lg hover:bg-indigo-100 transition-all duration-300 group"
            >
              Schedule Consultation
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </Link>
            <a
              href="tel:+911140841124"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 backdrop-blur-sm text-white rounded-lg hover:bg-white/20 transition-all duration-300 border border-white/30"
            >
              Call Now
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
