"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Target, Award, Users, Lightbulb } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export default function AboutPage() {
  const values = [
    {
      icon: Target,
      title: "User-Centric Design",
      description: "Every project begins with understanding the needs and aspirations of those who will inhabit the space.",
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "We blend cutting-edge technology with timeless design principles to create spaces that inspire.",
    },
    {
      icon: Award,
      title: "Excellence",
      description: "Commitment to quality craftsmanship and attention to detail in every aspect of our work.",
    },
    {
      icon: Users,
      title: "Collaboration",
      description: "Working closely with clients, contractors, and communities to bring visions to life.",
    },
  ];

  const credentials = [
    { label: "Completed Projects", value: "92+" },
    { label: "Professional Team", value: "3 Members" },
    { label: "Years of Experience", value: "9 Years" },
    { label: "Client Satisfaction", value: "100%" },
  ];

  return (
    <>
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-slate-900 mb-6">
              About{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-primary-800">
                Our Story
              </span>
            </h1>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Creating architectural excellence through human-centric design and innovative thinking
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="font-serif text-4xl font-bold text-slate-900 mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  Arjun Pillai Architectural Services was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Janakpuri, we have spent 9 years transforming this vision into reality through thoughtful design and meticulous execution.
                </p>
                <p>
                  Our approach is rooted in human-centric design principles, where every project begins with a deep understanding of the people who will inhabit these spaces. We believe that great architecture should not only be visually striking but also functional, sustainable, and deeply connected to its context.
                </p>
                <p>
                  From healthcare facilities that promote healing, to educational spaces that inspire learning, to sustainable buildings that harmonize with nature – our portfolio reflects our commitment to creating meaningful spaces that stand the test of time.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl"
            >
              <Image
                src="/images/about-hero.png"
                alt="About Arjun Pillai Architectural Services"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Credentials Section */}
      <section className="py-20 bg-primary-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="font-serif text-4xl font-bold text-white text-center mb-16"
          >
            Our Credentials
          </motion.h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {credentials.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                  {item.value}
                </div>
                <div className="text-primary-100">{item.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-4xl font-bold text-slate-900 mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              The principles that guide our work and define our approach to architecture
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-slate-50 rounded-2xl p-8 hover:shadow-xl transition-shadow duration-300"
              >
                <value.icon className="w-12 h-12 text-primary-600 mb-4" />
                <h3 className="font-serif text-2xl font-bold text-slate-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-gradient-to-br from-slate-900 to-slate-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-4xl font-bold mb-6">
              Our Mission
            </h2>
            <p className="text-xl text-slate-300 leading-relaxed">
              To transform the built environment through innovative, sustainable, and human-centered architectural design. We strive to create spaces that not only meet the functional needs of today but also inspire the communities of tomorrow, leaving a positive legacy for future generations.
            </p>
          </motion.div>
        </div>
      </section>

      <Footer />
    </>
  );
}
