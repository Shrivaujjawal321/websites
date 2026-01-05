"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Building2, Leaf, ShieldCheck, MapPin, Award, Users, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Boxes } from '@/components/ui/background-boxes';
import { PulseBeams } from '@/components/ui/pulse-beams';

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
  start: "#5A8080",
  middle: "#2F4F4F",
  end: "#1A2E2E"
};

export default function Home() {
  const services = [
    {
      icon: Building2,
      title: "Commercial Spaces",
      description: "Expert commercial spaces solutions for your project with modern design principles."
    },
    {
      icon: ShieldCheck,
      title: "Heritage Conservation",
      description: "Professional heritage conservation services preserving architectural legacy."
    },
    {
      icon: Leaf,
      title: "Sustainable Architecture",
      description: "Eco-friendly sustainable architecture solutions for a better tomorrow."
    },
    {
      icon: MapPin,
      title: "Urban Planning",
      description: "Comprehensive urban planning services for modern city development."
    },
  ];

  const stats = [
    { icon: Building2, value: "149+", label: "Projects Completed" },
    { icon: Clock, value: "15", label: "Years Experience" },
    { icon: Award, value: "40+", label: "Awards Won" },
    { icon: Users, value: "3", label: "Team Members" },
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section with Background Boxes */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-primary-dark">
        <div className="absolute inset-0 w-full h-full bg-primary-dark z-20 [mask-image:radial-gradient(transparent,white)] pointer-events-none" />
        <Boxes />

        <div className="container mx-auto px-4 relative z-30">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-5xl mx-auto"
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-primary-light via-foreground to-primary-light"
            >
              Raj Verma Space Designers
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl md:text-2xl text-foreground/80 mb-8 max-w-3xl mx-auto"
            >
              Transforming Spaces with Traditional and Modern Elements Design
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Link href="/portfolio">
                <Button size="lg" variant="default" className="group">
                  View Projects
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="outline">
                  Contact Us
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-6 h-10 border-2 border-primary-light rounded-full flex justify-center"
          >
            <div className="w-1 h-3 bg-primary-light rounded-full mt-2" />
          </motion.div>
        </motion.div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-background relative">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4 text-primary-light">
              Our Services
            </h2>
            <p className="text-foreground/70 text-lg max-w-2xl mx-auto">
              Comprehensive architectural solutions tailored to your vision
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group relative bg-primary-dark/50 backdrop-blur-sm border border-primary/20 rounded-xl p-6 hover:border-primary-light transition-all duration-300 hover:shadow-lg hover:shadow-primary/20"
              >
                <div className="mb-4">
                  <service.icon className="text-primary-light group-hover:scale-110 transition-transform" size={40} />
                </div>
                <h3 className="text-xl font-heading font-bold mb-3 text-foreground">
                  {service.title}
                </h3>
                <p className="text-foreground/70">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link href="/services">
              <Button variant="outline" size="lg">
                View All Services
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Stats Section with Pulse Beams */}
      <section className="relative py-24">
        <PulseBeams
          beams={beams}
          gradientColors={gradientColors}
          className="bg-primary-dark min-h-[600px]"
        >
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4 text-foreground">
                Our Achievements
              </h2>
              <p className="text-foreground/70 text-lg">
                15 years of architectural excellence
              </p>
            </motion.div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center bg-primary-dark/80 backdrop-blur-sm border border-primary/20 rounded-xl p-8 hover:border-primary-light transition-all duration-300"
                >
                  <stat.icon className="mx-auto mb-4 text-primary-light" size={48} />
                  <div className="text-5xl font-heading font-bold mb-2 text-primary-light">
                    {stat.value}
                  </div>
                  <div className="text-foreground/70">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </PulseBeams>
      </section>

      {/* About Preview Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6 text-primary-light">
                About Us
              </h2>
              <p className="text-foreground/80 text-lg mb-6">
                Raj Verma Space Designers was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Paschim Vihar, we have spent 15 years transforming this vision into reality through thoughtful design and meticulous execution.
              </p>
              <p className="text-foreground/70 mb-8">
                Innovative solutions for modern living challenges. Our team of 3 dedicated professionals has completed over 149 projects, earning 40+ awards for excellence in architectural design.
              </p>
              <Link href="/about">
                <Button variant="default" size="lg">
                  Learn More About Us
                </Button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square bg-gradient-to-br from-primary via-primary-dark to-background rounded-2xl overflow-hidden shadow-2xl">
                <div className="w-full h-full flex items-center justify-center">
                  <Building2 className="text-primary-light/20" size={200} />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(90,128,128,0.3),transparent_50%)]" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6 text-white">
              Ready to Start Your Project?
            </h2>
            <p className="text-white/90 text-lg mb-8">
              Let's collaborate to bring your architectural vision to life. Contact us today for a free consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-foreground">
                  Schedule Consultation
                </Button>
              </Link>
              <a href="tel:+911193794590">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
                  Call Now
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
