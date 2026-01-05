"use client";

import { motion } from "framer-motion";
import { BackgroundPaths } from "@/components/ui/background-paths";
import { Users, Award, Target, Lightbulb } from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Precision",
    description: "Every detail matters in creating spaces that stand the test of time",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "Pushing boundaries while respecting architectural heritage",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "Working closely with clients to realize their vision",
  },
  {
    icon: Award,
    title: "Excellence",
    description: "Unwavering commitment to the highest standards of design",
  },
];

export default function AboutPage() {
  return (
    <div className="pt-20">
      {/* Hero Section with Background Paths */}
      <BackgroundPaths title="Our Story">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto mb-8"
        >
          Crafting architectural excellence for 9 years
        </motion.p>
      </BackgroundPaths>

      {/* About Content */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-bold font-serif mb-6 text-gray-900">
                About Vasant Kunj Design Consultancy
              </h2>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                Vasant Kunj Design Consultancy was founded with a singular vision: to create
                architecture that transcends the ordinary and enriches lives. Based in Dwarka,
                we have spent 9 years transforming this vision into reality through thoughtful
                design and meticulous execution.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Our approach is rooted in contextual sensitivity, understanding that great
                architecture must respond to its environment, culture, and the people it serves.
                Every project is an opportunity to create something timeless.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative h-[400px] rounded-lg overflow-hidden shadow-2xl"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-vermillion-600 to-vermillion-800 opacity-90" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-white p-8">
                  <div className="text-6xl font-bold font-serif mb-4">9</div>
                  <div className="text-2xl font-semibold mb-2">Years of Excellence</div>
                  <div className="text-lg opacity-90">
                    Delivering exceptional architectural solutions
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Credentials */}
          <div className="grid md:grid-cols-3 gap-8 mb-20">
            {[
              { number: "120+", label: "Completed Projects", color: "vermillion" },
              { number: "8", label: "Professional Team Members", color: "amber" },
              { number: "9", label: "Years of Experience", color: "vermillion" },
            ].map((credential, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center p-8 rounded-lg bg-gradient-to-br from-gray-50 to-white border border-gray-200"
              >
                <div className={`text-5xl font-bold font-serif mb-2 text-${credential.color}-600`}>
                  {credential.number}
                </div>
                <div className="text-gray-700 font-medium">{credential.label}</div>
              </motion.div>
            ))}
          </div>

          {/* Values */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-12"
          >
            <h2 className="text-4xl font-bold font-serif text-center mb-4 text-gray-900">
              Our Values
            </h2>
            <p className="text-xl text-gray-600 text-center max-w-2xl mx-auto mb-12">
              The principles that guide every project we undertake
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group p-6 rounded-lg border border-gray-200 hover:border-vermillion-400 hover:shadow-lg transition-all duration-300 bg-white"
                >
                  <div className="mb-4 inline-flex p-3 rounded-lg bg-vermillion-50 text-vermillion-600 group-hover:bg-vermillion-600 group-hover:text-white transition-colors">
                    <Icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold font-serif mb-2 text-gray-900">
                    {value.title}
                  </h3>
                  <p className="text-gray-600">{value.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-20 bg-gradient-to-br from-vermillion-600 to-vermillion-800 text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-4xl md:text-5xl font-bold font-serif mb-6">
              Our Design Philosophy
            </h2>
            <p className="text-xl md:text-2xl leading-relaxed italic font-serif">
              "Timeless architecture rooted in contextual sensitivity"
            </p>
            <p className="text-lg mt-6 opacity-90 leading-relaxed">
              We believe that great architecture emerges from a deep understanding of place,
              purpose, and people. Our designs honor tradition while embracing innovation,
              creating spaces that are both functional and inspiring.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
