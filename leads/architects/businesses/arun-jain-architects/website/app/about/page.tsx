"use client";

import { motion } from "framer-motion";
import { Award, Users, Target, CheckCircle2 } from "lucide-react";

export default function AboutPage() {
  return (
    <main className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 text-white">
              About <span className="text-primary">Us</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto font-sans">
              Arun Jain Architects was founded with a singular vision: to create architecture
              that transcends the ordinary and enriches lives
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-display font-bold mb-6 text-white">Our Story</h2>
              <p className="text-gray-400 mb-4 font-sans leading-relaxed">
                Based in Okhla, we have spent 20 years transforming our vision into reality
                through thoughtful design and meticulous execution. Our approach combines
                traditional architectural principles with modern sustainable practices.
              </p>
              <p className="text-gray-400 mb-6 font-sans leading-relaxed">
                Sustainable design that respects environment and culture is at the heart of
                everything we do. We believe that great architecture should not only be
                beautiful but also responsible and enduring.
              </p>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <CheckCircle2 className="text-primary flex-shrink-0" size={24} />
                  <span className="text-gray-300 font-sans">Award-winning designs</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle2 className="text-primary flex-shrink-0" size={24} />
                  <span className="text-gray-300 font-sans">Sustainable approach</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle2 className="text-primary flex-shrink-0" size={24} />
                  <span className="text-gray-300 font-sans">Client-focused methodology</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square bg-gradient-to-br from-primary/20 to-gray-800 rounded-lg"></div>
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#DC143C10_1px,transparent_1px),linear-gradient(to_bottom,#DC143C10_1px,transparent_1px)] bg-[size:2rem_2rem]"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Credentials Section */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl font-display font-bold mb-12 text-center text-white"
          >
            Our Credentials
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Award,
                value: "64+",
                label: "Completed Projects",
                description: "Successfully delivered across various sectors",
              },
              {
                icon: Users,
                value: "13",
                label: "Professional Team",
                description: "Experienced architects and designers",
              },
              {
                icon: Target,
                value: "20",
                label: "Years of Experience",
                description: "Two decades of architectural excellence",
              },
            ].map((credential, index) => (
              <motion.div
                key={credential.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center group"
              >
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 border-2 border-primary/30 group-hover:border-primary transition-all duration-300 mb-6">
                  <credential.icon className="text-primary" size={32} />
                </div>
                <div className="text-5xl font-display font-bold text-white mb-2">
                  {credential.value}
                </div>
                <h3 className="text-xl font-display font-semibold text-white mb-2">
                  {credential.label}
                </h3>
                <p className="text-gray-400 font-sans">{credential.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-display font-bold mb-4 text-white">Our Values</h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto font-sans">
              The principles that guide our architectural practice
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: "Sustainability",
                description:
                  "We prioritize environmentally responsible design that minimizes ecological impact while maximizing efficiency and beauty.",
              },
              {
                title: "Innovation",
                description:
                  "Embracing cutting-edge technologies and methodologies to deliver forward-thinking architectural solutions.",
              },
              {
                title: "Excellence",
                description:
                  "Unwavering commitment to quality in every aspect of our work, from initial concept to final execution.",
              },
              {
                title: "Collaboration",
                description:
                  "Working closely with clients, consultants, and contractors to ensure successful project outcomes.",
              },
            ].map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gray-900 border border-primary/20 rounded-lg p-8 hover:border-primary/50 transition-all duration-300"
              >
                <h3 className="text-2xl font-display font-semibold text-white mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-400 font-sans leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
