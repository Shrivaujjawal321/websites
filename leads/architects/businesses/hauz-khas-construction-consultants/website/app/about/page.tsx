"use client";

import { motion } from "framer-motion";
import { AnimatedTooltip } from "@/components/ui/animated-tooltip";
import { Award, Target, Eye, TrendingUp } from "lucide-react";
import Link from "next/link";

export default function AboutPage() {
  const teamMembers = [
    {
      id: 1,
      name: "Rajesh Kumar",
      designation: "Principal Architect",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    },
    {
      id: 2,
      name: "Priya Sharma",
      designation: "Lead Designer",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    },
    {
      id: 3,
      name: "Amit Verma",
      designation: "Urban Planner",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    },
    {
      id: 4,
      name: "Neha Patel",
      designation: "Interior Architect",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    },
    {
      id: 5,
      name: "Vikram Singh",
      designation: "Project Manager",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    },
    {
      id: 6,
      name: "Sunita Reddy",
      designation: "Senior Architect",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    },
  ];

  const milestones = [
    { year: "2008", event: "Firm established in Rohini" },
    { year: "2013", event: "Completed 25th project milestone" },
    { year: "2018", event: "Expanded team to 12 professionals" },
    { year: "2021", event: "Won JK AYA Designer of the Year" },
    { year: "Present", event: "53+ projects completed across 368,665 sq.ft" },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-cream">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-5xl md:text-7xl font-heading font-bold text-dark mb-6">
              Our Story
            </h1>
            <p className="text-xl text-dark/70 font-body">
              16 years of architectural excellence in Rohini
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20 bg-ivory">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-lg text-dark/80 font-body leading-relaxed mb-6">
                Hauz Khas Construction Consultants was founded with a singular vision: to create architecture
                that transcends the ordinary and enriches lives. Based in Rohini, we have spent 16 years
                transforming this vision into reality through thoughtful design and meticulous execution.
              </p>
              <p className="text-lg text-dark/80 font-body leading-relaxed mb-6">
                What began as a passion for creating meaningful spaces has evolved into a comprehensive
                architectural practice serving clients across Delhi NCR and beyond. Today, with 53+ completed
                projects spanning 368,665 sq.ft, we continue to push boundaries while honoring the fundamental
                principles of good design.
              </p>
              <p className="text-lg text-dark/80 font-body leading-relaxed">
                Our journey has been marked by continuous learning, innovation, and an unwavering commitment
                to excellence. Each project we undertake is an opportunity to create something unique—a space
                that tells a story, serves a purpose, and stands the test of time.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-20 bg-cream">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-dark mb-6">
                Design Philosophy
              </h2>
              <p className="text-xl text-dark/70 font-body italic mb-8">
                Creating spaces that blend functionality with aesthetic appeal
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { title: "Contextually Responsive", desc: "Designed to harmonize with its surroundings" },
                { title: "Functionally Excellence", desc: "Optimized for how spaces are actually used" },
                { title: "Aesthetically Refined", desc: "Beautiful in its simplicity and detail" },
                { title: "Sustainably Conscious", desc: "Mindful of environmental impact" },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-ivory p-6 rounded-lg border border-dark/10"
                >
                  <h3 className="text-xl font-heading font-bold text-dark mb-2">
                    {item.title}
                  </h3>
                  <p className="text-dark/70 font-body">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-ivory">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-cream p-8 rounded-lg"
            >
              <Target className="w-12 h-12 text-dark mb-4" />
              <h3 className="text-2xl font-heading font-bold text-dark mb-4">
                Our Mission
              </h3>
              <p className="text-dark/80 font-body leading-relaxed">
                To deliver architectural solutions that exceed expectations, enhance lives, and contribute
                positively to the built environment through innovative design, technical expertise, and
                unwavering commitment to quality.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-cream p-8 rounded-lg"
            >
              <Eye className="w-12 h-12 text-dark mb-4" />
              <h3 className="text-2xl font-heading font-bold text-dark mb-4">
                Our Vision
              </h3>
              <p className="text-dark/80 font-body leading-relaxed">
                To be the most trusted architecture firm in Rohini, known for design excellence, client
                satisfaction, and meaningful contribution to urban development.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Milestones Timeline */}
      <section className="py-20 bg-cream">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-dark mb-4">
              Milestones
            </h2>
          </motion.div>

          <div className="max-w-3xl mx-auto">
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start mb-8 last:mb-0"
              >
                <div className="bg-dark text-cream px-6 py-2 rounded-full font-heading font-bold mr-6 shrink-0">
                  {milestone.year}
                </div>
                <div className="bg-ivory p-4 rounded-lg flex-1 border border-dark/10">
                  <p className="text-dark/80 font-body">{milestone.event}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section with Animated Tooltip */}
      <section className="py-20 bg-ivory">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-dark mb-4">
              Our Team
            </h2>
            <p className="text-xl text-dark/70 font-body max-w-2xl mx-auto">
              Meet the talented professionals behind our success
            </p>
          </motion.div>

          <div className="flex justify-center">
            <AnimatedTooltip items={teamMembers} />
          </div>
        </div>
      </section>

      {/* Credentials Section */}
      <section className="py-20 bg-cream">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Award className="w-16 h-16 text-dark mx-auto mb-6" />
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-dark mb-8">
                Credentials & Affiliations
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-ivory p-6 rounded-lg border border-dark/10">
                  <h3 className="text-xl font-heading font-bold text-dark mb-2">
                    Council of Architecture
                  </h3>
                  <p className="text-dark/70 font-body">Registration: CA/31208/2007</p>
                </div>
                <div className="bg-ivory p-6 rounded-lg border border-dark/10">
                  <h3 className="text-xl font-heading font-bold text-dark mb-2">
                    IGBC Member
                  </h3>
                  <p className="text-dark/70 font-body">Certified Professional Member since 2020</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-dark text-cream">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
              Let's Create Something Remarkable
            </h2>
            <p className="text-xl text-cream/70 font-body mb-8 max-w-2xl mx-auto">
              Ready to transform your vision into reality? We'd love to hear about your project.
            </p>
            <Link
              href="/contact"
              className="bg-cream text-dark px-10 py-5 rounded-md font-body font-semibold hover:bg-cream/90 transition-all duration-300 inline-block text-lg"
            >
              Contact Us
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
