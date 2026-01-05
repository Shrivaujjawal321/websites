"use client";

import { motion } from "framer-motion";
import { AnimatedTooltip } from "@/components/ui/animated-tooltip";
import { Award, Target, Eye, Calendar } from "lucide-react";
import Link from "next/link";

export default function AboutPage() {
  const team = [
    {
      id: 1,
      name: "Principal Architect",
      designation: "Lead Designer",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop",
    },
    {
      id: 2,
      name: "Senior Architect",
      designation: "Project Manager",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop",
    },
    {
      id: 3,
      name: "Design Architect",
      designation: "Conceptual Design",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop",
    },
    {
      id: 4,
      name: "Technical Architect",
      designation: "Technical Director",
      image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&h=400&fit=crop",
    },
  ];

  const milestones = [
    { year: "2014", event: "Firm established in Shahdara" },
    { year: "2019", event: "Completed 25th project milestone" },
    { year: "2021", event: "Won World Architecture Festival Award Nominee" },
    { year: "2024", event: "Expanded team to 4 professionals" },
    { year: "Present", event: "49+ projects completed across 359,921 sq.ft" },
  ];

  const awards = [
    {
      title: "World Architecture Festival Award Nominee",
      year: "2018",
    },
    {
      title: "GRIHA Exemplary Performance Award",
      year: "2018",
    },
    {
      title: "Archidesign Award for Sustainable Design",
      year: "2019",
    },
  ];

  return (
    <div className="bg-dark min-h-screen">
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-dark via-dark-light to-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-heading text-white mb-6">
              Our <span className="text-primary">Story</span>
            </h1>
            <p className="text-xl text-gray-400 font-body">
              10 years of architectural excellence in Shahdara
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6 text-gray-300 font-body text-lg leading-relaxed"
          >
            <p>
              Innovative Architect & Associates was founded with a singular vision: to create architecture that
              transcends the ordinary and enriches lives. Based in Shahdara, we have spent 10 years transforming this
              vision into reality through thoughtful design and meticulous execution.
            </p>
            <p>
              What began as a passion for creating meaningful spaces has evolved into a comprehensive architectural
              practice serving clients across Delhi NCR and beyond. Today, with 49+ completed projects spanning 359,921
              sq.ft, we continue to push boundaries while honoring the fundamental principles of good design.
            </p>
            <p>
              Our journey has been marked by continuous learning, innovation, and an unwavering commitment to
              excellence. Each project we undertake is an opportunity to create something unique—a space that tells a
              story, serves a purpose, and stands the test of time.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Design Philosophy */}
      <section className="py-20 bg-dark-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-heading text-white mb-4">
              Design <span className="text-chartreuse">Philosophy</span>
            </h2>
            <p className="text-xl text-gray-400 font-body max-w-3xl mx-auto">
              Creating spaces that blend functionality with aesthetic appeal
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Contextually Responsive",
                description: "Designed to harmonize with its surroundings",
              },
              {
                title: "Functionally Excellent",
                description: "Optimized for how spaces are actually used",
              },
              {
                title: "Aesthetically Refined",
                description: "Beautiful in its simplicity and detail",
              },
              {
                title: "Sustainably Conscious",
                description: "Mindful of environmental impact",
              },
              {
                title: "Technologically Current",
                description: "Leveraging latest tools and methods",
              },
              {
                title: "Traditional with Modern Elements",
                description: "Honoring heritage while embracing innovation",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="border border-primary/20 p-6 hover:border-primary/50 transition-colors"
              >
                <h3 className="text-xl font-heading text-primary mb-3">{item.title}</h3>
                <p className="text-gray-400 font-body">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="border-l-4 border-primary pl-8"
            >
              <Target className="text-primary w-12 h-12 mb-4" />
              <h3 className="text-3xl font-heading text-white mb-4">Our Mission</h3>
              <p className="text-gray-400 font-body text-lg leading-relaxed">
                To deliver architectural solutions that exceed expectations, enhance lives, and contribute positively
                to the built environment through innovative design, technical expertise, and unwavering commitment to
                quality.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="border-l-4 border-chartreuse pl-8"
            >
              <Eye className="text-chartreuse w-12 h-12 mb-4" />
              <h3 className="text-3xl font-heading text-white mb-4">Our Vision</h3>
              <p className="text-gray-400 font-body text-lg leading-relaxed">
                To be the most trusted architecture firm in Shahdara, known for design excellence, client satisfaction,
                and meaningful contribution to urban development.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team Section with Animated Tooltip */}
      <section className="py-20 bg-dark-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-heading text-white mb-4">
              Meet Our <span className="text-primary">Team</span>
            </h2>
            <p className="text-xl text-gray-400 font-body mb-12">
              4 dedicated professionals including 3 licensed architects
            </p>
            <div className="flex justify-center">
              <AnimatedTooltip items={team} />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-20 bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-heading text-white mb-4">
              Our <span className="text-chartreuse">Milestones</span>
            </h2>
          </motion.div>

          <div className="max-w-3xl mx-auto">
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex gap-6 mb-8 pb-8 border-b border-primary/20 last:border-b-0"
              >
                <div className="flex-shrink-0">
                  <Calendar className="text-primary w-8 h-8" />
                </div>
                <div>
                  <div className="text-2xl font-heading text-chartreuse mb-2">{milestone.year}</div>
                  <div className="text-gray-300 font-body text-lg">{milestone.event}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="py-20 bg-dark-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-heading text-white mb-4">
              Awards & <span className="text-primary">Recognition</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {awards.map((award, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="border border-primary/20 p-8 text-center hover:border-primary/50 transition-colors"
              >
                <Award className="text-chartreuse w-16 h-16 mx-auto mb-4" />
                <h3 className="text-xl font-heading text-white mb-2">{award.title}</h3>
                <p className="text-primary font-body text-lg">{award.year}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-20 bg-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-heading text-white mb-8">
              Credentials & <span className="text-chartreuse">Affiliations</span>
            </h2>
            <div className="space-y-4">
              <div className="border border-primary/20 p-6">
                <h3 className="text-xl font-heading text-primary mb-2">Council of Architecture</h3>
                <p className="text-gray-400 font-body">Registration Number: CA/73328/2011</p>
              </div>
              <div className="border border-primary/20 p-6">
                <h3 className="text-xl font-heading text-chartreuse mb-2">Indian Institute of Architects (IIA)</h3>
                <p className="text-gray-400 font-body">Associate Member since 2014</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-dark via-dark-light to-dark border-t border-primary/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-heading text-white mb-6">
              Let's Create Something <span className="text-primary">Remarkable</span>
            </h2>
            <p className="text-xl text-gray-400 font-body mb-8">
              Ready to transform your vision into reality? We'd love to hear about your project.
            </p>
            <Link
              href="/contact"
              className="bg-primary text-dark px-8 py-4 rounded-none font-body font-semibold hover:bg-chartreuse transition-all duration-300 uppercase tracking-wider inline-block"
            >
              Contact Us
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
