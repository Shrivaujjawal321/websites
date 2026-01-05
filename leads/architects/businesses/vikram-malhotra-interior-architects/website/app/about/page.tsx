"use client";

import { motion } from "framer-motion";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";
import { Award, Users, Lightbulb, Target } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-verdigris-50 via-white to-teal-50 overflow-hidden">
        <AnimatedGridPattern
          numSquares={30}
          maxOpacity={0.1}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(500px_circle_at_center,white,transparent)]",
            "inset-x-0 inset-y-[-30%] h-[200%] skew-y-12",
          )}
        />

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-heading font-bold text-verdigris-900 mb-6">
              About Vikram Malhotra Interior Architects
            </h1>
            <p className="text-xl text-gray-700 leading-relaxed">
              Timeless architecture rooted in contextual sensitivity
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-heading font-bold text-verdigris-900 mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  Vikram Malhotra Interior Architects was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Gurugram DLF Phase 1, we have spent 13 years transforming this vision into reality through thoughtful design and meticulous execution.
                </p>
                <p>
                  Our approach is grounded in contextual sensitivity, ensuring that each project harmonizes with its environment while pushing the boundaries of contemporary design. We believe in creating spaces that are not just functional, but inspirational.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-verdigris-100 to-teal-100 rounded-2xl p-8 border-2 border-verdigris-300"
            >
              <h3 className="text-2xl font-heading font-bold text-verdigris-900 mb-6">Our Credentials</h3>
              <ul className="space-y-4">
                <li className="flex items-center gap-3">
                  <Award className="w-6 h-6 text-verdigris-600" />
                  <span className="text-gray-800 font-medium">28+ Completed Projects</span>
                </li>
                <li className="flex items-center gap-3">
                  <Users className="w-6 h-6 text-verdigris-600" />
                  <span className="text-gray-800 font-medium">4 Professional Team Members</span>
                </li>
                <li className="flex items-center gap-3">
                  <Lightbulb className="w-6 h-6 text-verdigris-600" />
                  <span className="text-gray-800 font-medium">13 Years of Experience</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-verdigris-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-verdigris-900 mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The principles that guide our work and define our approach
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: Target,
                title: "Excellence",
                description: "Unwavering commitment to quality in every aspect of our work"
              },
              {
                icon: Lightbulb,
                title: "Innovation",
                description: "Pushing boundaries with creative and sustainable solutions"
              },
              {
                icon: Users,
                title: "Collaboration",
                description: "Working closely with clients to realize their vision"
              },
              {
                icon: Award,
                title: "Integrity",
                description: "Honest communication and transparent practices always"
              }
            ].map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-xl border-2 border-verdigris-200 hover:border-verdigris-400 transition-all hover:shadow-lg text-center"
              >
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-verdigris-500 to-teal-500 rounded-full flex items-center justify-center">
                  <value.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-heading font-bold text-verdigris-900 mb-2">
                  {value.title}
                </h3>
                <p className="text-gray-600">
                  {value.description}
                </p>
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
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-verdigris-900 mb-6">
              Our Team
            </h2>
            <p className="text-xl text-gray-700 leading-relaxed mb-8">
              A dedicated team of 4 professionals bringing together decades of combined experience in architecture, design, and project management. Each member contributes unique expertise to ensure your project receives the attention and excellence it deserves.
            </p>
            <p className="text-lg text-verdigris-700 italic">
              "We don't just design buildings; we craft experiences that inspire and endure."
            </p>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
