"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Award, Target, Eye, CheckCircle, Users } from "lucide-react";

export default function AboutPage() {
  const milestones = [
    { year: "2016", event: "Firm established in Defence Colony" },
    { year: "2021", event: "Completed 25th project milestone" },
    { year: "2026", event: "Expanded team to 5 professionals" },
    { year: "2021", event: "Won IIA Award for Excellence in Architecture" },
    { year: "Present", event: "77+ projects completed across 98,852 sq.ft" },
  ];

  const principles = [
    {
      title: "Contextually Responsive",
      description: "Designed to harmonize with its surroundings",
      icon: <Target size={32} className="text-primary" />,
    },
    {
      title: "Functionally Excellent",
      description: "Optimized for how spaces are actually used",
      icon: <CheckCircle size={32} className="text-primary" />,
    },
    {
      title: "Aesthetically Refined",
      description: "Beautiful in its simplicity and detail",
      icon: <Award size={32} className="text-primary" />,
    },
    {
      title: "Sustainably Conscious",
      description: "Mindful of environmental impact",
      icon: <Eye size={32} className="text-primary" />,
    },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-dark to-dark-light text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-7xl font-poppins font-bold mb-6">
              Our Story
            </h1>
            <p className="text-xl md:text-2xl text-metallic font-manrope">
              8 years of architectural excellence in Defence Colony
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <div className="prose prose-lg max-w-none">
              <p className="text-lg text-dark/80 font-manrope leading-relaxed mb-6">
                Greater Kailash Architectural Services was founded with a singular vision: to create
                architecture that transcends the ordinary and enriches lives. Based in Defence Colony,
                we have spent 8 years transforming this vision into reality through thoughtful design
                and meticulous execution.
              </p>
              <p className="text-lg text-dark/80 font-manrope leading-relaxed mb-6">
                What began as a passion for creating meaningful spaces has evolved into a comprehensive
                architectural practice serving clients across Delhi NCR and beyond. Today, with 77+
                completed projects spanning 98,852 sq.ft, we continue to push boundaries while honoring
                the fundamental principles of good design.
              </p>
              <p className="text-lg text-dark/80 font-manrope leading-relaxed">
                Our journey has been marked by continuous learning, innovation, and an unwavering
                commitment to excellence. Each project we undertake is an opportunity to create
                something unique—a space that tells a story, serves a purpose, and stands the test of time.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Design Philosophy Section */}
      <section className="py-20 bg-metallic/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-poppins font-bold text-dark mb-4">
              Design Philosophy
            </h2>
            <p className="text-xl text-dark/60 font-manrope max-w-3xl mx-auto">
              Innovative solutions for modern living challenges
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto mb-12"
          >
            <p className="text-lg text-dark/80 font-manrope leading-relaxed text-center">
              At Greater Kailash Architectural Services, we believe that great architecture emerges
              from a deep understanding of context, client needs, and the interplay between form and
              function. Our Sustainable Green Architecture approach ensures that every project we
              deliver is:
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {principles.map((principle, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <div className="mb-4">{principle.icon}</div>
                <h3 className="text-xl font-poppins font-bold text-dark mb-3">
                  {principle.title}
                </h3>
                <p className="text-dark/70 font-manrope">{principle.description}</p>
              </motion.div>
            ))}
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
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-primary/5 p-8 rounded-lg border-l-4 border-primary"
            >
              <h2 className="text-3xl font-poppins font-bold text-dark mb-4">Our Mission</h2>
              <p className="text-lg text-dark/80 font-manrope leading-relaxed">
                To deliver architectural solutions that exceed expectations, enhance lives, and
                contribute positively to the built environment through innovative design, technical
                expertise, and unwavering commitment to quality.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-metallic/10 p-8 rounded-lg border-l-4 border-metallic-dark"
            >
              <h2 className="text-3xl font-poppins font-bold text-dark mb-4">Our Vision</h2>
              <p className="text-lg text-dark/80 font-manrope leading-relaxed">
                To be the most trusted architecture firm in Defence Colony, known for design
                excellence, client satisfaction, and meaningful contribution to urban development.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Milestones Section */}
      <section className="py-20 bg-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-poppins font-bold mb-4">Milestones</h2>
            <p className="text-xl text-metallic font-manrope">Our journey over the years</p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-start gap-8 mb-8 pb-8 border-b border-metallic/20 last:border-0"
              >
                <div className="flex-shrink-0 w-24">
                  <span className="text-2xl font-poppins font-bold text-primary">
                    {milestone.year}
                  </span>
                </div>
                <div className="flex-grow">
                  <p className="text-lg text-metallic font-manrope">{milestone.event}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials Section */}
      <section className="py-20 bg-metallic/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-poppins font-bold text-dark mb-4">
              Credentials & Affiliations
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-lg shadow-lg text-center"
            >
              <h3 className="text-2xl font-poppins font-bold text-dark mb-3">
                Council of Architecture
              </h3>
              <p className="text-lg text-primary font-manrope font-semibold">
                Registration Number: CA/79772/2015
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-lg shadow-lg text-center"
            >
              <h3 className="text-2xl font-poppins font-bold text-dark mb-3">
                Professional Memberships
              </h3>
              <p className="text-lg text-dark/80 font-manrope">
                <strong>IIID:</strong> Member since 2021
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Awards Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-poppins font-bold text-dark mb-4">
              Awards & Recognition
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto bg-gradient-to-br from-primary to-primary-dark p-8 rounded-lg shadow-xl text-center text-white"
          >
            <Award size={64} className="mx-auto mb-4" />
            <h3 className="text-2xl font-poppins font-bold mb-2">
              IIA Award for Excellence in Architecture
            </h3>
            <p className="text-lg text-white/90 font-manrope">Year: 2021</p>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-primary-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-poppins font-bold mb-6">
              Let's Create Something Remarkable
            </h2>
            <p className="text-xl text-white/90 font-manrope mb-8 max-w-3xl mx-auto">
              Ready to transform your vision into reality? We'd love to hear about your project.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary hover:bg-metallic transition duration-200 rounded-md font-manrope font-semibold text-lg shadow-lg"
            >
              Contact Us <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
