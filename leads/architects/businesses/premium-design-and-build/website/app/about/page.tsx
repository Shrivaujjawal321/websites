"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Vortex } from "@/components/ui/vortex";
import { CheckCircle2, Users, Award, TrendingUp } from "lucide-react";

const credentials = [
  { label: "Completed Projects", value: "25+", icon: Award },
  { label: "Professional Team Members", value: "11", icon: Users },
  { label: "Years of Experience", value: "18", icon: TrendingUp },
];

const values = [
  {
    title: "Contextual Sensitivity",
    description:
      "Every project is deeply rooted in its context, respecting the surrounding environment and cultural heritage.",
  },
  {
    title: "Timeless Design",
    description:
      "We create architecture that transcends trends, remaining relevant and beautiful for generations.",
  },
  {
    title: "Attention to Detail",
    description:
      "Meticulous execution and craftsmanship in every aspect of our work.",
  },
  {
    title: "Client-Centric Approach",
    description:
      "Your vision guides our process. We listen, collaborate, and deliver beyond expectations.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-white pt-20">
      {/* Hero Section with Vortex */}
      <section className="relative h-[60vh] overflow-hidden">
        <Vortex
          backgroundColor="#2E3832"
          rangeY={800}
          particleCount={500}
          baseHue={140}
          className="flex items-center flex-col justify-center px-6 py-4 w-full h-full"
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-heading font-bold text-white text-center mb-6"
          >
            About Premium Design & Build
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-feldgrau-100 text-center max-w-2xl"
          >
            18 Years of Architectural Excellence in Chanakyapuri
          </motion.p>
        </Vortex>
      </section>

      {/* Our Story Section */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-heading font-bold text-feldgrau-800 mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-lg text-feldgrau-700">
                <p>
                  Premium Design & Build was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Chanakyapuri, we have spent 18 years transforming this vision into reality through thoughtful design and meticulous execution.
                </p>
                <p>
                  Our philosophy centers on timeless architecture rooted in contextual sensitivity. We believe that great design emerges from understanding the unique needs of each client, the characteristics of each site, and the cultural context of each community.
                </p>
                <p>
                  With every project, we strive to create spaces that inspire, function flawlessly, and stand the test of time.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative h-96 rounded-lg overflow-hidden shadow-xl"
            >
              <Image
                src="/images/about-hero.png"
                alt="Premium Design & Build Office"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Credentials Section */}
      <section className="py-16 bg-feldgrau-50">
        <div className="mx-auto max-w-7xl px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-3xl font-heading font-bold text-feldgrau-800 text-center mb-12"
          >
            Our Credentials
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {credentials.map((credential, index) => {
              const Icon = credential.icon;
              return (
                <motion.div
                  key={credential.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white border border-feldgrau-200 rounded-lg p-8 text-center hover:shadow-lg transition-shadow duration-300"
                >
                  <Icon className="h-12 w-12 mx-auto mb-4 text-feldgrau-600" />
                  <div className="text-4xl font-heading font-bold text-feldgrau-800 mb-2">
                    {credential.value}
                  </div>
                  <div className="text-feldgrau-600">{credential.label}</div>
                </motion.div>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mt-12 text-center"
          >
            <div className="inline-flex items-center gap-2 text-feldgrau-700 bg-white border border-feldgrau-300 rounded-lg px-6 py-3">
              <CheckCircle2 className="h-5 w-5 text-feldgrau-600" />
              <span className="font-semibold">Member of IIID</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-feldgrau-800 mb-4">
              Our Values
            </h2>
            <p className="text-xl text-feldgrau-600 max-w-2xl mx-auto">
              The principles that guide every project we undertake
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-feldgrau-50 border-l-4 border-feldgrau-500 p-8 rounded-lg"
              >
                <h3 className="text-2xl font-heading font-bold text-feldgrau-800 mb-4">
                  {value.title}
                </h3>
                <p className="text-feldgrau-700">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-feldgrau-800 text-white">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
              Our Expert Team
            </h2>
            <p className="text-xl text-feldgrau-200 mb-8">
              11 dedicated professionals including 4 licensed architects working collaboratively on your project. Our team brings together diverse expertise in interior architecture, healthcare design, and hospitality spaces.
            </p>
            <p className="text-lg text-feldgrau-300">
              With decades of combined experience, we deliver excellence in every aspect of architectural design and execution.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
