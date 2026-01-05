"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Building2, Users, Award, Target, Eye, Heart } from "lucide-react";

export default function About() {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 },
  };

  const stats = [
    {
      icon: Building2,
      value: "35+",
      label: "Completed Projects",
    },
    {
      icon: Users,
      value: "3",
      label: "Professional Team Members",
    },
    {
      icon: Award,
      value: "19",
      label: "Years of Experience",
    },
  ];

  const values = [
    {
      icon: Target,
      title: "Excellence",
      description:
        "We pursue excellence in every project, ensuring the highest standards of design and execution.",
    },
    {
      icon: Eye,
      title: "Innovation",
      description:
        "We embrace innovative solutions and contemporary design approaches to create unique spaces.",
    },
    {
      icon: Heart,
      title: "Client Focus",
      description:
        "Your vision is our priority. We work closely with clients to bring their dreams to life.",
    },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-stone-800 to-stone-900 text-white">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div {...fadeIn}>
            <h1 className="text-5xl md:text-7xl font-cormorant font-bold mb-6">
              About Blueprint Design Studio
            </h1>
            <p className="text-xl text-stone-300 font-karla max-w-2xl mx-auto">
              19 years of architectural excellence in Vasant Vihar, transforming
              visions into iconic structures
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 px-6 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="relative h-[500px] rounded-lg overflow-hidden shadow-2xl"
            >
              <Image
                src="/images/about-hero.png"
                alt="Blueprint Design Studio"
                fill
                className="object-cover"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h2 className="text-4xl md:text-5xl font-cormorant font-bold text-stone-900 mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-lg text-stone-700 font-karla leading-relaxed">
                <p>
                  Blueprint Design Studio was founded with a singular vision: to
                  create architecture that transcends the ordinary and enriches
                  lives. Based in Vasant Vihar, we have spent 19 years
                  transforming this vision into reality through thoughtful
                  design and meticulous execution.
                </p>
                <p>
                  Creating spaces that blend functionality with aesthetic
                  appeal, we specialize in Healthcare Architecture and
                  Educational Spaces. Our approach combines innovative design
                  thinking with practical solutions to deliver spaces that
                  inspire and endure.
                </p>
                <p>
                  Every project we undertake is a testament to our commitment to
                  excellence, attention to detail, and deep understanding of our
                  clients&apos; needs. We believe that great architecture has
                  the power to transform lives and communities.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-6 bg-stone-100">
        <div className="container mx-auto max-w-6xl">
          <motion.div {...fadeIn} className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-cormorant font-bold text-stone-900 mb-4">
              Our Credentials
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-white p-8 rounded-lg shadow-lg text-center"
                >
                  <Icon className="mx-auto mb-4 text-bronze-500" size={48} />
                  <p className="text-5xl font-cormorant font-bold text-stone-900 mb-2">
                    {stat.value}
                  </p>
                  <p className="text-lg text-stone-600 font-karla">
                    {stat.label}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 px-6 bg-white">
        <div className="container mx-auto max-w-6xl">
          <motion.div {...fadeIn} className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-cormorant font-bold text-stone-900 mb-4">
              Our Values
            </h2>
            <p className="text-xl text-stone-700 font-karla max-w-2xl mx-auto">
              The principles that guide our work and relationships
            </p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="p-8 bg-stone-50 rounded-lg border border-stone-200"
                >
                  <Icon className="mb-4 text-bronze-500" size={40} />
                  <h3 className="text-2xl font-cormorant font-bold text-stone-900 mb-4">
                    {value.title}
                  </h3>
                  <p className="text-stone-700 font-karla leading-relaxed">
                    {value.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-bronze-500 to-bronze-600 text-white">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div {...fadeIn}>
            <h2 className="text-4xl md:text-5xl font-cormorant font-bold mb-6">
              Let&apos;s Create Something Amazing Together
            </h2>
            <p className="text-xl text-white/90 font-karla mb-8 max-w-2xl mx-auto">
              Ready to start your architectural journey? Contact us today to
              discuss your project.
            </p>
            <a
              href="/contact"
              className="inline-block px-8 py-4 bg-white hover:bg-stone-100 text-bronze-600 rounded-lg font-karla font-semibold transition-all hover:scale-105 shadow-lg"
            >
              Get in Touch
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
