"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Award, Users, Building2, Target } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { PulseBeams } from "@/components/ui/pulse-beams";

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

export default function About() {
  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden pt-20">
        <PulseBeams className="opacity-30" />

        <div className="container-custom px-6 md:px-12 relative z-20">
          <motion.div
            initial="initial"
            animate="animate"
            className="max-w-4xl mx-auto text-center"
          >
            <motion.h1
              variants={fadeInUp}
              className="text-5xl md:text-7xl font-cardo font-bold mb-6 text-white"
            >
              Our Story
            </motion.h1>
            <motion.p
              variants={fadeInUp}
              className="text-xl md:text-2xl text-charcoal-200"
            >
              22 years of architectural excellence in Defence Colony
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="section-padding bg-charcoal-900">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6 text-charcoal-200 text-lg leading-relaxed"
            >
              <p>
                Creative Construction Consultants was founded with a singular vision: to create architecture that
                transcends the ordinary and enriches lives. Based in Defence Colony, we have spent 22 years transforming
                this vision into reality through thoughtful design and meticulous execution.
              </p>
              <p>
                What began as a passion for creating meaningful spaces has evolved into a comprehensive architectural
                practice serving clients across Delhi NCR and beyond. Today, with 49+ completed projects spanning 67,356
                sq.ft, we continue to push boundaries while honoring the fundamental principles of good design.
              </p>
              <p>
                Our journey has been marked by continuous learning, innovation, and an unwavering commitment to
                excellence. Each project we undertake is an opportunity to create something unique—a space that tells a
                story, serves a purpose, and stands the test of time.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Design Philosophy */}
      <section className="section-padding relative overflow-hidden">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-cardo font-bold mb-6 text-center text-white">
              Design Philosophy
            </h2>
            <p className="text-2xl text-coral-500 text-center mb-12 font-cardo italic">
              Timeless architecture rooted in contextual sensitivity
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
              {[
                {
                  title: "Contextually Responsive",
                  description: "Designed to harmonize with its surroundings",
                  icon: Building2
                },
                {
                  title: "Functionally Excellent",
                  description: "Optimized for how spaces are actually used",
                  icon: Target
                },
                {
                  title: "Aesthetically Refined",
                  description: "Beautiful in its simplicity and detail",
                  icon: Award
                },
                {
                  title: "Sustainably Conscious",
                  description: "Mindful of environmental impact",
                  icon: Users
                }
              ].map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="flex items-start space-x-4"
                >
                  <item.icon className="text-coral-500 flex-shrink-0 mt-1" size={32} />
                  <div>
                    <h3 className="text-xl font-cardo font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-charcoal-300">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-charcoal-900">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="card"
            >
              <h2 className="text-3xl font-cardo font-bold mb-6 text-white">Our Mission</h2>
              <p className="text-charcoal-200 leading-relaxed">
                To deliver architectural solutions that exceed expectations, enhance lives, and contribute positively to
                the built environment through innovative design, technical expertise, and unwavering commitment to quality.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="card"
            >
              <h2 className="text-3xl font-cardo font-bold mb-6 text-white">Our Vision</h2>
              <p className="text-charcoal-200 leading-relaxed">
                To be the most trusted architecture firm in Defence Colony, known for design excellence, client
                satisfaction, and meaningful contribution to urban development.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-cardo font-bold mb-4 text-white">Milestones</h2>
          </motion.div>

          <div className="max-w-4xl mx-auto space-y-8">
            {[
              { year: "2002", event: "Firm established in Defence Colony" },
              { year: "2007", event: "Completed 25th project milestone" },
              { year: "2012", event: "Expanded team to 15 professionals" },
              { year: "2021", event: "Won Construction World Architect of the Year" },
              { year: "Present", event: "49+ projects completed across 67,356 sq.ft" }
            ].map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex items-center space-x-6 group"
              >
                <div className="text-3xl font-cardo font-bold text-coral-500 min-w-[120px]">
                  {milestone.year}
                </div>
                <div className="h-px flex-grow bg-charcoal-800 group-hover:bg-coral-500 transition-colors"></div>
                <div className="text-lg text-charcoal-200 flex-grow-[2]">{milestone.event}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="section-padding bg-charcoal-900">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-cardo font-bold mb-4 text-white">
              Awards & Recognition
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { title: "Construction World Architect of the Year", year: "2022" },
              { title: "Trends Excellence Award for Architecture", year: "2021" },
              { title: "Archidesign Award for Sustainable Design", year: "2022" }
            ].map((award, index) => (
              <motion.div
                key={award.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="card text-center"
              >
                <Award className="text-coral-500 mx-auto mb-4" size={48} />
                <h3 className="text-xl font-cardo font-bold text-white mb-2">{award.title}</h3>
                <p className="text-charcoal-400">{award.year}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center card"
          >
            <h2 className="text-4xl md:text-5xl font-cardo font-bold mb-6 text-white">
              Let&apos;s Create Something Remarkable
            </h2>
            <p className="text-xl text-charcoal-300 mb-8">
              Ready to transform your vision into reality? We&apos;d love to hear about your project.
            </p>
            <Link href="/contact/">
              <button className="btn-primary group">
                Contact Us
                <ArrowRight className="inline-block ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </button>
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
