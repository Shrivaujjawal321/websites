"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Award, Users, TrendingUp, Heart, Target, Zap } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const credentials = [
  { icon: TrendingUp, value: "65+", label: "Completed Projects" },
  { icon: Users, value: "11", label: "Professional Team Members" },
  { icon: Award, value: "25", label: "Years of Experience" },
];

const values = [
  {
    icon: Heart,
    title: "Contextual Sensitivity",
    description: "Every design respects and responds to its unique cultural, environmental, and social context.",
  },
  {
    icon: Target,
    title: "Timeless Excellence",
    description: "We create architecture that stands the test of time, both aesthetically and functionally.",
  },
  {
    icon: Zap,
    title: "Innovation & Tradition",
    description: "Blending cutting-edge design thinking with respect for architectural heritage and tradition.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-carmine-50 via-white to-carmine-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-carmine-900 mb-6">
              About Our Studio
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 font-sans max-w-3xl mx-auto">
              Crafting architectural excellence through timeless design and contextual sensitivity
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-carmine-900 mb-6">
                Our Story
              </h2>
              <div className="space-y-6 text-gray-700 font-sans text-lg">
                <p>
                  Pooja Arora Planning Studio was founded with a singular vision: to create architecture
                  that transcends the ordinary and enriches lives. Based in the heart of Chanakyapuri,
                  we have spent 25 years transforming this vision into reality through thoughtful design
                  and meticulous execution.
                </p>
                <p>
                  Our approach is rooted in the belief that great architecture emerges from a deep
                  understanding of context—cultural, environmental, and social. We don't impose
                  preconceived notions; instead, we listen, observe, and respond with designs that
                  feel both timeless and contemporary.
                </p>
                <p>
                  From heritage conservation projects that honor our architectural past to cutting-edge
                  healthcare facilities that shape the future of healing environments, our diverse
                  portfolio reflects our commitment to excellence across all architectural typologies.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&h=800&fit=crop"
                  alt="Pooja Arora Planning Studio Office"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-carmine-800 text-white p-8 rounded-xl shadow-xl max-w-xs">
                <div className="text-5xl font-serif font-bold mb-2">25+</div>
                <div className="text-carmine-100 font-sans">Years of Architectural Excellence</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-20 bg-gradient-to-br from-carmine-800 via-carmine-900 to-carmine-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">
              Our Credentials
            </h2>
            <p className="text-xl text-carmine-100 font-sans max-w-2xl mx-auto">
              A track record of excellence and client satisfaction
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {credentials.map((credential, index) => {
              const Icon = credential.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Icon className="w-10 h-10 text-carmine-300" />
                  </div>
                  <div className="text-5xl md:text-6xl font-serif font-bold mb-3">
                    {credential.value}
                  </div>
                  <div className="text-xl text-carmine-100 font-sans">
                    {credential.label}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-carmine-900 mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600 font-sans max-w-2xl mx-auto">
              The principles that guide every project we undertake
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="bg-gradient-to-br from-carmine-50 to-white p-8 rounded-2xl border border-carmine-100 hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="w-16 h-16 bg-carmine-800 rounded-full flex items-center justify-center mb-6">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-carmine-900 mb-4">
                    {value.title}
                  </h3>
                  <p className="text-gray-700 font-sans leading-relaxed">
                    {value.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-20 bg-gradient-to-br from-carmine-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <blockquote className="text-3xl md:text-4xl font-serif font-bold text-carmine-900 mb-8 italic leading-relaxed">
              "Timeless architecture rooted in contextual sensitivity"
            </blockquote>
            <p className="text-xl text-gray-700 font-sans mb-12">
              This philosophy drives everything we do—from our initial site analysis to the final
              construction detail. We believe that great architecture doesn't shout; it converses
              with its surroundings, its users, and its purpose.
            </p>
            <Link
              href="/contact"
              className="inline-block bg-carmine-800 text-white px-8 py-4 rounded-full hover:bg-carmine-900 transition-all duration-300 font-sans font-semibold shadow-xl"
            >
              Work With Us
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
