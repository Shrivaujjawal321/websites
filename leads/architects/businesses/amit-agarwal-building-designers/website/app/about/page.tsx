"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Target, Users, Award, Lightbulb } from "lucide-react";

export default function About() {
  const values = [
    {
      icon: Target,
      title: "Excellence",
      description: "Uncompromising commitment to quality in every project we undertake.",
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "Pioneering sustainable design solutions for modern challenges.",
    },
    {
      icon: Users,
      title: "Collaboration",
      description: "Working closely with clients to transform visions into reality.",
    },
    {
      icon: Award,
      title: "Recognition",
      description: "40+ awards celebrating our architectural achievements.",
    },
  ];

  const credentials = [
    { number: "36+", label: "Completed Projects" },
    { number: "11", label: "Professional Team Members" },
    { number: "15", label: "Years of Experience" },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-neutral-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6">
              About <span className="text-emerald-400">Our Story</span>
            </h1>
            <p className="text-xl text-neutral-300">
              Crafting architectural excellence for over 15 years in Nehru Place, Delhi NCR
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-2 md:order-1"
            >
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-neutral-300 leading-relaxed">
                <p>
                  Amit Agarwal Building Designers was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Nehru Place, we have spent 15 years transforming this vision into reality through thoughtful design and meticulous execution.
                </p>
                <p>
                  Our approach combines sustainable practices with innovative design thinking, creating spaces that are not only beautiful but also environmentally responsible. We believe that great architecture should serve both people and planet.
                </p>
                <p className="text-emerald-400 font-semibold text-lg">
                  Innovative solutions for modern living challenges
                </p>
              </div>

              <div className="mt-8 pt-8 border-t border-neutral-800">
                <h3 className="text-2xl font-serif font-bold text-white mb-6">
                  Our Credentials
                </h3>
                <div className="grid grid-cols-3 gap-6">
                  {credentials.map((item, index) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="text-center"
                    >
                      <div className="text-3xl font-bold text-emerald-400 mb-2">
                        {item.number}
                      </div>
                      <div className="text-sm text-neutral-400">{item.label}</div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-1 md:order-2 relative h-[500px] rounded-2xl overflow-hidden"
            >
              <Image
                src="/images/about-hero.png"
                alt="About Amit Agarwal Building Designers"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-transparent to-transparent" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-neutral-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-neutral-400 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-8 bg-neutral-900 rounded-xl border border-neutral-800 hover:border-emerald-500/50 transition-all group"
              >
                <value.icon className="w-12 h-12 text-emerald-400 mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-bold text-white mb-3">{value.title}</h3>
                <p className="text-neutral-400 text-sm leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gradient-to-b from-neutral-900 to-emerald-950/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">
              Our Expert Team
            </h2>
            <p className="text-xl text-neutral-300 mb-8">
              A dedicated team of 11 professionals bringing together diverse expertise in architecture, sustainable design, and project management. Together, we create spaces that inspire and endure.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
