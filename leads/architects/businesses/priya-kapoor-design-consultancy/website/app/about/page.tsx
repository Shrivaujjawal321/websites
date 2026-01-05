"use client";
import React from "react";
import { motion } from "framer-motion";
import { AnimatedTooltip } from "@/components/ui/animated-tooltip";
import { Award, Users, Target, Heart } from "lucide-react";

const teamMembers = [
  {
    id: 1,
    name: "Priya Kapoor",
    designation: "Principal Architect",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
  },
  {
    id: 2,
    name: "Arjun Malhotra",
    designation: "Senior Designer",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
  },
  {
    id: 3,
    name: "Meera Sharma",
    designation: "Project Manager",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80",
  },
  {
    id: 4,
    name: "Rahul Verma",
    designation: "Landscape Architect",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80",
  },
  {
    id: 5,
    name: "Anjali Patel",
    designation: "Interior Designer",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
  },
];

const values = [
  {
    icon: Target,
    title: "Innovation",
    description: "Pushing boundaries with creative solutions that challenge conventional design paradigms.",
  },
  {
    icon: Heart,
    title: "Sustainability",
    description: "Committed to eco-friendly practices that protect our planet for future generations.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "Working closely with clients to transform their vision into stunning reality.",
  },
  {
    icon: Award,
    title: "Excellence",
    description: "Maintaining the highest standards of quality in every project we undertake.",
  },
];

export default function About() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-rifle-dark via-rifle to-rifle-light text-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="mb-6">About Us</h1>
            <p className="text-xl md:text-2xl text-stone-200 max-w-3xl mx-auto">
              Creating architectural excellence for over two decades
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-rifle-dark mb-6">Our Story</h2>
              <div className="space-y-4 text-rifle-light text-lg">
                <p>
                  Priya Kapoor Design Consultancy was founded with a singular vision: to create
                  architecture that transcends the ordinary and enriches lives. Based in Vasant
                  Vihar, we have spent 23 years transforming this vision into reality through
                  thoughtful design and meticulous execution.
                </p>
                <p>
                  Our approach is rooted in human-centric design focused on user experience. We
                  believe that great architecture should not only be visually stunning but also
                  deeply functional, sustainable, and responsive to the needs of those who
                  inhabit the spaces we create.
                </p>
                <p>
                  With a portfolio of over 112 completed projects, our team of 10 dedicated
                  professionals brings together diverse expertise in interior architecture,
                  landscape design, educational spaces, and sustainable building practices.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative h-[500px] rounded-lg overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80"
                  alt="About Priya Kapoor Design Consultancy"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-rifle-dark/50 to-transparent" />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-rifle text-stone-50 p-8 rounded-lg shadow-xl">
                <div className="text-5xl font-heading mb-2">23</div>
                <div className="text-stone-200">Years of Excellence</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-rifle-dark mb-4">Our Values</h2>
            <p className="text-lg text-rifle-light max-w-2xl mx-auto">
              The principles that guide our work and define our approach
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-20 h-20 bg-rifle-light/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <value.icon size={40} className="text-rifle" />
                </div>
                <h3 className="text-xl font-heading text-rifle-dark mb-3">
                  {value.title}
                </h3>
                <p className="text-rifle-light">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-rifle-dark mb-4">Meet Our Team</h2>
            <p className="text-lg text-rifle-light max-w-2xl mx-auto mb-12">
              A diverse group of talented professionals dedicated to design excellence
            </p>

            {/* Animated Tooltip Team Display */}
            <div className="flex justify-center">
              <AnimatedTooltip items={teamMembers} />
            </div>
          </motion.div>

          {/* Team Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white p-8 rounded-lg shadow-md text-center"
            >
              <div className="text-4xl font-heading text-rifle mb-2">112+</div>
              <div className="text-rifle-light">Completed Projects</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-white p-8 rounded-lg shadow-md text-center"
            >
              <div className="text-4xl font-heading text-rifle mb-2">10</div>
              <div className="text-rifle-light">Professional Team Members</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white p-8 rounded-lg shadow-md text-center"
            >
              <div className="text-4xl font-heading text-rifle mb-2">23</div>
              <div className="text-rifle-light">Years of Experience</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-rifle-dark text-stone-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="mb-6">Let's Create Something Amazing Together</h2>
            <p className="text-xl text-stone-200 mb-8 max-w-2xl mx-auto">
              Partner with us to bring your architectural vision to life with expertise,
              creativity, and dedication.
            </p>
            <motion.a
              href="/contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block px-10 py-4 bg-rifle-light text-stone-50 rounded-md font-medium hover:bg-rifle transition-colors text-lg"
            >
              Start Your Project
            </motion.a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
