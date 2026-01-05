"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Users, Award, Target } from "lucide-react";
import { PulseBeams } from "@/components/ui/pulse-beams";
import { IconCloud } from "@/components/ui/icon-cloud";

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
      { cx: 269, cy: 220.5, r: 6 },
    ],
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
      { cx: 568, cy: 200, r: 6 },
    ],
  },
];

const gradientColors = {
  start: "#E97451",
  middle: "#B85638",
  end: "#F4A384",
};

const values = [
  {
    icon: Target,
    title: "Excellence",
    description: "We strive for perfection in every project, delivering exceptional results that exceed expectations.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "We work closely with clients to understand their vision and bring it to life through open communication.",
  },
  {
    icon: Award,
    title: "Innovation",
    description: "We embrace cutting-edge design techniques and sustainable practices to create timeless spaces.",
  },
];

const achievements = [
  "110+ completed projects across residential and commercial sectors",
  "4 professional team members with diverse expertise",
  "22 years of architectural excellence in Nehru Place",
  "Specialization in Landscape Architecture and Heritage Conservation",
  "Recognized for sustainable and innovative design solutions",
];

const architectureIcons = [
  "autodesk",
  "autocad",
  "sketchup",
  "adobephotoshop",
  "adobeillustrator",
  "figma",
  "blender",
  "unity",
  "threedotjs",
  "revit",
  "archicad",
  "rhino",
];

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section with Pulse Beams */}
      <section className="relative pt-32 pb-20">
        <PulseBeams
          beams={beams}
          gradientColors={gradientColors}
          className="h-[600px] bg-secondary"
          baseColor="#2D2D2D"
          accentColor="#E97451"
        >
          <div className="container mx-auto px-6 lg:px-12 text-center">
            <motion.h1
              className="font-heading text-5xl md:text-7xl font-bold text-accent mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              About <span className="text-primary">Skyline Design Studio</span>
            </motion.h1>
            <motion.p
              className="font-body text-xl text-accent-dark max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Creating spaces that blend functionality with aesthetic appeal for over two decades
            </motion.p>
          </div>
        </PulseBeams>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-secondary-light">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-heading text-4xl md:text-5xl font-bold text-accent mb-6">
                Our Story
              </h2>
              <p className="font-body text-accent-dark text-lg leading-relaxed mb-6">
                Skyline Design Studio was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Nehru Place, we have spent 22 years transforming this vision into reality through thoughtful design and meticulous execution.
              </p>
              <p className="font-body text-accent-dark text-lg leading-relaxed mb-6">
                Our approach combines timeless design principles with modern innovation, ensuring that every project we undertake stands as a testament to quality, sustainability, and aesthetic excellence.
              </p>
              <p className="font-body text-accent-dark text-lg leading-relaxed">
                From landscape architecture to heritage conservation, we bring passion, expertise, and dedication to every challenge, creating spaces that inspire and endure.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative h-[500px] rounded-2xl overflow-hidden"
            >
              <img
                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&h=800&fit=crop"
                alt="Skyline Design Studio"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 to-transparent" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-6 lg:px-12">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-accent mb-4">
              Our Values
            </h2>
            <p className="font-body text-accent-dark text-lg max-w-2xl mx-auto">
              The principles that guide every decision we make
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                className="bg-secondary-light p-8 rounded-2xl border border-primary/20 hover:border-primary transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
              >
                <value.icon className="text-primary mb-4" size={48} />
                <h3 className="font-heading text-2xl font-bold text-accent mb-4">
                  {value.title}
                </h3>
                <p className="font-body text-accent-dark leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Credentials */}
      <section className="py-20 bg-secondary-light">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-4xl mx-auto">
            <motion.div
              className="text-center mb-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-heading text-4xl md:text-5xl font-bold text-accent mb-4">
                Our Credentials
              </h2>
              <p className="font-body text-accent-dark text-lg">
                A legacy of excellence and achievement
              </p>
            </motion.div>

            <div className="space-y-4">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={index}
                  className="flex items-start gap-4 bg-secondary p-6 rounded-xl border border-primary/20"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                >
                  <CheckCircle2 className="text-primary flex-shrink-0 mt-1" size={24} />
                  <p className="font-body text-accent-dark text-lg leading-relaxed">
                    {achievement}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Tools & Technologies - Icon Cloud */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-6 lg:px-12">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-accent mb-4">
              Tools & Technologies
            </h2>
            <p className="font-body text-accent-dark text-lg max-w-2xl mx-auto">
              We leverage industry-leading software to bring your vision to life
            </p>
          </motion.div>

          <motion.div
            className="relative max-w-3xl mx-auto h-[500px] flex items-center justify-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <IconCloud iconSlugs={architectureIcons} />
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-primary-dark">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "110+", label: "Completed Projects" },
              { number: "22", label: "Years of Experience" },
              { number: "4", label: "Team Members" },
              { number: "100%", label: "Client Satisfaction" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
              >
                <p className="font-heading text-5xl md:text-6xl font-bold text-secondary mb-2">
                  {stat.number}
                </p>
                <p className="font-body text-secondary/80 text-lg">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
