"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Award, Users, Building2, ArrowRight, Target, Eye } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-moonstone text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Story</h1>
            <p className="text-xl md:text-2xl text-moonstone-light max-w-3xl mx-auto">
              11 years of architectural excellence in Malviya Nagar
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="prose prose-lg max-w-none"
          >
            <p className="text-lg text-neutral-700 leading-relaxed mb-6">
              Saket Construction Consultants was founded with a singular vision: to create
              architecture that transcends the ordinary and enriches lives. Based in Malviya
              Nagar, we have spent 11 years transforming this vision into reality through
              thoughtful design and meticulous execution.
            </p>
            <p className="text-lg text-neutral-700 leading-relaxed mb-6">
              What began as a passion for creating meaningful spaces has evolved into a
              comprehensive architectural practice serving clients across Delhi NCR and
              beyond. Today, with 126+ completed projects spanning 334,917 sq.ft, we continue
              to push boundaries while honoring the fundamental principles of good design.
            </p>
            <p className="text-lg text-neutral-700 leading-relaxed">
              Our journey has been marked by continuous learning, innovation, and an
              unwavering commitment to excellence. Each project we undertake is an opportunity
              to create something unique—a space that tells a story, serves a purpose, and
              stands the test of time.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Design Philosophy Section */}
      <section className="py-20 bg-neutral-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-6">
              Design Philosophy
            </h2>
            <p className="text-xl text-moonstone-primary font-semibold italic">
              Timeless architecture rooted in contextual sensitivity
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            <PhilosophyCard
              title="Contextually Responsive"
              description="Designed to harmonize with its surroundings"
            />
            <PhilosophyCard
              title="Functionally Excellent"
              description="Optimized for how spaces are actually used"
            />
            <PhilosophyCard
              title="Aesthetically Refined"
              description="Beautiful in its simplicity and detail"
            />
            <PhilosophyCard
              title="Sustainably Conscious"
              description="Mindful of environmental impact"
            />
            <PhilosophyCard
              title="Technologically Current"
              description="Leveraging latest tools and methods"
            />
            <PhilosophyCard
              title="Minimalist Approach"
              description="Every element serves a purpose"
            />
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-moonstone-primary/10 p-8 rounded-2xl"
            >
              <Target className="w-12 h-12 text-moonstone-primary mb-4" />
              <h3 className="text-3xl font-bold text-neutral-900 mb-4">Our Mission</h3>
              <p className="text-lg text-neutral-700">
                To deliver architectural solutions that exceed expectations, enhance lives, and
                contribute positively to the built environment through innovative design,
                technical expertise, and unwavering commitment to quality.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-moonstone-dark/10 p-8 rounded-2xl"
            >
              <Eye className="w-12 h-12 text-moonstone-dark mb-4" />
              <h3 className="text-3xl font-bold text-neutral-900 mb-4">Our Vision</h3>
              <p className="text-lg text-neutral-700">
                To be the most trusted architecture firm in Malviya Nagar, known for design
                excellence, client satisfaction, and meaningful contribution to urban
                development.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-20 bg-neutral-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-center mb-16"
          >
            Our Journey
          </motion.h2>

          <div className="space-y-8">
            <MilestoneCard year="2013" title="Firm established in Malviya Nagar" />
            <MilestoneCard year="2018" title="Completed 25th project milestone" />
            <MilestoneCard year="2020" title="Won A+D Spectrum Foundation Architecture Award" />
            <MilestoneCard year="2021" title="Won HUDCO Design Award" />
            <MilestoneCard year="2023" title="Expanded team to 3 professionals" />
            <MilestoneCard year="2024" title="Won IIA Award for Excellence in Architecture" />
            <MilestoneCard year="Present" title="126+ projects completed across 334,917 sq.ft" />
          </div>
        </div>
      </section>

      {/* Awards & Recognition */}
      <section className="py-20 bg-neutral-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-4">
              Awards & Recognition
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <AwardCard title="HUDCO Design Award" year="2021" />
            <AwardCard title="IIA Award for Excellence in Architecture" year="2024" />
            <AwardCard title="A+D Spectrum Foundation Architecture Award" year="2020" />
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-neutral-900 mb-8">
              Credentials & Affiliations
            </h2>
            <div className="bg-neutral-100 p-8 rounded-2xl">
              <p className="text-lg text-neutral-700 mb-2">
                <strong>Council of Architecture</strong>
              </p>
              <p className="text-moonstone-primary font-semibold text-xl mb-6">
                Registration Number: CA/29135/2005
              </p>
              <p className="text-lg text-neutral-700 mb-2">
                <strong>Professional Memberships</strong>
              </p>
              <p className="text-moonstone-primary font-semibold text-xl">
                IIA - Associate Member since 2015
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-moonstone text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Let's Create Something Remarkable
            </h2>
            <p className="text-xl mb-8">
              Ready to transform your vision into reality? We'd love to hear about your
              project.
            </p>
            <Link href="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 bg-white text-moonstone-primary hover:bg-neutral-100 rounded-full font-semibold text-lg transition duration-200 inline-flex items-center gap-2"
              >
                Contact Us
                <ArrowRight size={24} />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

function PhilosophyCard({ title, description }: { title: string; description: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-moonstone-primary"
    >
      <h3 className="text-xl font-bold text-neutral-900 mb-2">{title}</h3>
      <p className="text-neutral-600">{description}</p>
    </motion.div>
  );
}

function MilestoneCard({ year, title }: { year: string; title: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="flex items-center gap-6 bg-neutral-800 p-6 rounded-xl"
    >
      <div className="text-moonstone-primary font-bold text-3xl min-w-[120px]">{year}</div>
      <div className="text-white text-lg">{title}</div>
    </motion.div>
  );
}

function AwardCard({ title, year }: { title: string; year: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      className="bg-white p-8 rounded-xl shadow-lg text-center"
    >
      <Award className="w-16 h-16 text-moonstone-primary mx-auto mb-4" />
      <h3 className="text-xl font-bold text-neutral-900 mb-2">{title}</h3>
      <p className="text-moonstone-primary font-semibold text-lg">{year}</p>
    </motion.div>
  );
}
