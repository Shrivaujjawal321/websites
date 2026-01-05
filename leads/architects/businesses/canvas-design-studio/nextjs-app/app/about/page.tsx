"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Award, Users, Target, Heart } from "lucide-react";

const values = [
  { icon: Award, title: "Excellence", description: "Committed to delivering exceptional architectural solutions" },
  { icon: Users, title: "Collaboration", description: "Working closely with clients to bring visions to life" },
  { icon: Target, title: "Innovation", description: "Pushing boundaries with creative design approaches" },
  { icon: Heart, title: "Sustainability", description: "Creating environmentally responsible designs" },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <Navbar />

      <div className="pt-16">
        {/* Hero */}
        <section className="relative h-[60vh] overflow-hidden">
          <Image
            src="/images/about-hero.png"
            alt="About Canvas Design Studio"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-sapphire-900/60" />
          <div className="relative h-full flex items-center justify-center text-center px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="font-lora text-5xl md:text-6xl font-bold text-white mb-4">
                About Canvas Design Studio
              </h1>
              <p className="text-xl text-sapphire-100 max-w-2xl mx-auto">
                10 years of architectural excellence
              </p>
            </motion.div>
          </div>
        </section>

        {/* Story */}
        <section className="py-20 px-4 bg-white">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-lora text-4xl font-bold text-sapphire-900 mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-700 text-lg leading-relaxed">
                <p>
                  Founded in Vasant Vihar, Canvas Design Studio has been transforming visions into iconic structures for over a decade. Our journey began with a simple belief: architecture should inspire, function flawlessly, and stand the test of time.
                </p>
                <p>
                  Specializing in Healthcare Architecture, Hospitality Design, Heritage Conservation, and Residential Design, we bring a human-centric approach to every project. Our team of expert architects and designers work collaboratively with clients to create spaces that exceed expectations.
                </p>
                <p>
                  With a portfolio spanning across Delhi NCR and beyond, we've established ourselves as leaders in architectural innovation while maintaining our commitment to sustainable and responsible design practices.
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 px-4 bg-sapphire-50">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-12"
            >
              <h2 className="font-lora text-4xl font-bold text-sapphire-900 mb-4">Our Values</h2>
              <p className="text-gray-600 text-lg">The principles that guide our work</p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white p-8 rounded-xl shadow-lg text-center"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-sapphire-100 rounded-full mb-4">
                    <value.icon className="w-8 h-8 text-sapphire-600" />
                  </div>
                  <h3 className="font-lora text-xl font-bold text-sapphire-900 mb-2">
                    {value.title}
                  </h3>
                  <p className="text-gray-600">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 px-4 bg-gradient-to-br from-sapphire-700 to-sapphire-900 text-white">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-lora text-4xl font-bold mb-6">Let's Build Something Amazing Together</h2>
            <p className="text-sapphire-100 text-lg mb-8">
              Contact us to discuss your next architectural project
            </p>
            <a
              href="/contact"
              className="inline-block px-8 py-3 bg-white text-sapphire-700 rounded-lg font-semibold hover:bg-sapphire-50 transition-colors shadow-lg"
            >
              Get in Touch
            </a>
          </div>
        </section>
      </div>

      <Footer />
    </main>
  );
}
