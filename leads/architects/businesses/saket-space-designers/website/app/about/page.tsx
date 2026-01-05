"use client";

import { motion } from "framer-motion";
import { Building2, Users, Award, Target, Eye, Heart } from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Innovation",
    description: "Pushing boundaries with creative architectural solutions",
  },
  {
    icon: Eye,
    title: "Vision",
    description: "Seeing possibilities where others see limitations",
  },
  {
    icon: Heart,
    title: "Passion",
    description: "Dedicated to creating spaces that inspire and endure",
  },
];

const achievements = [
  { number: "130+", label: "Completed Projects" },
  { number: "9", label: "Professional Team Members" },
  { number: "25", label: "Years of Experience" },
  { number: "40", label: "Awards & Recognition" },
];

export default function About() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-32 bg-gradient-to-b from-background via-primary/5 to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6">
              About <span className="text-primary">Saket Space Designers</span>
            </h1>
            <p className="text-xl text-foreground/70 leading-relaxed">
              Timeless architecture rooted in contextual sensitivity
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Our <span className="text-primary">Story</span>
              </h2>
              <div className="space-y-4 text-foreground/70 text-lg leading-relaxed">
                <p>
                  Saket Space Designers was founded with a singular vision: to create
                  architecture that transcends the ordinary and enriches lives. Based
                  in Saket, we have spent 25 years transforming this vision into
                  reality through thoughtful design and meticulous execution.
                </p>
                <p>
                  Our approach combines traditional architectural principles with
                  contemporary innovation, resulting in spaces that are both timeless
                  and forward-thinking. We believe that great architecture should not
                  only be aesthetically pleasing but also functionally superior and
                  environmentally responsible.
                </p>
                <p>
                  Every project we undertake is a testament to our commitment to
                  excellence, sustainability, and client satisfaction. We don't just
                  design buildings; we create experiences that enhance the quality of
                  life for those who inhabit them.
                </p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              <img
                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=400&h=500&fit=crop"
                alt="Architecture 1"
                className="rounded-lg shadow-lg h-64 w-full object-cover"
              />
              <img
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=500&fit=crop"
                alt="Architecture 2"
                className="rounded-lg shadow-lg h-64 w-full object-cover mt-8"
              />
              <img
                src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&h=500&fit=crop"
                alt="Architecture 3"
                className="rounded-lg shadow-lg h-64 w-full object-cover"
              />
              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400&h=500&fit=crop"
                alt="Architecture 4"
                className="rounded-lg shadow-lg h-64 w-full object-cover mt-8"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-20 bg-gradient-to-b from-background to-primary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Our <span className="text-primary">Credentials</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center p-6 bg-background rounded-lg border border-primary/20 hover:border-primary/40 transition-colors"
              >
                <div className="text-5xl font-bold text-primary mb-2">
                  {achievement.number}
                </div>
                <div className="text-foreground/70 font-medium">
                  {achievement.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Our <span className="text-primary">Values</span>
            </h2>
            <p className="text-foreground/70 text-lg max-w-2xl mx-auto">
              The principles that guide every project we undertake
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-8 bg-gradient-to-br from-primary/5 to-background rounded-lg border border-primary/20 hover:border-primary/40 transition-all duration-300 hover:shadow-xl"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
                  <value.icon className="text-primary" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  {value.title}
                </h3>
                <p className="text-foreground/70 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gradient-to-b from-background to-primary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="p-8 bg-background rounded-lg border border-primary/20"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
                <Target className="text-primary" size={32} />
              </div>
              <h3 className="text-3xl font-bold text-foreground mb-4">
                Our Mission
              </h3>
              <p className="text-foreground/70 text-lg leading-relaxed">
                To create exceptional architectural solutions that blend form and
                function, pushing the boundaries of design while maintaining the
                highest standards of sustainability and client satisfaction.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="p-8 bg-background rounded-lg border border-primary/20"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
                <Eye className="text-primary" size={32} />
              </div>
              <h3 className="text-3xl font-bold text-foreground mb-4">
                Our Vision
              </h3>
              <p className="text-foreground/70 text-lg leading-relaxed">
                To be recognized as the leading architectural firm in Delhi NCR,
                renowned for our innovative designs, sustainable practices, and
                unwavering commitment to creating spaces that inspire and endure.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
