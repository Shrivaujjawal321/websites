"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Award, Target, Eye, Heart, Leaf, Users } from "lucide-react";

const values = [
  {
    icon: Leaf,
    title: "Sustainability",
    description: "Committed to eco-friendly design practices that minimize environmental impact",
  },
  {
    icon: Heart,
    title: "Client-Centric",
    description: "Your vision and satisfaction are at the heart of everything we do",
  },
  {
    icon: Award,
    title: "Excellence",
    description: "Delivering exceptional quality and innovation in every project",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "Working closely with clients and partners to achieve outstanding results",
  },
];

const milestones = [
  { year: "2005", event: "Founded in Janakpuri, Delhi" },
  { year: "2010", event: "Completed 50+ residential projects" },
  { year: "2015", event: "Expanded to healthcare architecture" },
  { year: "2020", event: "Won first sustainability award" },
  { year: "2024", event: "150+ projects completed, 40+ awards" },
];

const team = [
  {
    name: "Principal Architect",
    role: "Founder & Lead Designer",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80",
    bio: "Leading innovative architectural solutions for 19 years",
  },
  {
    name: "Senior Architect",
    role: "Healthcare Architecture Specialist",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
    bio: "Expert in designing functional and beautiful medical facilities",
  },
  {
    name: "Lead Designer",
    role: "Sustainable Design Expert",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80",
    bio: "Passionate about eco-friendly and green building practices",
  },
  {
    name: "Project Manager",
    role: "Client Relations & Operations",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80",
    bio: "Ensuring seamless project delivery and client satisfaction",
  },
];

export default function About() {
  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-teal-dark to-teal text-white py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-5xl md:text-7xl font-bold font-spectral mb-6">
              About Us
            </h1>
            <p className="text-xl md:text-2xl text-teal-light font-assistant">
              19 years of excellence in sustainable green architecture
            </p>
          </motion.div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-teal-dark font-spectral mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-gray-600 font-assistant text-lg leading-relaxed">
                <p>
                  Founded in 2005 in Janakpuri, Delhi, Vasant Kunj Architectural Services has been
                  at the forefront of sustainable green architecture for nearly two decades.
                </p>
                <p>
                  Our journey began with a simple vision: to create spaces that not only meet the
                  functional needs of our clients but also harmonize with the environment and
                  contribute to a sustainable future.
                </p>
                <p>
                  Specializing in sustainable architecture and healthcare facilities, we've
                  completed over 150 projects, earning 40+ awards for design excellence and
                  innovation. Our commitment to quality, sustainability, and client satisfaction
                  has made us a trusted name in the industry.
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
                src="https://images.unsplash.com/photo-1600607687939-ce26ef3d5948?w=800&q=80"
                alt="Our Architecture"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white p-8 rounded-2xl shadow-lg"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-teal/10 rounded-full mb-6">
                <Target className="text-teal" size={32} />
              </div>
              <h3 className="text-3xl font-bold text-teal-dark font-spectral mb-4">
                Our Mission
              </h3>
              <p className="text-gray-600 font-assistant text-lg leading-relaxed">
                To deliver innovative architectural solutions that blend functionality, aesthetics,
                and sustainability, creating spaces that enhance the quality of life while
                minimizing environmental impact.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white p-8 rounded-2xl shadow-lg"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-teal/10 rounded-full mb-6">
                <Eye className="text-teal" size={32} />
              </div>
              <h3 className="text-3xl font-bold text-teal-dark font-spectral mb-4">
                Our Vision
              </h3>
              <p className="text-gray-600 font-assistant text-lg leading-relaxed">
                To be recognized as a leading architectural firm known for sustainable design
                excellence, innovation, and transforming spaces that inspire and endure for
                generations.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-teal-dark font-spectral mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto font-assistant">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-20 h-20 bg-teal/10 rounded-full mb-6 hover:bg-teal hover:scale-110 transition-all duration-300 group">
                  <value.icon className="text-teal group-hover:text-white transition-colors" size={36} />
                </div>
                <h3 className="text-xl font-bold text-teal-dark font-spectral mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600 font-assistant">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-teal-dark font-spectral mb-4">
              Our Journey
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto font-assistant">
              Key milestones in our 19-year history
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex items-center gap-8 mb-8"
              >
                <div className="flex-shrink-0 w-24 text-right">
                  <span className="text-2xl font-bold text-teal font-spectral">
                    {milestone.year}
                  </span>
                </div>
                <div className="flex-shrink-0">
                  <div className="w-4 h-4 bg-teal rounded-full ring-4 ring-teal/20" />
                </div>
                <div className="flex-1 bg-white p-6 rounded-lg shadow-md">
                  <p className="text-lg text-gray-700 font-assistant">{milestone.event}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-teal-dark font-spectral mb-4">
              Meet Our Team
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto font-assistant">
              Passionate professionals dedicated to architectural excellence
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group"
              >
                <div className="relative aspect-square mb-4 rounded-2xl overflow-hidden">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-teal-dark/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <h3 className="text-xl font-bold text-teal-dark font-spectral mb-2">
                  {member.name}
                </h3>
                <p className="text-teal font-assistant mb-3">{member.role}</p>
                <p className="text-gray-600 font-assistant text-sm">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
