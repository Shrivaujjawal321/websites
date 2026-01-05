'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import AnimatedGrid from '@/components/ui/AnimatedGrid';
import CanvasReveal from '@/components/ui/CanvasReveal';

export default function AboutPage() {
  const milestones = [
    { year: '2011', title: 'Firm established in Chanakyapuri' },
    { year: '2016', title: 'Completed 25th project milestone' },
    { year: '2021', title: 'Expanded team to 6 professionals' },
    { year: '2021', title: 'Won IIA Award for Excellence in Architecture' },
    { year: 'Present', title: '39+ projects completed across 50,847 sq.ft' },
  ];

  const values = [
    {
      title: 'Contextually Responsive',
      description: 'Designed to harmonize with its surroundings',
      icon: '🏛️',
    },
    {
      title: 'Functionally Excellence',
      description: 'Optimized for how spaces are actually used',
      icon: '⚡',
    },
    {
      title: 'Aesthetically Refined',
      description: 'Beautiful in its simplicity and detail',
      icon: '✨',
    },
    {
      title: 'Sustainably Conscious',
      description: 'Mindful of environmental impact',
      icon: '🌱',
    },
    {
      title: 'Technologically Current',
      description: 'Leveraging latest tools and methods',
      icon: '🔬',
    },
  ];

  const awards = [
    {
      title: 'IIA Award for Excellence in Architecture',
      year: '2021',
    },
    {
      title: 'World Architecture Festival Award Nominee',
      year: '2023',
    },
  ];

  return (
    <div className="page-transition">
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        <AnimatedGrid className="opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-br from-dark-900 via-dark-900 to-primary/10" />
        <div className="absolute inset-0 noise-texture" />

        <div className="relative z-10 container mx-auto px-6 lg:px-12 pt-32 pb-20">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-block mb-6 px-4 py-2 bg-primary/10 border border-primary/30 rounded-full text-primary font-body text-sm tracking-wider uppercase"
            >
              About Us
            </motion.span>

            <h1 className="font-heading text-6xl md:text-7xl lg:text-8xl mb-6">
              Our Story
            </h1>

            <p className="text-xl md:text-2xl text-white/70 font-body">
              13 years of architectural excellence in Chanakyapuri
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="section relative">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <CanvasReveal revealFrom="left">
              <div className="relative h-[500px] rounded-2xl overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-electric-cyan/30" />
                <img
                  src="/images/about-hero.jpg"
                  alt="Contemporary Construction Consultants"
                  className="w-full h-full object-cover"
                />
              </div>
            </CanvasReveal>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-heading text-4xl md:text-5xl mb-6">
                Building Dreams Since 2011
              </h2>

              <div className="space-y-6 text-white/70 font-body leading-relaxed">
                <p>
                  Contemporary Construction Consultants was founded with a singular vision: to create
                  architecture that transcends the ordinary and enriches lives. Based in
                  Chanakyapuri, we have spent 13 years transforming this vision into reality through
                  thoughtful design and meticulous execution.
                </p>

                <p>
                  What began as a passion for creating meaningful spaces has evolved into a
                  comprehensive architectural practice serving clients across Delhi NCR and beyond.
                  Today, with 39+ completed projects spanning 50,847 sq.ft, we continue to push
                  boundaries while honoring the fundamental principles of good design.
                </p>

                <p>
                  Our journey has been marked by continuous learning, innovation, and an unwavering
                  commitment to excellence. Each project we undertake is an opportunity to create
                  something unique—a space that tells a story, serves a purpose, and stands the test
                  of time.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <span className="px-4 py-2 bg-primary/10 border border-primary/30 rounded-full text-primary text-sm font-body">
                  IIID Member
                </span>
                <span className="px-4 py-2 bg-primary/10 border border-primary/30 rounded-full text-primary text-sm font-body">
                  IGBC Certified
                </span>
                <span className="px-4 py-2 bg-primary/10 border border-primary/30 rounded-full text-primary text-sm font-body">
                  IIA Associate
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Design Philosophy Section */}
      <section className="section relative overflow-hidden">
        <AnimatedGrid className="opacity-20" gridSize={60} />

        <div className="container relative z-10">
          <div className="section-header">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="font-heading text-5xl md:text-6xl mb-4"
            >
              Design Philosophy
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-xl text-white/70 font-body max-w-3xl mx-auto"
            >
              Human-centric design focused on user experience
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto mb-16 text-center"
          >
            <p className="text-lg text-white/70 font-body leading-relaxed">
              At Contemporary Construction Consultants, we believe that great architecture emerges
              from a deep understanding of context, client needs, and the interplay between form and
              function. Our Sustainable Green Architecture approach ensures that every project we
              deliver is exceptional.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card gradient className="h-full p-8 text-center">
                  <div className="text-5xl mb-4">{value.icon}</div>
                  <h3 className="font-heading text-2xl mb-3">{value.title}</h3>
                  <p className="text-white/70 font-body">{value.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section relative">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <CanvasReveal revealFrom="left">
              <Card gradient className="h-full p-10">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary to-electric-cyan flex items-center justify-center mb-6">
                  <span className="text-3xl">🎯</span>
                </div>
                <h3 className="font-heading text-3xl mb-6">Our Mission</h3>
                <p className="text-white/70 font-body leading-relaxed">
                  To deliver architectural solutions that exceed expectations, enhance lives, and
                  contribute positively to the built environment through innovative design, technical
                  expertise, and unwavering commitment to quality.
                </p>
              </Card>
            </CanvasReveal>

            <CanvasReveal revealFrom="right">
              <Card gradient className="h-full p-10">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-electric-cyan to-electric-indigo flex items-center justify-center mb-6">
                  <span className="text-3xl">🔭</span>
                </div>
                <h3 className="font-heading text-3xl mb-6">Our Vision</h3>
                <p className="text-white/70 font-body leading-relaxed">
                  To be the most trusted architecture firm in Chanakyapuri, known for design
                  excellence, client satisfaction, and meaningful contribution to urban development.
                </p>
              </Card>
            </CanvasReveal>
          </div>
        </div>
      </section>

      {/* Milestones Timeline */}
      <section className="section relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-primary/5" />

        <div className="container relative z-10">
          <div className="section-header">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="font-heading text-5xl md:text-6xl mb-4"
            >
              Our Journey
            </motion.h2>
          </div>

          <div className="max-w-4xl mx-auto">
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative flex items-start mb-12 last:mb-0"
              >
                <div className="flex-shrink-0 w-24 text-right mr-8">
                  <span className="inline-block px-4 py-2 bg-primary/10 border border-primary/30 rounded-lg text-primary font-heading text-xl">
                    {milestone.year}
                  </span>
                </div>
                <div className="flex-grow pl-8 border-l-2 border-primary/30 pb-12 last:pb-0">
                  <div className="absolute left-[7.5rem] top-3 w-4 h-4 bg-primary rounded-full transform -translate-x-1/2 ring-4 ring-dark-900" />
                  <p className="text-lg font-body text-white/80">{milestone.title}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards Section */}
      <section className="section relative">
        <div className="container">
          <div className="section-header">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="font-heading text-5xl md:text-6xl mb-4"
            >
              Awards & Recognition
            </motion.h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {awards.map((award, index) => (
              <motion.div
                key={award.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card gradient className="p-8 text-center">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-electric-cyan mx-auto mb-6 flex items-center justify-center">
                    <span className="text-4xl">🏆</span>
                  </div>
                  <h3 className="font-heading text-2xl mb-3">{award.title}</h3>
                  <p className="text-primary font-body text-lg">{award.year}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section relative overflow-hidden">
        <AnimatedGrid className="opacity-30" />

        <div className="container relative z-10">
          <CanvasReveal revealFrom="bottom">
            <Card
              gradient
              hover={false}
              className="max-w-4xl mx-auto text-center p-12 md:p-16"
            >
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="font-heading text-4xl md:text-5xl mb-6"
              >
                Let's Create Something Remarkable
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-lg text-white/70 font-body mb-8 max-w-2xl mx-auto"
              >
                Ready to transform your vision into reality? We'd love to hear about your project.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <Button href="/contact/" size="lg">
                  Contact Us
                </Button>
              </motion.div>
            </Card>
          </CanvasReveal>
        </div>
      </section>
    </div>
  );
}
