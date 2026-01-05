"use client";

import React from "react";
import { motion } from "framer-motion";
import { Users, Award, Briefcase, Target } from "lucide-react";

const stats = [
  { icon: Briefcase, label: "Completed Projects", value: "27+" },
  { icon: Users, label: "Team Members", value: "6" },
  { icon: Award, label: "Years of Experience", value: "15" },
  { icon: Target, label: "Client Satisfaction", value: "100%" },
];

const values = [
  {
    title: "Innovation",
    description: "We embrace cutting-edge design principles and technologies to create spaces that are both timeless and forward-thinking.",
  },
  {
    title: "Excellence",
    description: "Every project receives our unwavering commitment to quality, precision, and attention to detail.",
  },
  {
    title: "Sustainability",
    description: "We integrate eco-friendly practices and materials to ensure our designs contribute to a better future.",
  },
  {
    title: "Collaboration",
    description: "We work closely with clients, understanding their vision and bringing it to life through open communication.",
  },
];

export default function AboutPage() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-primary via-falu-900 to-primary-dark overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-20" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-white mb-6">
              About Vaastu Architects
            </h1>
            <p className="text-xl md:text-2xl text-falu-200 leading-relaxed">
              Transforming visions into architectural excellence since 2010
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20 bg-falu-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-falu-200 leading-relaxed">
                <p>
                  Vaastu Architects was founded with a singular vision: to create architecture that transcends the
                  ordinary and enriches lives. Based in Paschim Vihar, we have spent 15 years transforming this vision
                  into reality through thoughtful design and meticulous execution.
                </p>
                <p>
                  Our journey began with a commitment to innovative solutions for modern living challenges. Today, we
                  stand as a trusted name in architectural excellence, having completed over 27 projects that showcase
                  our dedication to quality, sustainability, and creative innovation.
                </p>
                <p>
                  Specializing in Hospitality Design and Healthcare Architecture, we bring a unique blend of aesthetic
                  vision and functional expertise to every project. Our team of 6 passionate professionals works
                  collaboratively to ensure that each space we create not only meets but exceeds expectations.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80"
                  alt="Vaastu Architects Team"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">
              Our Credentials
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-falu-700 rounded-full mb-4">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-4xl font-heading font-bold text-white mb-2">
                    {stat.value}
                  </div>
                  <div className="text-falu-200 font-body">
                    {stat.label}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-falu-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">
              Our Values
            </h2>
            <p className="text-xl text-falu-200 max-w-2xl mx-auto">
              The principles that guide every project we undertake
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-primary-dark p-8 rounded-xl shadow-xl border border-falu-700/30"
              >
                <h3 className="text-2xl font-heading font-bold text-white mb-4">
                  {value.title}
                </h3>
                <p className="text-falu-200 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary via-falu-800 to-primary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
              Let's Build Together
            </h2>
            <p className="text-xl text-falu-200 mb-8">
              Ready to transform your vision into reality? Contact us to discuss your next project.
            </p>
            <a
              href="/contact"
              className="inline-block px-8 py-4 bg-white text-primary hover:bg-falu-100 transition-all duration-300 rounded-lg font-body font-semibold shadow-lg"
            >
              Get Started
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
