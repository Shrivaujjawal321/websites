"use client";

import { motion } from "framer-motion";
import { DottedSurface } from "@/components/ui/dotted-surface";
import { Award, Users, Briefcase, Target } from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Sustainable Design",
    description: "We prioritize environmentally responsible and resource-efficient design throughout the building's life-cycle",
  },
  {
    icon: Award,
    title: "Excellence",
    description: "Commitment to delivering exceptional quality in every project we undertake",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "Working closely with clients to transform their vision into reality",
  },
  {
    icon: Briefcase,
    title: "Innovation",
    description: "Embracing cutting-edge design solutions while respecting cultural heritage",
  },
];

const credentials = [
  { number: "116+", label: "Completed Projects" },
  { number: "3", label: "Professional Team Members" },
  { number: "23", label: "Years of Experience" },
];

export default function About() {
  return (
    <main className="pt-20">
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
        <DottedSurface className="opacity-30" />
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">
              About Anita Menon
              <br />
              <span className="text-primary">Design Workshop</span>
            </h1>
            <p className="text-xl text-foreground/70 leading-relaxed">
              Crafting architectural excellence since 2000
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-foreground/70 leading-relaxed text-lg">
                <p>
                  Anita Menon Design Workshop was founded with a singular vision: to create
                  architecture that transcends the ordinary and enriches lives. Based in
                  Preet Vihar, we have spent 23 years transforming this vision into reality
                  through thoughtful design and meticulous execution.
                </p>
                <p>
                  Our approach centers on sustainable design that respects both environment
                  and culture. We believe that great architecture emerges from the careful
                  balance of functionality, aesthetics, and environmental responsibility.
                </p>
                <p>
                  Every project we undertake is a unique journey, shaped by the aspirations
                  of our clients and the context of its location. Our team of dedicated
                  professionals brings together expertise, creativity, and a deep commitment
                  to excellence.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-lg overflow-hidden bg-muted">
                <img
                  src="/images/about-hero.png"
                  alt="About Anita Menon Design Workshop"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -left-8 bg-primary text-primary-foreground p-8 rounded-lg shadow-xl">
                <div className="text-5xl font-display font-bold mb-2">23</div>
                <div className="text-sm uppercase tracking-wider">Years of Excellence</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
              Our Credentials
            </h2>
            <p className="text-foreground/70 max-w-2xl mx-auto text-lg">
              A track record of excellence in architectural design
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {credentials.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center p-8 bg-background rounded-lg border border-border"
              >
                <div className="text-5xl md:text-6xl font-display font-bold text-primary mb-3">
                  {item.number}
                </div>
                <div className="text-foreground/70 font-medium">{item.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
              Our Values
            </h2>
            <p className="text-foreground/70 max-w-2xl mx-auto text-lg">
              The principles that guide our work and define our approach
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex gap-6 p-6 border border-border rounded-lg hover:border-primary transition-colors"
              >
                <div className="shrink-0">
                  <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center">
                    <value.icon className="w-7 h-7 text-primary" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-display font-semibold mb-2">
                    {value.title}
                  </h3>
                  <p className="text-foreground/70 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
              Let's Create Something Extraordinary Together
            </h2>
            <p className="text-xl text-primary-foreground/90 mb-10">
              We're committed to bringing your vision to life with creativity, precision, and care
            </p>
            <a
              href="/contact"
              className="inline-block px-8 py-4 bg-secondary text-secondary-foreground rounded-md font-medium hover:bg-secondary/90 transition-all"
            >
              Start Your Project
            </a>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
