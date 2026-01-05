"use client";

import { motion } from "framer-motion";
import { Award, Users, Target, Heart } from "lucide-react";
import Image from "next/image";

export default function About() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-indigo-950 via-indigo-900 to-indigo-800 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
              About Matrix Associates
            </h1>
            <p className="text-xl md:text-2xl text-indigo-200">
              23 Years of Architectural Excellence
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="text-4xl font-bold text-indigo-950 mb-6">
                  Our Story
                </h2>
                <div className="space-y-4 text-lg text-indigo-800">
                  <p>
                    Matrix Associates was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Greater Kailash, we have spent 23 years transforming this vision into reality through thoughtful design and meticulous execution.
                  </p>
                  <p>
                    Our approach combines traditional architectural principles with modern innovation, creating spaces that are not only beautiful but also functional and sustainable. We believe that great architecture should tell a story, reflect the client's vision, and stand the test of time.
                  </p>
                  <p>
                    With over 65 completed projects and a team of 6 dedicated professionals, we've built a reputation for excellence in interior architecture, hospitality design, heritage conservation, and residential projects throughout Delhi NCR and beyond.
                  </p>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="relative h-[400px] lg:h-[500px] rounded-lg overflow-hidden shadow-2xl"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white text-xl font-bold">
                  Architecture Excellence
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-indigo-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-indigo-950 mb-4">
              Our Core Values
            </h2>
            <p className="text-lg text-indigo-800 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: <Target size={40} />,
                title: "Excellence",
                desc: "We pursue excellence in every project, paying attention to the smallest details to deliver outstanding results.",
              },
              {
                icon: <Users size={40} />,
                title: "Collaboration",
                desc: "We work closely with our clients, understanding their needs and involving them throughout the design process.",
              },
              {
                icon: <Award size={40} />,
                title: "Innovation",
                desc: "We embrace innovation and new technologies while respecting traditional architectural principles.",
              },
              {
                icon: <Heart size={40} />,
                title: "Sustainability",
                desc: "We're committed to sustainable design practices that benefit both our clients and the environment.",
              },
            ].map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 text-center"
              >
                <div className="flex justify-center mb-4 text-indigo">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-indigo-950 mb-3">
                  {value.title}
                </h3>
                <p className="text-indigo-700">
                  {value.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-indigo-950 mb-4">
              Our Credentials
            </h2>
            <p className="text-lg text-indigo-800 max-w-2xl mx-auto">
              Built on a foundation of experience and expertise
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center p-8 bg-indigo-50 rounded-lg"
            >
              <div className="text-5xl font-bold text-indigo mb-2">65+</div>
              <div className="text-lg text-indigo-950 font-semibold mb-2">Completed Projects</div>
              <p className="text-indigo-700">
                Successfully delivered across residential, commercial, and institutional sectors
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-center p-8 bg-indigo-50 rounded-lg"
            >
              <div className="text-5xl font-bold text-indigo mb-2">6</div>
              <div className="text-lg text-indigo-950 font-semibold mb-2">Professional Team Members</div>
              <p className="text-indigo-700">
                Dedicated architects and designers committed to excellence
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-center p-8 bg-indigo-50 rounded-lg"
            >
              <div className="text-5xl font-bold text-indigo mb-2">23</div>
              <div className="text-lg text-indigo-950 font-semibold mb-2">Years of Experience</div>
              <p className="text-indigo-700">
                Over two decades of architectural innovation and excellence
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-indigo-950 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Let's Create Something Extraordinary
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-xl text-indigo-200 mb-8 max-w-2xl mx-auto"
          >
            Partner with us to transform your architectural vision into reality
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <a
              href="/contact"
              className="inline-block px-8 py-4 bg-white text-indigo-950 rounded-lg hover:bg-indigo-100 transition-all duration-300 text-lg font-semibold"
            >
              Get in Touch
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
