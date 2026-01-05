"use client";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { GridPattern } from "@/components/ui/animated-grid-background";
import { Target, Award, Users, Compass } from "lucide-react";

export default function AboutPage() {
  const values = [
    {
      icon: <Target size={40} />,
      title: "Innovation",
      description: "Pushing boundaries with cutting-edge design solutions that blend creativity with functionality",
    },
    {
      icon: <Award size={40} />,
      title: "Excellence",
      description: "Maintaining the highest standards in every project, from concept to completion",
    },
    {
      icon: <Users size={40} />,
      title: "Collaboration",
      description: "Working closely with clients to understand and exceed their expectations",
    },
    {
      icon: <Compass size={40} />,
      title: "Sustainability",
      description: "Creating designs that respect the environment and promote long-term sustainability",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <GridPattern
          width={50}
          height={50}
          className="absolute inset-0 opacity-30"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-heading font-bold text-gray-900 mb-6">
              About Sanjay Rao Design Associates
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Crafting exceptional architectural experiences for over 15 years
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl font-heading font-bold text-gray-900 mb-6">
                Our Story
              </h2>
              <p className="text-lg text-gray-600 mb-4">
                Sanjay Rao Design Associates was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Karol Bagh, we have spent 15 years transforming this vision into reality through thoughtful design and meticulous execution.
              </p>
              <p className="text-lg text-gray-600 mb-4">
                Our approach combines contemporary design principles with sustainable practices, creating spaces that are not only beautiful but also environmentally responsible. We believe that great architecture should respect both the environment and the culture it inhabits.
              </p>
              <p className="text-lg text-gray-600">
                With a team of 6 dedicated professionals and over 29 completed projects, we continue to push the boundaries of architectural innovation while staying true to our core values of excellence, sustainability, and client satisfaction.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=800&fit=crop"
                  alt="Modern office"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-primary p-8 rounded-xl shadow-lg max-w-xs">
                <p className="text-accent font-heading font-bold text-4xl mb-2">15+</p>
                <p className="text-accent/80">Years of Excellence</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-gray-900 mb-4">
              Our Values
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The principles that guide every project we undertake
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gray-50 p-8 rounded-xl hover:shadow-lg transition-all duration-300 border border-gray-100"
              >
                <div className="text-accent mb-4">{value.icon}</div>
                <h3 className="text-2xl font-heading font-bold text-gray-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials Section */}
      <section className="py-20 bg-gradient-to-br from-primary via-primary-dark to-accent text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
              Our Credentials
            </h2>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              A track record of excellence and achievement
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {[
              { number: "29+", label: "Completed Projects" },
              { number: "6", label: "Professional Team Members" },
              { number: "15", label: "Years of Experience" },
            ].map((credential, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white/10 backdrop-blur-sm p-8 rounded-xl"
              >
                <div className="text-5xl md:text-6xl font-heading font-bold mb-2">
                  {credential.number}
                </div>
                <div className="text-lg opacity-90">{credential.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-gray-900 mb-6">
              Our Mission
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed">
              To create sustainable, innovative architectural solutions that enhance the quality of life while respecting the environment and cultural context. We strive to exceed client expectations through thoughtful design, meticulous execution, and unwavering commitment to excellence.
            </p>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
