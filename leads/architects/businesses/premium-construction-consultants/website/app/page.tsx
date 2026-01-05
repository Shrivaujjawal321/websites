"use client";

import { BackgroundPaths } from "@/components/ui/background-paths";
import { CanvasRevealEffect } from "@/components/ui/canvas-reveal-effect";
import { PulseBeams } from "@/components/ui/pulse-beams";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Building2, Users, Award, TrendingUp } from "lucide-react";

const beamPaths = [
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

const services = [
  {
    title: "Interior Architecture",
    description: "Expert interior architecture solutions for your project",
    icon: Building2,
  },
  {
    title: "Landscape Architecture",
    description: "Professional landscape architecture services",
    icon: TrendingUp,
  },
  {
    title: "Heritage Conservation",
    description: "Preserving history with modern techniques",
    icon: Award,
  },
  {
    title: "Educational Spaces",
    description: "Innovative learning environment design",
    icon: Users,
  },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section with Background Paths */}
      <section className="pt-20">
        <BackgroundPaths title="Premium Construction Consultants">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="text-xl md:text-2xl text-indanthrone-dark mb-8 font-assistant"
          >
            Transforming Spaces with Modern Contemporary Design
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link href="/portfolio">
              <Button size="lg" className="text-lg">
                View Projects
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="text-lg">
                Contact Us
              </Button>
            </Link>
          </motion.div>
        </BackgroundPaths>
      </section>

      {/* Services Section with Canvas Reveal */}
      <section className="py-20 bg-gradient-to-b from-white to-indanthrone-50">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-center mb-4 text-indanthrone"
          >
            Our Services
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-center text-indanthrone-dark/70 mb-12 max-w-2xl mx-auto text-lg"
          >
            Comprehensive architectural solutions tailored to your vision
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <ServiceCard key={service.title} service={service} index={index} />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link href="/services">
              <Button size="lg" variant="outline">
                View All Services
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-indanthrone text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <StatCard number="98+" label="Projects Completed" delay={0} />
            <StatCard number="21" label="Years Experience" delay={0.1} />
            <StatCard number="14" label="Team Members" delay={0.2} />
            <StatCard number="95%" label="Client Satisfaction" delay={0.3} />
          </div>
        </div>
      </section>

      {/* Pulse Beams Section */}
      <section className="bg-indanthrone-dark">
        <PulseBeams
          beams={beamPaths}
          gradientColors={{
            start: "#5A8AB5",
            middle: "#234F78",
            end: "#152F49",
          }}
          className="bg-indanthrone-dark"
        >
          <div className="text-center max-w-3xl mx-auto px-4">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-bold text-white mb-6 font-spectral"
            >
              Ready to Start Your Project?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-xl text-indanthrone-light mb-8 font-assistant"
            >
              Let's collaborate to bring your architectural vision to life
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <Link href="/contact">
                <Button size="lg" variant="secondary" className="text-lg">
                  Schedule Consultation
                </Button>
              </Link>
            </motion.div>
          </div>
        </PulseBeams>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-center mb-12 text-indanthrone"
          >
            What Our Clients Say
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <TestimonialCard
              quote="Exceptional attention to detail and innovative design solutions. They transformed our vision into reality beyond our expectations."
              author="Satisfied Client"
              delay={0}
            />
            <TestimonialCard
              quote="Professional team that delivered on time and within budget. The final result exceeded all our expectations."
              author="Happy Homeowner"
              delay={0.2}
            />
            <TestimonialCard
              quote="Outstanding creativity and technical expertise. They understood our needs perfectly and delivered a masterpiece."
              author="Corporate Client"
              delay={0.4}
            />
          </div>
        </div>
      </section>
    </div>
  );
}

function ServiceCard({ service, index }: { service: any; index: number }) {
  const [hovered, setHovered] = useState(false);
  const Icon = service.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="border-2 border-indanthrone/20 group/canvas-card flex items-center justify-center max-w-sm w-full mx-auto p-6 relative h-80 rounded-lg overflow-hidden bg-white hover:shadow-xl transition-all duration-300"
    >
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="h-full w-full absolute inset-0"
          >
            <CanvasRevealEffect
              animationSpeed={3}
              containerClassName="bg-indanthrone"
              colors={[[35, 79, 120], [90, 138, 181]]}
              dotSize={2}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-20 text-center">
        <div className="text-center group-hover/canvas-card:-translate-y-4 group-hover/canvas-card:opacity-0 transition duration-200 w-full mx-auto flex items-center justify-center">
          <Icon className="w-16 h-16 text-indanthrone" />
        </div>
        <h3 className="text-xl opacity-0 group-hover/canvas-card:opacity-100 relative z-10 text-white mt-4 font-bold group-hover/canvas-card:-translate-y-2 transition duration-200">
          {service.title}
        </h3>
        <p className="text-sm opacity-0 group-hover/canvas-card:opacity-100 relative z-10 text-white/80 mt-2 transition duration-200">
          {service.description}
        </p>
      </div>
    </motion.div>
  );
}

function StatCard({
  number,
  label,
  delay,
}: {
  number: string;
  label: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay }}
      viewport={{ once: true }}
      className="text-center"
    >
      <div className="text-4xl md:text-5xl font-bold mb-2 text-indanthrone-light">
        {number}
      </div>
      <div className="text-sm md:text-base text-white/80 font-assistant">
        {label}
      </div>
    </motion.div>
  );
}

function TestimonialCard({
  quote,
  author,
  delay,
}: {
  quote: string;
  author: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      viewport={{ once: true }}
      className="bg-indanthrone-50 p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow"
    >
      <div className="flex mb-4">
        {[...Array(5)].map((_, i) => (
          <svg
            key={i}
            className="w-5 h-5 text-indanthrone-light fill-current"
            viewBox="0 0 24 24"
          >
            <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
          </svg>
        ))}
      </div>
      <p className="text-indanthrone-dark italic mb-4 font-assistant">
        "{quote}"
      </p>
      <p className="font-bold text-indanthrone">- {author}</p>
    </motion.div>
  );
}
