"use client";
import React from "react";
import { motion } from "framer-motion";
import { Building2, Users, Award, Target, Heart, Lightbulb } from "lucide-react";
import Image from "next/image";

export default function About() {
  return (
    <div className="page-transition">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-pacific-900 via-pacific-800 to-pacific-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-grain"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 font-cinzel">
              About Us
            </h1>
            <p className="text-xl md:text-2xl text-pacific-100 max-w-3xl mx-auto font-raleway">
              25 years of transforming visions into architectural masterpieces
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 font-cinzel">
                Our Story
              </h2>
              <div className="space-y-4 text-gray-700 font-raleway text-lg leading-relaxed">
                <p>
                  Urban Urban Designers was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Greater Kailash, we have spent 25 years transforming this vision into reality through thoughtful design and meticulous execution.
                </p>
                <p>
                  Our philosophy centers on human-centric design focused on user experience. We believe that great architecture is not just about aesthetics, but about creating spaces that inspire, comfort, and elevate the human spirit.
                </p>
                <p>
                  With over 137 completed projects and a team of 6 dedicated professionals, we continue to push the boundaries of architectural innovation while staying true to our core values of excellence, sustainability, and timeless design.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl"
            >
              <Image
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=800&fit=crop"
                alt="Urban Urban Designers Office"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-pacific-900/50 to-transparent"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Credentials Section */}
      <section className="py-20 bg-gradient-to-br from-pacific-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 font-cinzel">
              Our Credentials
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto font-raleway">
              Excellence recognized and proven
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Building2,
                title: "137+ Projects",
                description: "Successfully completed projects across various sectors",
              },
              {
                icon: Users,
                title: "6 Professionals",
                description: "Dedicated team of experienced architects and designers",
              },
              {
                icon: Award,
                title: "25 Years",
                description: "Quarter century of architectural excellence and innovation",
              },
            ].map((credential, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-2 border-pacific-100"
              >
                <credential.icon className="w-16 h-16 text-pacific-500 mb-6" />
                <h3 className="text-2xl font-bold text-gray-900 mb-3 font-cinzel">
                  {credential.title}
                </h3>
                <p className="text-gray-600 font-raleway">{credential.description}</p>
              </motion.div>
            ))}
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
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 font-cinzel">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto font-raleway">
              The principles that guide every project we undertake
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Target,
                title: "Excellence",
                description: "We pursue perfection in every detail, ensuring the highest quality in all our projects.",
              },
              {
                icon: Heart,
                title: "Human-Centric",
                description: "Our designs prioritize user experience, comfort, and well-being above all else.",
              },
              {
                icon: Lightbulb,
                title: "Innovation",
                description: "We embrace cutting-edge techniques while respecting timeless architectural principles.",
              },
              {
                icon: Building2,
                title: "Sustainability",
                description: "Environmental responsibility is woven into every aspect of our design process.",
              },
              {
                icon: Users,
                title: "Collaboration",
                description: "We work closely with clients, bringing their vision to life through partnership.",
              },
              {
                icon: Award,
                title: "Integrity",
                description: "Honesty, transparency, and ethical practices define our professional relationships.",
              },
            ].map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gradient-to-br from-pacific-50 to-white p-8 rounded-xl border border-pacific-100 hover:shadow-lg transition-all duration-300 group"
              >
                <div className="w-14 h-14 bg-pacific-500 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <value.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 font-cinzel">
                  {value.title}
                </h3>
                <p className="text-gray-600 font-raleway leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 animated-gradient">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-cinzel">
              Let&apos;s Create Something Amazing
            </h2>
            <p className="text-xl text-white/90 mb-10 font-raleway">
              Ready to bring your architectural vision to life? Get in touch with our team today.
            </p>
            <a
              href="/contact"
              className="inline-block bg-white text-pacific-600 hover:bg-gray-100 font-semibold py-4 px-8 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl font-raleway"
            >
              Start Your Project
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
