"use client";

import { motion } from "framer-motion";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Award, Calendar, Users } from "lucide-react";

export default function About() {
  const milestones = [
    { year: "2015", event: "Firm established in Noida Sector 18" },
    { year: "2020", event: "Completed 25th project milestone" },
    { year: "2025", event: "Expanded team to 13 professionals" },
    { year: "2021", event: "Won Trends Excellence Award for Architecture" },
    { year: "Present", event: "113+ projects completed across 313687 sq.ft" },
  ];

  const awards = [
    {
      title: "Trends Excellence Award for Architecture",
      year: "2019",
    },
    {
      title: "World Architecture Festival Award Nominee",
      year: "2024",
    },
  ];

  return (
    <>
      {/* Hero Section with Animated Grid */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-moss-50 pt-16">
        <AnimatedGridPattern
          numSquares={30}
          maxOpacity={0.1}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(500px_circle_at_center,white,transparent)]",
            "inset-x-0 inset-y-[-30%] h-[200%] skew-y-12"
          )}
        />
        <div className="relative z-10 container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-bitter text-5xl md:text-7xl font-bold text-moss-800 mb-6">
              Our Story
            </h1>
            <p className="font-karla text-xl md:text-2xl text-moss-600 max-w-3xl mx-auto">
              9 years of architectural excellence in Noida Sector 18
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-cream">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-6 font-karla text-lg text-moss-700"
            >
              <p>
                Deepa Menon Space Designers was founded with a singular vision: to create
                architecture that transcends the ordinary and enriches lives. Based in Noida
                Sector 18, we have spent 9 years transforming this vision into reality through
                thoughtful design and meticulous execution.
              </p>
              <p>
                What began as a passion for creating meaningful spaces has evolved into a
                comprehensive architectural practice serving clients across Delhi NCR and beyond.
                Today, with 113+ completed projects spanning 313687 sq.ft, we continue to push
                boundaries while honoring the fundamental principles of good design.
              </p>
              <p>
                Our journey has been marked by continuous learning, innovation, and an unwavering
                commitment to excellence. Each project we undertake is an opportunity to create
                something unique—a space that tells a story, serves a purpose, and stands the test
                of time.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Design Philosophy */}
      <section className="py-20 bg-moss-50">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-bitter text-4xl md:text-5xl font-bold text-moss-800 mb-4">
              Design Philosophy
            </h2>
            <p className="font-karla text-xl text-moss-600 max-w-2xl mx-auto">
              Sustainable design that respects environment and culture
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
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
                title: "Client-Focused",
                description: "Your vision guides every decision",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-xl border border-moss/10"
              >
                <h3 className="font-bitter text-xl font-bold text-moss-800 mb-2">
                  {item.title}
                </h3>
                <p className="font-karla text-moss-600">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-cream">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-moss-50 p-8 rounded-2xl"
            >
              <h3 className="font-bitter text-3xl font-bold text-moss-800 mb-4">
                Our Mission
              </h3>
              <p className="font-karla text-moss-700">
                To deliver architectural solutions that exceed expectations, enhance lives, and
                contribute positively to the built environment through innovative design, technical
                expertise, and unwavering commitment to quality.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-earth-50 p-8 rounded-2xl"
            >
              <h3 className="font-bitter text-3xl font-bold text-earth-800 mb-4">
                Our Vision
              </h3>
              <p className="font-karla text-earth-700">
                To be the most trusted architecture firm in Noida Sector 18, known for design
                excellence, client satisfaction, and meaningful contribution to urban development.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-20 bg-moss-50">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-bitter text-4xl md:text-5xl font-bold text-moss-800 mb-4">
              Our Journey
            </h2>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-6">
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-start bg-white p-6 rounded-xl border border-moss/10"
              >
                <Calendar className="text-moss-600 mr-4 flex-shrink-0 mt-1" size={24} />
                <div>
                  <div className="font-bitter text-xl font-bold text-moss-800 mb-1">
                    {milestone.year}
                  </div>
                  <div className="font-karla text-moss-600">{milestone.event}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="py-20 bg-cream">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-bitter text-4xl md:text-5xl font-bold text-moss-800 mb-4">
              Awards & Recognition
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {awards.map((award, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-earth-50 p-8 rounded-2xl text-center border border-earth/10"
              >
                <Award className="text-earth-600 mx-auto mb-4" size={48} />
                <h3 className="font-bitter text-2xl font-bold text-earth-800 mb-2">
                  {award.title}
                </h3>
                <div className="font-karla text-earth-600">Year: {award.year}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-20 bg-moss-50">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <Users className="text-moss-600 mx-auto mb-6" size={48} />
            <h2 className="font-bitter text-3xl md:text-4xl font-bold text-moss-800 mb-6">
              Credentials & Affiliations
            </h2>
            <div className="space-y-4 font-karla text-lg text-moss-700">
              <p>
                <strong>Council of Architecture</strong>
                <br />
                Registration Number: CA/67634/2005
              </p>
              <p>
                <strong>Professional Memberships</strong>
                <br />
                IGBC - Certified Professional Member since 2019
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-moss-700 text-cream">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-bitter text-4xl md:text-5xl font-bold mb-4">
              Let's Create Something Remarkable
            </h2>
            <p className="font-karla text-xl text-cream/90 mb-8 max-w-2xl mx-auto">
              Ready to transform your vision into reality? We'd love to hear about your project.
            </p>
            <Link href="/contact">
              <Button className="bg-cream hover:bg-cream/90 text-moss-800 font-karla text-lg px-8 py-6">
                Contact Us
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
