"use client";

import { motion } from "framer-motion";
import { Users, Award, Target, Lightbulb } from "lucide-react";
import { DottedSurface } from "@/components/ui/dotted-surface";
import { PulseBeams } from "@/components/ui/pulse-beams";

const credentials = [
  { icon: Users, label: "10 Professional Team Members" },
  { icon: Award, label: "88+ Completed Projects" },
  { icon: Target, label: "10 Years of Experience" },
  { icon: Lightbulb, label: "Human-centric Design Focus" },
];

const beams = [
  {
    path: "M269 220.5H16.5C10.9772 220.5 6.5 224.977 6.5 230.5V398.5",
    gradientConfig: {
      initial: { x1: "0%", x2: "0%", y1: "80%", y2: "100%" },
      animate: {
        x1: ["0%", "0%", "200%"],
        x2: ["0%", "0%", "180%"],
        y1: ["80%", "0%", "0%"],
        y2: ["100%", "20%", "20%"],
      },
      transition: {
        duration: 2,
        repeat: Infinity,
        repeatType: "loop" as const,
        ease: "linear",
        repeatDelay: 2,
        delay: Math.random() * 2,
      },
    },
  },
];

export default function About() {
  return (
    <div className="pt-20">
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-smaragdine-600 to-smaragdine-700 text-white">
        <PulseBeams beams={beams} className="opacity-40" />
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-heading text-5xl md:text-7xl font-bold mb-6"
          >
            About Us
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-body text-xl md:text-2xl text-smaragdine-100"
          >
            Creating architecture that transcends the ordinary
          </motion.p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="font-heading text-4xl font-bold text-gray-900 mb-6">
                Our Story
              </h2>
              <p className="font-body text-lg text-gray-600 mb-4">
                Vasant Vihar Architects was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Rohini, we have spent 10 years transforming this vision into reality through thoughtful design and meticulous execution.
              </p>
              <p className="font-body text-lg text-gray-600">
                Our approach is rooted in human-centric design, focusing on user experience and creating spaces that inspire and uplift those who inhabit them.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative h-96 rounded-2xl bg-gradient-to-br from-smaragdine-200 to-smaragdine-400 overflow-hidden"
            >
              <DottedSurface className="opacity-30" />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gray-50 relative overflow-hidden">
        <DottedSurface className="opacity-10" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our Credentials
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {credentials.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow"
              >
                <item.icon className="w-12 h-12 text-smaragdine-600 mx-auto mb-4" />
                <p className="font-body font-semibold text-gray-900">{item.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
