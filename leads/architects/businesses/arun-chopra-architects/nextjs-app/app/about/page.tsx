"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Award, Users, Target, Heart } from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Excellence",
    description: "We strive for perfection in every project, ensuring the highest standards of quality.",
  },
  {
    icon: Heart,
    title: "Sustainability",
    description: "Environmental responsibility is at the core of our design philosophy.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "We work closely with clients to transform their vision into reality.",
  },
  {
    icon: Award,
    title: "Innovation",
    description: "Pushing boundaries with creative solutions and cutting-edge design.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/about-hero.png"
            alt="About Arun Chopra Architects"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-950/60 to-slate-950" />
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-serif font-bold text-slate-50 mb-6"
          >
            About <span className="text-yellow-500">Us</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto"
          >
            Creating architectural excellence for over 12 years
          </motion.p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-24 bg-slate-900/30">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-50 mb-6">
                Our <span className="text-yellow-500">Story</span>
              </h2>
              <div className="space-y-6 text-slate-300 leading-relaxed">
                <p className="text-lg">
                  Arun Chopra Architects was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Civil Lines, Delhi NCR, we have spent 12 years transforming this vision into reality through thoughtful design and meticulous execution.
                </p>
                <p className="text-lg">
                  Our approach combines traditional architectural principles with contemporary innovation, resulting in spaces that are both timeless and cutting-edge. We believe in sustainable design that respects the environment and culture, creating buildings that stand as testaments to thoughtful craftsmanship.
                </p>
                <p className="text-lg">
                  Every project we undertake is a collaboration between our team's expertise and our clients' dreams. From heritage conservation to modern commercial spaces, we bring the same level of dedication and attention to detail to every endeavor.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative h-[600px] rounded-lg overflow-hidden"
            >
              <Image
                src="/images/about-hero.png"
                alt="Our Studio"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-yellow-600 to-yellow-500">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
            {[
              { value: "41+", label: "Completed Projects" },
              { value: "15", label: "Professional Team" },
              { value: "12", label: "Years Experience" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="text-center"
              >
                <div className="text-5xl md:text-6xl font-serif font-bold text-slate-950 mb-2">
                  {stat.value}
                </div>
                <div className="text-slate-900 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-50 mb-4">
              Our <span className="text-yellow-500">Values</span>
            </h2>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="text-center p-8 bg-slate-900/50 backdrop-blur-sm border border-slate-800/50 rounded-lg hover:border-yellow-600/50 transition-all duration-300"
              >
                <div className="w-16 h-16 mx-auto mb-6 bg-yellow-600/10 rounded-full flex items-center justify-center">
                  <value.icon size={32} className="text-yellow-500" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-slate-50 mb-3">
                  {value.title}
                </h3>
                <p className="text-slate-400">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-slate-900/30">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-50 mb-6">
              Let's Create Something <span className="text-yellow-500">Amazing</span>
            </h2>
            <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
              Ready to start your architectural journey with us?
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-yellow-600 text-slate-950 font-semibold rounded-md hover:bg-yellow-500 transition-all duration-300"
            >
              Get in Touch
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
