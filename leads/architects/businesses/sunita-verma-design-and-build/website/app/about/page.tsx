"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Users, Award, Target, Heart, Lightbulb, Shield } from "lucide-react";

const values = [
  {
    icon: Heart,
    title: "Human-Centric Design",
    description: "Every design decision centers on enhancing user experience and well-being",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "Pushing boundaries with creative solutions and cutting-edge design approaches",
  },
  {
    icon: Shield,
    title: "Quality Excellence",
    description: "Uncompromising standards in every aspect of our work",
  },
  {
    icon: Target,
    title: "Client Focus",
    description: "Your vision drives our process, ensuring results that exceed expectations",
  },
];

const milestones = [
  { year: "2012", event: "Company Founded in Vasant Kunj" },
  { year: "2015", event: "Completed 20th Major Project" },
  { year: "2018", event: "Expanded Team to 11 Professionals" },
  { year: "2020", event: "Achieved 95% Client Satisfaction" },
  { year: "2023", event: "Reached 66+ Completed Projects" },
  { year: "2025", event: "13 Years of Excellence" },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-jasper-50 to-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold font-arvo text-gray-900 mb-6">
              About{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-jasper-700 to-jasper-500">
                Sunita Verma Design & Build
              </span>
            </h1>
            <p className="text-xl text-gray-700 font-lato leading-relaxed">
              Crafting architectural excellence since 2012, transforming spaces with human-centric design
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold font-arvo text-gray-900 mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-gray-700 font-lato text-lg leading-relaxed">
                <p>
                  Sunita Verma Design & Build was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Vasant Kunj, we have spent 13 years transforming this vision into reality through thoughtful design and meticulous execution.
                </p>
                <p>
                  Our journey began with a commitment to human-centric design—an approach that places the user at the heart of every decision. This philosophy has guided us through 66+ successful projects, earning the trust of clients across educational, hospitality, landscape, and urban planning sectors.
                </p>
                <p>
                  Today, our team of 11 dedicated professionals continues to push the boundaries of architectural excellence, creating spaces that inspire, function beautifully, and stand the test of time.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative h-96 lg:h-full min-h-[400px] rounded-2xl overflow-hidden shadow-2xl"
            >
              <Image
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop"
                alt="Our Office"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold font-arvo text-gray-900 mb-4">
              Our Values
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto font-lato">
              The principles that guide every project we undertake
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {values.map((value, idx) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow"
              >
                <value.icon className="h-12 w-12 text-jasper-600 mb-4" />
                <h3 className="text-xl font-bold font-arvo text-gray-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600 font-lato leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-20 bg-jasper-600 text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold font-arvo mb-4">
              Our Credentials
            </h2>
            <p className="text-xl text-jasper-100 max-w-2xl mx-auto font-lato">
              Numbers that reflect our commitment to excellence
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-white/10 backdrop-blur-sm p-8 rounded-xl text-center"
            >
              <Users className="h-16 w-16 mx-auto mb-4" />
              <div className="text-5xl font-bold font-arvo mb-2">11</div>
              <div className="text-jasper-100 font-lato text-lg">
                Professional Team Members
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white/10 backdrop-blur-sm p-8 rounded-xl text-center"
            >
              <Award className="h-16 w-16 mx-auto mb-4" />
              <div className="text-5xl font-bold font-arvo mb-2">66+</div>
              <div className="text-jasper-100 font-lato text-lg">
                Completed Projects
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white/10 backdrop-blur-sm p-8 rounded-xl text-center"
            >
              <Target className="h-16 w-16 mx-auto mb-4" />
              <div className="text-5xl font-bold font-arvo mb-2">13</div>
              <div className="text-jasper-100 font-lato text-lg">
                Years of Experience
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold font-arvo text-gray-900 mb-4">
              Our Journey
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto font-lato">
              Key milestones in our 13-year history
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {milestones.map((milestone, idx) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex items-center gap-6"
                >
                  <div className="flex-shrink-0 w-24 text-right">
                    <span className="text-2xl font-bold font-arvo text-jasper-600">
                      {milestone.year}
                    </span>
                  </div>
                  <div className="flex-shrink-0 w-4 h-4 rounded-full bg-jasper-600" />
                  <div className="flex-1 bg-gray-50 p-4 rounded-lg">
                    <p className="text-lg text-gray-700 font-lato">
                      {milestone.event}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-jasper-700 to-jasper-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold font-arvo mb-6">
              Let's Create Something Amazing Together
            </h2>
            <p className="text-xl text-jasper-100 mb-8 max-w-2xl mx-auto font-lato">
              Join our growing list of satisfied clients
            </p>
            <a
              href="/contact"
              className="inline-block bg-white text-jasper-700 px-8 py-4 rounded-lg hover:bg-gray-100 transition-all font-lato font-semibold text-lg shadow-lg"
            >
              Start Your Project
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
