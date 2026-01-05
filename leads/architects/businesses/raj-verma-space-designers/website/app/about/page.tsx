"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Building2, Users, Award, Target, Eye, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function About() {
  const credentials = [
    { icon: Building2, label: "149+ Completed Projects", color: "text-primary-light" },
    { icon: Users, label: "3 Professional Team Members", color: "text-primary-light" },
    { icon: Award, label: "15 Years of Experience", color: "text-primary-light" },
  ];

  const values = [
    {
      icon: Target,
      title: "Excellence",
      description: "We strive for perfection in every project, delivering designs that exceed expectations and stand the test of time."
    },
    {
      icon: Eye,
      title: "Innovation",
      description: "Embracing cutting-edge technology and creative thinking to bring fresh perspectives to architectural challenges."
    },
    {
      icon: Heart,
      title: "Sustainability",
      description: "Committed to eco-friendly practices and sustainable design solutions for a better future."
    },
  ];

  return (
    <div className="min-h-screen bg-background pt-20">
      {/* Hero Section */}
      <section className="relative py-24 bg-primary-dark overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(90,128,128,0.3),transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(90,128,128,0.2),transparent_50%)]" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-5xl md:text-7xl font-heading font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-primary-light via-foreground to-primary-light">
              About Raj Verma Space Designers
            </h1>
            <p className="text-xl text-foreground/80">
              Crafting architectural excellence since 2000
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story Section */}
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
                Our Story
              </h2>
              <p className="text-foreground/80 text-lg mb-6">
                Raj Verma Space Designers was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Paschim Vihar, we have spent 15 years transforming this vision into reality through thoughtful design and meticulous execution.
              </p>
              <p className="text-foreground/70 mb-6">
                Innovative solutions for modern living challenges - this philosophy drives everything we do. From commercial spaces to heritage conservation, from sustainable architecture to urban planning, we bring passion and expertise to every project.
              </p>
              <p className="text-foreground/70">
                Our team of dedicated professionals combines traditional craftsmanship with modern technology, ensuring that each project is not just a structure, but a legacy that stands the test of time.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[4/3] bg-gradient-to-br from-primary via-primary-dark to-background rounded-2xl overflow-hidden shadow-2xl">
                <div className="w-full h-full flex items-center justify-center">
                  <Building2 className="text-primary-light/20" size={200} />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Credentials Section */}
      <section className="py-24 bg-primary-dark">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4 text-primary-light">
              Our Credentials
            </h2>
            <p className="text-foreground/70 text-lg">
              A legacy of excellence and achievement
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {credentials.map((credential, index) => (
              <motion.div
                key={credential.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-background/50 backdrop-blur-sm border border-primary/20 rounded-xl p-8 text-center hover:border-primary-light transition-all duration-300 hover:shadow-lg hover:shadow-primary/20"
              >
                <credential.icon className={`mx-auto mb-4 ${credential.color}`} size={48} />
                <p className="text-foreground font-semibold text-lg">
                  {credential.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4 text-primary-light">
              Our Values
            </h2>
            <p className="text-foreground/70 text-lg max-w-2xl mx-auto">
              The principles that guide our work and define our approach to architecture
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-primary-dark/50 backdrop-blur-sm border border-primary/20 rounded-xl p-8 hover:border-primary-light transition-all duration-300 hover:shadow-lg hover:shadow-primary/20"
              >
                <value.icon className="text-primary-light mb-4" size={40} />
                <h3 className="text-2xl font-heading font-bold mb-4 text-foreground">
                  {value.title}
                </h3>
                <p className="text-foreground/70">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6 text-white">
              Let's Work Together
            </h2>
            <p className="text-white/90 text-lg mb-8">
              Ready to bring your architectural vision to life? Contact us today to discuss your project.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-foreground">
                  Get in Touch
                </Button>
              </Link>
              <Link href="/portfolio">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
                  View Our Work
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
