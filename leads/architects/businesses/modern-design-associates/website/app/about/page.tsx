"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { BackgroundPaths } from "@/components/ui/background-paths";
import { Button } from "@/components/ui/button";
import { ArrowRight, Award, Building, Users, TrendingUp } from "lucide-react";

const milestones = [
  { year: "2000", title: "Firm established in Green Park" },
  { year: "2005", title: "Completed 25th project milestone" },
  { year: "2010", title: "Expanded team to 14 professionals" },
  { year: "2021", title: "Won IIA Award for Excellence in Architecture" },
  { year: "Present", title: "72+ projects completed across 155,579 sq.ft" },
];

const values = [
  {
    icon: <Building className="w-8 h-8" />,
    title: "Contextually Responsive",
    description: "Designed to harmonize with its surroundings",
  },
  {
    icon: <Award className="w-8 h-8" />,
    title: "Functionally Excellent",
    description: "Optimized for how spaces are actually used",
  },
  {
    icon: <TrendingUp className="w-8 h-8" />,
    title: "Aesthetically Refined",
    description: "Beautiful in its simplicity and detail",
  },
  {
    icon: <Users className="w-8 h-8" />,
    title: "Sustainably Conscious",
    description: "Mindful of environmental impact",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section with Background Paths */}
      <BackgroundPaths title="Our Story">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="font-ruda text-lg md:text-xl text-dark/70 max-w-2xl mx-auto mb-8"
        >
          24 years of architectural excellence in Green Park
        </motion.p>
      </BackgroundPaths>

      {/* Our Story Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="font-ruda text-lg text-dark/80 leading-relaxed mb-6">
                Modern Design Associates was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Green Park, we have spent 24 years transforming this vision into reality through thoughtful design and meticulous execution.
              </p>
              <p className="font-ruda text-lg text-dark/80 leading-relaxed mb-6">
                What began as a passion for creating meaningful spaces has evolved into a comprehensive architectural practice serving clients across Delhi NCR and beyond. Today, with 72+ completed projects spanning 155,579 sq.ft, we continue to push boundaries while honoring the fundamental principles of good design.
              </p>
              <p className="font-ruda text-lg text-dark/80 leading-relaxed">
                Our journey has been marked by continuous learning, innovation, and an unwavering commitment to excellence. Each project we undertake is an opportunity to create something unique—a space that tells a story, serves a purpose, and stands the test of time.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Design Philosophy Section */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-brick/5 to-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-sanchez text-4xl md:text-5xl font-bold text-dark mb-6">
              Design Philosophy
            </h2>
            <p className="font-ruda text-xl text-brick max-w-2xl mx-auto mb-8">
              Innovative solutions for modern living challenges
            </p>
            <p className="font-ruda text-lg text-dark/70 max-w-3xl mx-auto">
              At Modern Design Associates, we believe that great architecture emerges from a deep understanding of context, client needs, and the interplay between form and function. Our Industrial Chic approach ensures that every project we deliver is:
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 text-center border border-brick/10"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-brick/10 text-brick mb-4">
                  {value.icon}
                </div>
                <h3 className="font-sanchez text-lg font-bold text-dark mb-2">
                  {value.title}
                </h3>
                <p className="font-ruda text-sm text-dark/70">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-gradient-to-br from-brick to-terracotta text-white p-8 md:p-12 rounded-2xl shadow-xl"
            >
              <h2 className="font-sanchez text-3xl md:text-4xl font-bold mb-6">
                Our Mission
              </h2>
              <p className="font-ruda text-lg leading-relaxed">
                To deliver architectural solutions that exceed expectations, enhance lives, and contribute positively to the built environment through innovative design, technical expertise, and unwavering commitment to quality.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-dark text-white p-8 md:p-12 rounded-2xl shadow-xl"
            >
              <h2 className="font-sanchez text-3xl md:text-4xl font-bold mb-6">
                Our Vision
              </h2>
              <p className="font-ruda text-lg leading-relaxed">
                To be the most trusted architecture firm in Green Park, known for design excellence, client satisfaction, and meaningful contribution to urban development.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Milestones Timeline */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-brick/5 to-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-sanchez text-4xl md:text-5xl font-bold text-dark mb-4">
              Milestones
            </h2>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex gap-6 mb-8 last:mb-0"
              >
                <div className="flex-shrink-0 w-24 md:w-32">
                  <span className="font-sanchez text-2xl md:text-3xl font-bold text-brick">
                    {milestone.year}
                  </span>
                </div>
                <div className="flex-grow pt-2">
                  <div className="relative pl-8 pb-8 last:pb-0">
                    <div className="absolute left-0 top-3 w-4 h-4 rounded-full bg-brick border-4 border-white shadow-lg" />
                    <div className="absolute left-2 top-7 bottom-0 w-0.5 bg-brick/30 last:hidden" />
                    <p className="font-ruda text-lg text-dark/80">
                      {milestone.title}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="font-sanchez text-4xl md:text-5xl font-bold text-dark mb-12 text-center">
              Credentials & Affiliations
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div className="bg-gradient-to-br from-brick/10 to-terracotta/10 p-8 rounded-2xl border border-brick/20">
                <h3 className="font-sanchez text-xl font-bold text-dark mb-2">
                  Council of Architecture
                </h3>
                <p className="font-ruda text-dark/70">
                  Registration Number: CA/54955/2001
                </p>
              </div>

              <div className="bg-gradient-to-br from-brick/10 to-terracotta/10 p-8 rounded-2xl border border-brick/20">
                <h3 className="font-sanchez text-xl font-bold text-dark mb-4">
                  Professional Memberships
                </h3>
                <ul className="font-ruda text-dark/70 space-y-2">
                  <li><strong>IIID:</strong> Member since 2015</li>
                  <li><strong>IIA:</strong> Associate Member since 2016</li>
                </ul>
              </div>
            </div>

            <div className="bg-gradient-to-br from-brick to-terracotta text-white p-8 md:p-12 rounded-2xl shadow-xl text-center">
              <Award className="w-16 h-16 mx-auto mb-6" />
              <h3 className="font-sanchez text-2xl md:text-3xl font-bold mb-3">
                IIA Award for Excellence in Architecture
              </h3>
              <p className="font-ruda text-xl">
                Year: 2023
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-dark text-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-sanchez text-4xl md:text-5xl font-bold mb-6">
              Let's Create Something Remarkable
            </h2>
            <p className="font-ruda text-xl text-white/80 mb-8 max-w-2xl mx-auto">
              Ready to transform your vision into reality? We'd love to hear about your project.
            </p>
            <Link href="/contact">
              <Button className="bg-brick hover:bg-brick/90 text-white px-10 py-6 text-lg font-semibold rounded-lg shadow-lg">
                Contact Us
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
