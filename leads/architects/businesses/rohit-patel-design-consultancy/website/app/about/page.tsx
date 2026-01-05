"use client";

import { motion } from "framer-motion";
import { Award, Users, Briefcase, Target } from "lucide-react";
import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-primary-600 to-primary-800 text-white overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="font-cormorant text-6xl md:text-7xl font-bold mb-6">
              About Us
            </h1>
            <p className="text-xl text-primary-100 leading-relaxed">
              Crafting architectural excellence since 2000
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-cormorant text-5xl font-bold mb-6 text-primary-600">
                Our Story
              </h2>
              <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
                <p>
                  Rohit Patel Design Consultancy was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Karol Bagh, we have spent 19 years transforming this vision into reality through thoughtful design and meticulous execution.
                </p>
                <p>
                  Our approach combines traditional architectural wisdom with contemporary innovation, resulting in spaces that are both timeless and forward-thinking. Every project we undertake is a testament to our commitment to excellence and our passion for creating environments that inspire.
                </p>
                <p className="font-semibold text-primary-600">
                  Innovative solutions for modern living challenges
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl"
            >
              <Image
                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2000"
                alt="Architecture Design"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Credentials Section */}
      <section className="py-20 bg-gradient-to-br from-pink-50 to-purple-50">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-cormorant text-5xl md:text-6xl font-bold mb-4 text-primary-600">
              Our Credentials
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Numbers that reflect our commitment to excellence
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Briefcase,
                number: "46+",
                label: "Completed Projects",
                description: "Successfully delivered across diverse sectors"
              },
              {
                icon: Users,
                number: "13",
                label: "Professional Team Members",
                description: "Skilled architects and designers"
              },
              {
                icon: Award,
                number: "19",
                label: "Years of Experience",
                description: "Decades of architectural excellence"
              },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-lg text-center hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <stat.icon className="w-16 h-16 text-primary-600 mx-auto mb-4" />
                <div className="font-cormorant text-5xl font-bold text-primary-600 mb-2">
                  {stat.number}
                </div>
                <h3 className="text-xl font-semibold mb-2 text-gray-800">{stat.label}</h3>
                <p className="text-gray-600">{stat.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-gradient-to-br from-primary-600 to-primary-800 p-10 rounded-2xl text-white"
            >
              <Target className="w-16 h-16 mb-6" />
              <h3 className="font-cormorant text-4xl font-bold mb-4">Our Mission</h3>
              <p className="text-lg leading-relaxed text-primary-100">
                To transform architectural visions into reality through innovative design, sustainable practices, and unwavering commitment to quality. We strive to create spaces that not only meet functional requirements but also inspire and enrich the lives of those who experience them.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-gradient-to-br from-pink-50 to-purple-50 p-10 rounded-2xl border-2 border-primary-200"
            >
              <Award className="w-16 h-16 mb-6 text-primary-600" />
              <h3 className="font-cormorant text-4xl font-bold mb-4 text-primary-600">Our Vision</h3>
              <p className="text-lg leading-relaxed text-gray-700">
                To be recognized as a leading architectural consultancy that sets the standard for design excellence, innovation, and client satisfaction. We envision a future where our designs contribute to building sustainable, beautiful, and functional spaces that stand the test of time.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gradient-to-br from-primary-900 to-primary-800 text-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-cormorant text-5xl md:text-6xl font-bold mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-primary-100 max-w-3xl mx-auto">
              Principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Excellence",
                description: "Pursuing the highest standards in every project we undertake"
              },
              {
                title: "Innovation",
                description: "Embracing creative solutions and cutting-edge design approaches"
              },
              {
                title: "Integrity",
                description: "Building trust through honest, transparent relationships"
              },
              {
                title: "Sustainability",
                description: "Creating environmentally responsible and resource-efficient designs"
              },
            ].map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/20 hover:bg-white/20 transition-all duration-300"
              >
                <h3 className="font-cormorant text-2xl font-bold mb-3">{value.title}</h3>
                <p className="text-primary-100">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
