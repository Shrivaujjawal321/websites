"use client";

import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { motion, AnimatePresence } from "framer-motion";
import { CanvasRevealEffect } from "@/components/ui/canvas-reveal-effect";
import { Award, Users, Target, Lightbulb } from "lucide-react";
import { useState } from "react";

export default function About() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const values = [
    {
      title: "Innovation",
      description: "Pushing boundaries with creative architectural solutions",
      icon: Lightbulb,
      color: [[255, 196, 12], [255, 217, 61]],
    },
    {
      title: "Excellence",
      description: "Delivering exceptional quality in every project",
      icon: Award,
      color: [[255, 208, 0], [255, 165, 0]],
    },
    {
      title: "Collaboration",
      description: "Working closely with clients to realize their vision",
      icon: Users,
      color: [[255, 196, 12], [255, 229, 102]],
    },
    {
      title: "Sustainability",
      description: "Designing with environmental responsibility in mind",
      icon: Target,
      color: [[255, 215, 0], [255, 180, 30]],
    },
  ];

  const stats = [
    { value: "38+", label: "Completed Projects" },
    { value: "12", label: "Professional Team Members" },
    { value: "23", label: "Years of Experience" },
  ];

  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-white via-amber-50 to-yellow-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="font-heading text-5xl md:text-6xl font-bold mb-6 text-gray-900">
              About{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent">
                Vikram Jain Architecture Studio
              </span>
            </h1>
            <p className="font-body text-xl text-gray-700">
              Creating architecture that transcends the ordinary and enriches lives
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-heading text-4xl font-bold mb-6 text-gray-900">
                Our Story
              </h2>
              <div className="space-y-4 font-body text-gray-700 leading-relaxed">
                <p>
                  Vikram Jain Architecture Studio was founded with a singular vision: to create
                  architecture that transcends the ordinary and enriches lives. Based in Mayur
                  Vihar, we have spent 23 years transforming this vision into reality through
                  thoughtful design and meticulous execution.
                </p>
                <p>
                  Our approach combines innovative thinking with sustainable practices, ensuring
                  that every project not only meets our clients' needs but also respects the
                  environment and cultural context.
                </p>
                <p className="font-bold text-primary text-lg">
                  Sustainable design that respects environment and culture
                </p>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-6">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="font-heading text-3xl font-bold text-primary mb-1">
                      {stat.value}
                    </div>
                    <div className="font-body text-sm text-gray-600">{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative h-96 rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-primary/20 to-secondary/20"
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <Award size={96} className="text-gray-300" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section with Canvas Reveal */}
      <section className="py-20 bg-gradient-to-br from-amber-50 to-yellow-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4 text-gray-900">
              Our Core Values
            </h2>
            <p className="font-body text-xl text-gray-600 max-w-2xl mx-auto">
              The principles that guide our work and define our approach
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
                className="group border-2 border-primary/20 flex items-center justify-center dark:border-white/[0.2] max-w-sm w-full mx-auto p-6 relative h-[30rem] rounded-2xl overflow-hidden bg-white shadow-lg hover:shadow-2xl transition-all"
              >
                <div className="absolute inset-0 w-full h-full">
                  <AnimatePresence>
                    {hoveredCard === index && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="h-full w-full absolute inset-0"
                      >
                        <CanvasRevealEffect
                          animationSpeed={3}
                          containerClassName="bg-primary/90"
                          colors={value.color}
                          dotSize={2}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="relative z-20 text-center">
                  <div className="w-16 h-16 mx-auto mb-4 bg-primary rounded-full flex items-center justify-center group-hover:bg-white transition-colors">
                    <value.icon size={32} className="text-white group-hover:text-primary transition-colors" />
                  </div>
                  <h3 className="font-heading text-2xl font-bold mb-3 text-gray-900 group-hover:text-white transition-colors">
                    {value.title}
                  </h3>
                  <p className="font-body text-gray-600 group-hover:text-white/90 transition-colors">
                    {value.description}
                  </p>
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
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6 text-gray-900">
              Our Expert Team
            </h2>
            <p className="font-body text-xl text-gray-700 mb-8">
              A dedicated team of 12 professionals committed to delivering exceptional
              architectural solutions. Our diverse expertise spans residential design, healthcare
              architecture, and interior architecture, ensuring comprehensive service for every
              project.
            </p>
            <div className="bg-gradient-to-r from-primary to-secondary p-8 rounded-2xl">
              <p className="font-body text-lg text-primary-foreground italic">
                "Together, we transform visions into architectural masterpieces that stand the test
                of time."
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </>
  );
}
