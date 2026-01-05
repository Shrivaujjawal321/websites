"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Award, Target, Eye, Users } from "lucide-react";

export default function About() {
  const values = [
    {
      icon: Target,
      title: "Innovation",
      description: "Pushing boundaries with cutting-edge architectural solutions",
    },
    {
      icon: Eye,
      title: "Sustainability",
      description: "Committed to green building practices and eco-friendly design",
    },
    {
      icon: Users,
      title: "Collaboration",
      description: "Working closely with clients to realize their vision",
    },
    {
      icon: Award,
      title: "Excellence",
      description: "Delivering award-winning designs that stand the test of time",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[50vh] bg-gradient-to-br from-terracotta-600 to-clay-700">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative z-10 container mx-auto px-4 h-full flex items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl text-white"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-4">About Us</h1>
            <p className="text-xl md:text-2xl opacity-90">
              Crafting architectural excellence since 2000
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl font-bold mb-6 text-terracotta-900">Our Story</h2>
              <p className="text-lg text-clay-700 mb-4">
                Established in 2000, Connaught Place Architect & Associates has been at the forefront of sustainable green architecture design in India. With over 25 years of experience, we've transformed countless spaces into functional works of art.
              </p>
              <p className="text-lg text-clay-700 mb-4">
                Our firm specializes in educational spaces, healthcare architecture, and hospitality design. We believe that great architecture should not only be aesthetically pleasing but also environmentally responsible and functionally superior.
              </p>
              <p className="text-lg text-clay-700">
                Today, we're proud to have completed over 150 projects across India, earning numerous awards and the trust of our clients who value innovation, quality, and sustainability.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl"
            >
              <Image
                src="/images/about-hero.png"
                alt="About Us"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>

          {/* Values Section */}
          <div className="mb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl font-bold mb-4 text-terracotta-900">Our Values</h2>
              <p className="text-lg text-clay-700 max-w-2xl mx-auto">
                The principles that guide everything we do
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="text-center p-6 bg-gradient-to-br from-terracotta-50 to-clay-50 rounded-xl border border-terracotta-200"
                  >
                    <div className="w-16 h-16 rounded-full bg-terracotta-600 text-white flex items-center justify-center mx-auto mb-4">
                      <Icon size={32} />
                    </div>
                    <h3 className="text-xl font-semibold mb-2 text-terracotta-900">
                      {value.title}
                    </h3>
                    <p className="text-clay-700">{value.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Mission & Vision */}
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="p-8 bg-gradient-to-br from-terracotta-600 to-clay-700 text-white rounded-2xl"
            >
              <h3 className="text-3xl font-bold mb-4">Our Mission</h3>
              <p className="text-lg opacity-90">
                To create sustainable, innovative, and beautiful architectural solutions that enhance the quality of life while respecting the environment and cultural context.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="p-8 bg-gradient-to-br from-clay-600 to-terracotta-700 text-white rounded-2xl"
            >
              <h3 className="text-3xl font-bold mb-4">Our Vision</h3>
              <p className="text-lg opacity-90">
                To be recognized as India's leading architectural firm, setting new standards in sustainable design and contributing to a greener, more beautiful built environment.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
