"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { AnimatedTooltip } from "@/components/ui/animated-tooltip";
import { Award, Users, Target, CheckCircle2 } from "lucide-react";

export default function AboutPage() {
  const team = [
    {
      id: 1,
      name: "Rajesh Kumar",
      designation: "Principal Architect",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    },
    {
      id: 2,
      name: "Priya Sharma",
      designation: "Senior Designer",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
    },
    {
      id: 3,
      name: "Amit Patel",
      designation: "Project Manager",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
    },
    {
      id: 4,
      name: "Neha Gupta",
      designation: "Interior Specialist",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
    },
    {
      id: 5,
      name: "Vikram Singh",
      designation: "Structural Engineer",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
    },
    {
      id: 6,
      name: "Anjali Desai",
      designation: "3D Visualization Expert",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&q=80",
    },
  ];

  const values = [
    {
      icon: Target,
      title: "Innovation",
      description: "Pushing boundaries with creative and sustainable design solutions",
    },
    {
      icon: Award,
      title: "Excellence",
      description: "Maintaining the highest standards in every project we undertake",
    },
    {
      icon: Users,
      title: "Collaboration",
      description: "Working closely with clients to bring their vision to life",
    },
  ];

  const stats = [
    { number: "123+", label: "Completed Projects" },
    { number: "13", label: "Team Members" },
    { number: "14", label: "Years of Experience" },
    { number: "100%", label: "Client Satisfaction" },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-charcoal-50 via-white to-charcoal-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto mb-16"
          >
            <h1 className="text-5xl sm:text-6xl font-typewriter font-bold text-charcoal-900 mb-6">
              About Skyline Architects
            </h1>
            <p className="text-xl text-charcoal-600 leading-relaxed">
              Transforming architectural visions into reality for over 14 years
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-typewriter font-bold text-charcoal-900 mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-charcoal-600 leading-relaxed">
                <p>
                  Skyline Architects was founded with a singular vision: to create architecture
                  that transcends the ordinary and enriches lives. Based in South Extension, we
                  have spent 14 years transforming this vision into reality through thoughtful
                  design and meticulous execution.
                </p>
                <p>
                  Our approach combines innovative design thinking with practical functionality,
                  ensuring that every space we create not only looks exceptional but also serves
                  its purpose perfectly. We believe in creating spaces that blend functionality
                  with aesthetic appeal.
                </p>
                <p>
                  From commercial spaces and hospitality design to educational facilities, we've
                  successfully delivered 123+ projects that stand as testaments to our commitment
                  to excellence.
                </p>
              </div>

              <div className="mt-8 space-y-3">
                {[
                  "Comprehensive design documentation",
                  "3D visualizations and renderings",
                  "Project coordination and supervision",
                  "Sustainable design solutions",
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle2 className="h-6 w-6 text-charcoal-600 flex-shrink-0" />
                    <span className="text-charcoal-700 font-medium">{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80"
                  alt="Skyline Architects Office"
                  fill
                  className="object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-charcoal-900 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl sm:text-5xl font-typewriter font-bold text-charcoal-100 mb-2">
                  {stat.number}
                </div>
                <div className="text-charcoal-300">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-charcoal-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-typewriter font-bold text-charcoal-900 mb-4">
              Our Values
            </h2>
            <p className="text-xl text-charcoal-600 max-w-2xl mx-auto">
              The principles that guide every project we undertake
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 mb-6 rounded-full bg-charcoal-800 text-white">
                  <value.icon className="h-8 w-8" />
                </div>
                <h3 className="text-2xl font-typewriter font-bold text-charcoal-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-charcoal-600">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-typewriter font-bold text-charcoal-900 mb-4">
              Meet Our Team
            </h2>
            <p className="text-xl text-charcoal-600 max-w-2xl mx-auto mb-12">
              A dedicated team of 13 professionals bringing expertise and passion to every project
            </p>

            <div className="flex justify-center">
              <AnimatedTooltip items={team} />
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
