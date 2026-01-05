"use client";

import { motion } from "framer-motion";
import { Award, Users, Calendar, CheckCircle2 } from "lucide-react";
import { PulseBeams } from "@/components/ui/pulse-beams";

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
    connectionPoints: [
      { cx: 6.5, cy: 398.5, r: 6 },
      { cx: 269, cy: 220.5, r: 6 }
    ]
  },
  {
    path: "M568 200H841C846.523 200 851 195.523 851 190V40",
    gradientConfig: {
      initial: { x1: "0%", x2: "0%", y1: "80%", y2: "100%" },
      animate: {
        x1: ["20%", "100%", "100%"],
        x2: ["0%", "90%", "90%"],
        y1: ["80%", "80%", "-20%"],
        y2: ["100%", "100%", "0%"],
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
    connectionPoints: [
      { cx: 851, cy: 34, r: 6.5 },
      { cx: 568, cy: 200, r: 6 }
    ]
  },
];

const gradientColors = {
  start: "#9DA794",
  middle: "#7F8C73",
  end: "#555D50"
};

export default function About() {
  return (
    <div className="pt-20">
      {/* Hero Section with Pulse Beams */}
      <PulseBeams
        beams={beams}
        gradientColors={gradientColors}
        className="bg-ebony-50 h-[70vh]"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center px-4"
        >
          <h1 className="font-serif text-5xl md:text-7xl font-bold text-ebony-900 mb-6">
            About Vikram Mehta<br />Space Designers
          </h1>
          <p className="font-sans text-xl md:text-2xl text-ebony-700">
            10 years of architectural excellence in Vasant Vihar
          </p>
        </motion.div>
      </PulseBeams>

      {/* Story Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-ebony-900 mb-6">
                Our Story
              </h2>
              <div className="space-y-4 font-sans text-lg text-ebony-700 leading-relaxed">
                <p>
                  Vikram Mehta Space Designers was founded with a singular vision: to create architecture
                  that transcends the ordinary and enriches lives. Based in Vasant Vihar, we have spent
                  10 years transforming this vision into reality through thoughtful design and meticulous execution.
                </p>
                <p>
                  Creating spaces that blend functionality with aesthetic appeal, we believe that great
                  architecture is more than just buildings—it&apos;s about creating environments that inspire,
                  comfort, and elevate the human experience.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative h-96 rounded-2xl overflow-hidden bg-ebony-200"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-ebony-400 to-ebony-600"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Credentials Section */}
      <section className="py-24 bg-ebony-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-ebony-900 mb-4">
              Our Credentials
            </h2>
            <p className="font-sans text-xl text-ebony-600">
              A decade of excellence and achievement
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <CredentialCard
              icon={<Briefcase />}
              value="87+"
              label="Completed Projects"
              description="Successfully delivered architectural solutions across diverse sectors"
              index={0}
            />
            <CredentialCard
              icon={<Users />}
              value="3"
              label="Professional Team Members"
              description="Expert architects dedicated to bringing your vision to life"
              index={1}
            />
            <CredentialCard
              icon={<Calendar />}
              value="10"
              label="Years of Experience"
              description="A decade of innovation and design excellence"
              index={2}
            />
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-ebony-900 mb-4">
              Our Approach
            </h2>
            <p className="font-sans text-xl text-ebony-600 max-w-2xl mx-auto">
              Principles that guide every project we undertake
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <ValueCard key={index} {...value} index={index} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function CredentialCard({ icon, value, label, description, index }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300"
    >
      <div className="inline-flex items-center justify-center w-16 h-16 bg-ebony-100 text-ebony-700 rounded-full mb-6">
        {React.cloneElement(icon, { size: 32 })}
      </div>
      <div className="font-serif text-4xl font-bold text-ebony-900 mb-2">{value}</div>
      <div className="font-sans text-xl font-semibold text-ebony-800 mb-3">{label}</div>
      <p className="font-sans text-ebony-600">{description}</p>
    </motion.div>
  );
}

function ValueCard({ title, description, index }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="flex gap-4"
    >
      <div className="flex-shrink-0">
        <CheckCircle2 className="w-6 h-6 text-ebony-600 mt-1" />
      </div>
      <div>
        <h3 className="font-serif text-2xl font-bold text-ebony-900 mb-2">{title}</h3>
        <p className="font-sans text-lg text-ebony-700">{description}</p>
      </div>
    </motion.div>
  );
}

const values = [
  {
    title: "Innovation & Creativity",
    description: "We push boundaries with innovative design solutions that challenge conventions while respecting architectural principles.",
  },
  {
    title: "Attention to Detail",
    description: "Every element is carefully considered, from the grand concept to the smallest finish, ensuring perfection throughout.",
  },
  {
    title: "Sustainable Design",
    description: "We integrate environmentally conscious practices, creating spaces that are beautiful, functional, and sustainable.",
  },
  {
    title: "Client Collaboration",
    description: "Your vision guides our process. We work closely with you to ensure the final result exceeds your expectations.",
  },
];
