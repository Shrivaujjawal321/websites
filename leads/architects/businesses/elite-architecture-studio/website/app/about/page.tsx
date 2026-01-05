"use client";

import { motion } from "framer-motion";
import { BackgroundPaths } from "@/components/ui/background-paths";
import { Award, Target, Eye, CheckCircle2 } from "lucide-react";

const milestones = [
  { year: "2003", event: "Firm established in Nehru Place" },
  { year: "2008", event: "Completed 25th project milestone" },
  { year: "2013", event: "Expanded team to 6 professionals" },
  { year: "2021", event: "Won HUDCO Design Award" },
  { year: "Present", event: "40+ projects completed across 53,418 sq.ft" },
];

const awards = [
  {
    name: "HUDCO Design Award",
    year: "2021",
  },
  {
    name: "Construction World Architect of the Year",
    year: "2024",
  },
  {
    name: "A+D Spectrum Foundation Architecture Award",
    year: "2022",
  },
];

const philosophy = [
  {
    icon: CheckCircle2,
    title: "Contextually Responsive",
    description: "Designed to harmonize with its surroundings",
  },
  {
    icon: CheckCircle2,
    title: "Functionally Excellent",
    description: "Optimized for how spaces are actually used",
  },
  {
    icon: CheckCircle2,
    title: "Aesthetically Refined",
    description: "Beautiful in its simplicity and detail",
  },
  {
    icon: CheckCircle2,
    title: "Sustainably Conscious",
    description: "Mindful of environmental impact",
  },
  {
    icon: CheckCircle2,
    title: "Technologically Current",
    description: "Leveraging latest tools and methods",
  },
];

const affiliations = [
  {
    name: "IIA",
    full: "Indian Institute of Architects",
    status: "Associate Member since 2012",
  },
  {
    name: "IIID",
    full: "Institute of Indian Interior Designers",
    status: "Member since 2020",
  },
  {
    name: "IGBC",
    full: "Indian Green Building Council",
    status: "Certified Professional since 2017",
  },
];

export default function About() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section with Background Paths */}
      <section className="relative min-h-[80vh] w-full flex items-center justify-center overflow-hidden bg-white dark:bg-dark-950">
        <div className="absolute inset-0">
          <BackgroundPaths title="Our Story" />
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-white dark:bg-dark-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-xl text-dark-700 dark:text-dark-200 leading-relaxed mb-6">
                Elite Architecture Studio was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Nehru Place, we have spent 21 years transforming this vision into reality through thoughtful design and meticulous execution.
              </p>
              <p className="text-xl text-dark-700 dark:text-dark-200 leading-relaxed mb-6">
                What began as a passion for creating meaningful spaces has evolved into a comprehensive architectural practice serving clients across Delhi NCR and beyond. Today, with 40+ completed projects spanning 53,418 sq.ft, we continue to push boundaries while honoring the fundamental principles of good design.
              </p>
              <p className="text-xl text-dark-700 dark:text-dark-200 leading-relaxed">
                Our journey has been marked by continuous learning, innovation, and an unwavering commitment to excellence. Each project we undertake is an opportunity to create something unique—a space that tells a story, serves a purpose, and stands the test of time.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Design Philosophy */}
      <section className="py-24 bg-dark-50 dark:bg-dark-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-fraunces font-bold text-4xl md:text-5xl text-dark-950 dark:text-white mb-4">
              Design Philosophy
            </h2>
            <p className="text-xl text-copper font-semibold mb-6">
              Innovative solutions for modern living challenges
            </p>
            <p className="text-lg text-dark-600 dark:text-dark-300 max-w-3xl mx-auto">
              At Elite Architecture Studio, we believe that great architecture emerges from a deep understanding of context, client needs, and the interplay between form and function. Our Neo-Classical approach ensures that every project we deliver is:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {philosophy.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-start gap-4"
              >
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-copper/10 flex items-center justify-center">
                    <item.icon className="text-copper" size={24} />
                  </div>
                </div>
                <div>
                  <h3 className="font-fraunces font-bold text-lg text-dark-950 dark:text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-dark-600 dark:text-dark-300">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-white dark:bg-dark-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-8 rounded-2xl bg-gradient-to-br from-copper to-bronze text-white"
            >
              <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center mb-6">
                <Target size={32} />
              </div>
              <h2 className="font-fraunces font-bold text-3xl mb-4">Our Mission</h2>
              <p className="text-lg leading-relaxed">
                To deliver architectural solutions that exceed expectations, enhance lives, and contribute positively to the built environment through innovative design, technical expertise, and unwavering commitment to quality.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-8 rounded-2xl bg-dark-900 dark:bg-dark-800 text-white"
            >
              <div className="w-16 h-16 rounded-full bg-copper/20 flex items-center justify-center mb-6">
                <Eye size={32} className="text-copper-300" />
              </div>
              <h2 className="font-fraunces font-bold text-3xl mb-4">Our Vision</h2>
              <p className="text-lg leading-relaxed">
                To be the most trusted architecture firm in Nehru Place, known for design excellence, client satisfaction, and meaningful contribution to urban development.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-24 bg-dark-50 dark:bg-dark-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-fraunces font-bold text-4xl md:text-5xl text-dark-950 dark:text-white mb-4">
              Our Journey
            </h2>
          </div>

          <div className="max-w-4xl mx-auto">
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative pl-8 pb-12 border-l-2 border-copper last:pb-0"
              >
                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-copper border-4 border-white dark:border-dark-950" />
                <div className="text-copper font-bold text-xl mb-2">{milestone.year}</div>
                <div className="text-dark-700 dark:text-dark-200 text-lg">{milestone.event}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards & Recognition */}
      <section className="py-24 bg-white dark:bg-dark-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-fraunces font-bold text-4xl md:text-5xl text-dark-950 dark:text-white mb-4">
              Awards & Recognition
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {awards.map((award, index) => (
              <motion.div
                key={award.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center p-8 rounded-2xl bg-dark-50 dark:bg-dark-800 border border-copper/20"
              >
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-copper to-bronze flex items-center justify-center">
                  <Award className="text-white" size={40} />
                </div>
                <h3 className="font-fraunces font-bold text-xl text-dark-950 dark:text-white mb-2">
                  {award.name}
                </h3>
                <p className="text-copper font-semibold">{award.year}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials & Affiliations */}
      <section className="py-24 bg-dark-50 dark:bg-dark-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-fraunces font-bold text-4xl md:text-5xl text-dark-950 dark:text-white mb-4">
              Credentials & Affiliations
            </h2>
            <p className="text-copper font-semibold text-lg mb-2">Council of Architecture</p>
            <p className="text-dark-600 dark:text-dark-300">Registration Number: CA/53294/2005</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {affiliations.map((affiliation, index) => (
              <motion.div
                key={affiliation.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center p-8 rounded-2xl bg-white dark:bg-dark-900 border border-dark-200 dark:border-dark-700"
              >
                <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-copper/10 flex items-center justify-center">
                  <span className="font-fraunces font-bold text-3xl text-copper">
                    {affiliation.name}
                  </span>
                </div>
                <h3 className="font-semibold text-lg text-dark-950 dark:text-white mb-2">
                  {affiliation.full}
                </h3>
                <p className="text-dark-600 dark:text-dark-300 text-sm">{affiliation.status}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-copper to-bronze text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="font-fraunces font-bold text-4xl md:text-5xl mb-6">
              Let's Create Something Remarkable
            </h2>
            <p className="text-xl mb-8">
              Ready to transform your vision into reality? We'd love to hear about your project.
            </p>
            <a
              href="/contact"
              className="px-8 py-4 bg-white text-copper rounded-lg font-semibold text-lg hover:shadow-2xl transition-all duration-300 inline-block"
            >
              Contact Us
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
