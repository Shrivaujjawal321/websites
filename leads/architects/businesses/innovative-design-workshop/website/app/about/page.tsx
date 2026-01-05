"use client";

import { motion } from "framer-motion";
import { AnimatedTooltip } from "@/components/ui/animated-tooltip";
import { Award, Target, Eye, TrendingUp } from "lucide-react";
import Link from "next/link";

export default function AboutPage() {
  const teamMembers = [
    {
      id: 1,
      name: "Lead Architect",
      designation: "Principal Designer",
      image:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop",
    },
    {
      id: 2,
      name: "Senior Architect",
      designation: "Project Manager",
      image:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop",
    },
    {
      id: 3,
      name: "Landscape Designer",
      designation: "Specialist",
      image:
        "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop",
    },
    {
      id: 4,
      name: "Urban Planner",
      designation: "Consultant",
      image:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
    },
    {
      id: 5,
      name: "Sustainability Expert",
      designation: "Green Design",
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
    },
    {
      id: 6,
      name: "Interior Designer",
      designation: "Specialist",
      image:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop",
    },
    {
      id: 7,
      name: "Technical Architect",
      designation: "Documentation",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    },
  ];

  const milestones = [
    { year: "2014", event: "Firm established in Hauz Khas" },
    { year: "2019", event: "Completed 25th project milestone" },
    { year: "2021", event: "Won A+D Spectrum Foundation Architecture Award" },
    { year: "2024", event: "Expanded team to 7 professionals" },
    { year: "Present", event: "141+ projects completed across 431,787 sq.ft" },
  ];

  const awards = [
    {
      title: "A+D Spectrum Foundation Architecture Award",
      year: "2023",
    },
    {
      title: "Construction World Architect of the Year",
      year: "2021",
    },
    {
      title: "Trends Excellence Award for Architecture",
      year: "2021",
    },
  ];

  return (
    <div className="bg-dark pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-dark to-dark-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-7xl font-alegreya font-bold text-primary mb-6">
              Our Story
            </h1>
            <p className="text-xl md:text-2xl text-primary-light font-alegreyaSans max-w-3xl mx-auto">
              10 years of architectural excellence in Hauz Khas
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6 text-primary-light font-alegreyaSans text-lg leading-relaxed"
          >
            <p>
              Innovative Design Workshop was founded with a singular vision: to
              create architecture that transcends the ordinary and enriches
              lives. Based in Hauz Khas, we have spent 10 years transforming
              this vision into reality through thoughtful design and meticulous
              execution.
            </p>
            <p>
              What began as a passion for creating meaningful spaces has evolved
              into a comprehensive architectural practice serving clients across
              Delhi NCR and beyond. Today, with 141+ completed projects spanning
              431,787 sq.ft, we continue to push boundaries while honoring the
              fundamental principles of good design.
            </p>
            <p>
              Our journey has been marked by continuous learning, innovation,
              and an unwavering commitment to excellence. Each project we
              undertake is an opportunity to create something unique—a space
              that tells a story, serves a purpose, and stands the test of time.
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
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-alegreya font-bold text-primary mb-6">
              Design Philosophy
            </h2>
            <p className="text-2xl text-secondary font-alegreya italic">
              Timeless architecture rooted in contextual sensitivity
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Contextually Responsive",
                description: "Designed to harmonize with its surroundings",
              },
              {
                title: "Functionally Excellence",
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
                title: "Client-Centered",
                description: "Focused on your unique vision and needs",
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-dark border border-primary/20 rounded-lg p-6 hover:border-primary/50 transition-all duration-300"
              >
                <h3 className="text-xl font-alegreya font-bold text-primary mb-3">
                  {item.title}
                </h3>
                <p className="text-primary-light font-alegreyaSans">
                  {item.description}
                </p>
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
              viewport={{ once: true }}
              className="bg-dark-light border border-primary/20 rounded-lg p-8"
            >
              <Target className="w-12 h-12 text-secondary mb-6" />
              <h3 className="text-3xl font-alegreya font-bold text-primary mb-4">
                Our Mission
              </h3>
              <p className="text-primary-light font-alegreyaSans leading-relaxed">
                To deliver architectural solutions that exceed expectations,
                enhance lives, and contribute positively to the built
                environment through innovative design, technical expertise, and
                unwavering commitment to quality.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-dark-light border border-primary/20 rounded-lg p-8"
            >
              <Eye className="w-12 h-12 text-secondary mb-6" />
              <h3 className="text-3xl font-alegreya font-bold text-primary mb-4">
                Our Vision
              </h3>
              <p className="text-primary-light font-alegreyaSans leading-relaxed">
                To be the most trusted architecture firm in Hauz Khas, known for
                design excellence, client satisfaction, and meaningful
                contribution to urban development.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-20 bg-dark-light">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <TrendingUp className="w-12 h-12 text-secondary mx-auto mb-4" />
            <h2 className="text-4xl md:text-5xl font-alegreya font-bold text-primary mb-4">
              Milestones
            </h2>
          </motion.div>

          <div className="space-y-8">
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-center space-x-6"
              >
                <div className="flex-shrink-0 w-24 text-right">
                  <span className="text-2xl font-alegreya font-bold text-secondary">
                    {milestone.year}
                  </span>
                </div>
                <div className="flex-shrink-0">
                  <div className="w-4 h-4 bg-primary rounded-full"></div>
                </div>
                <div className="flex-1 bg-dark border border-primary/20 rounded-lg p-4">
                  <p className="text-primary-light font-alegreyaSans">
                    {milestone.event}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section with AnimatedTooltip */}
      <section className="py-20 bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-alegreya font-bold text-primary mb-6">
              Our Expert Team
            </h2>
            <p className="text-xl text-primary-light font-alegreyaSans max-w-2xl mx-auto mb-12">
              7 dedicated professionals bringing your vision to life
            </p>
            <div className="flex justify-center">
              <AnimatedTooltip items={teamMembers} />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Credentials & Affiliations */}
      <section className="py-20 bg-dark-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-alegreya font-bold text-primary mb-4">
              Credentials & Affiliations
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-dark border border-primary/20 rounded-lg p-8"
            >
              <h3 className="text-2xl font-alegreya font-bold text-primary mb-4">
                Council of Architecture
              </h3>
              <p className="text-primary-light font-alegreyaSans">
                Registration Number: <span className="text-secondary font-semibold">CA/78210/2004</span>
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-dark border border-primary/20 rounded-lg p-8"
            >
              <h3 className="text-2xl font-alegreya font-bold text-primary mb-4">
                Professional Memberships
              </h3>
              <ul className="space-y-2 text-primary-light font-alegreyaSans">
                <li><span className="text-secondary font-semibold">IGBC:</span> Certified Professional Member since 2018</li>
                <li><span className="text-secondary font-semibold">IIID:</span> Member since 2017</li>
                <li><span className="text-secondary font-semibold">IIA:</span> Associate Member since 2018</li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Awards & Recognition */}
      <section className="py-20 bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Award className="w-12 h-12 text-secondary mx-auto mb-4" />
            <h2 className="text-4xl md:text-5xl font-alegreya font-bold text-primary mb-4">
              Awards & Recognition
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {awards.map((award, index) => (
              <motion.div
                key={award.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-dark-light border border-primary/20 rounded-lg p-8 text-center"
              >
                <div className="w-16 h-16 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-secondary" />
                </div>
                <h3 className="text-xl font-alegreya font-bold text-primary mb-2">
                  {award.title}
                </h3>
                <p className="text-secondary font-alegreyaSans font-semibold">
                  {award.year}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-secondary to-secondary-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-alegreya font-bold text-white mb-6">
              Let&apos;s Create Something Remarkable
            </h2>
            <p className="text-xl text-white/90 font-alegreyaSans mb-8">
              Ready to transform your vision into reality? We&apos;d love to hear about your project.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center px-8 py-4 bg-white text-secondary hover:bg-primary-light transition duration-200 rounded-lg font-alegreyaSans font-semibold shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              Contact Us
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
