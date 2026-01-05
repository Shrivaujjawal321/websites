"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { CheckCircle2, Users, Award, Target } from "lucide-react";
import { BackgroundPaths } from "@/components/ui/background-paths";

export default function AboutPage() {
  const credentials = [
    { icon: CheckCircle2, value: "63+", label: "Completed Projects" },
    { icon: Users, value: "15", label: "Professional Team Members" },
    { icon: Award, value: "15", label: "Years of Experience" },
  ];

  const values = [
    {
      icon: Target,
      title: "Innovation",
      description: "Pushing boundaries with cutting-edge design solutions that define the future of architecture.",
    },
    {
      icon: Award,
      title: "Excellence",
      description: "Unwavering commitment to the highest standards of quality and craftsmanship in every project.",
    },
    {
      icon: Users,
      title: "Collaboration",
      description: "Working closely with clients to transform visions into architectural masterpieces.",
    },
  ];

  return (
    <div className="page-transition">
      {/* Hero Section with Background Paths */}
      <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden">
        <BackgroundPaths title="About Us" />
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-burgundy-900 mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-lg text-burgundy-700">
                <p>
                  Connaught Place Interior Architects was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Karol Bagh, we have spent 15 years transforming this vision into reality through thoughtful design and meticulous execution.
                </p>
                <p>
                  Our journey began with a commitment to innovative solutions for modern living challenges. Today, we stand as a testament to what passion, expertise, and dedication can achieve in the architectural landscape.
                </p>
                <p className="font-semibold text-burgundy-900">
                  Innovative solutions for modern living challenges
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative h-[400px] lg:h-[500px] rounded-lg overflow-hidden shadow-2xl"
            >
              <Image
                src="/images/about-hero.png"
                alt="About Connaught Place Interior Architects"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Credentials Section */}
      <section className="py-16 bg-gradient-to-br from-burgundy-900 to-wine-900 text-white">
        <div className="container mx-auto px-4">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold text-center mb-12"
          >
            Our Credentials
          </motion.h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {credentials.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-burgundy-700 rounded-full mb-4">
                  <item.icon size={32} />
                </div>
                <div className="text-4xl md:text-5xl font-bold mb-2">
                  {item.value}
                </div>
                <div className="text-burgundy-200">{item.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gradient-to-br from-burgundy-50 to-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-burgundy-900 mb-4">
              Our Core Values
            </h2>
            <p className="text-lg text-burgundy-700 max-w-2xl mx-auto">
              The principles that guide every project and relationship we build
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white p-8 rounded-lg shadow-lg hover:shadow-2xl transition-shadow"
              >
                <div className="w-14 h-14 bg-burgundy-700 text-white rounded-full flex items-center justify-center mb-4">
                  <value.icon size={28} />
                </div>
                <h3 className="text-2xl font-bold text-burgundy-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-burgundy-700">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-burgundy-900 mb-6">
              Our Mission
            </h2>
            <p className="text-xl text-burgundy-700 leading-relaxed">
              To create transformative architectural spaces that inspire, innovate, and endure. We believe in the power of design to enhance lives, strengthen communities, and shape the built environment for generations to come.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
