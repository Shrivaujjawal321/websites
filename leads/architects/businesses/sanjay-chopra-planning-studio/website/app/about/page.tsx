"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";
import {
  Target,
  Eye,
  Award,
  Users,
  Calendar,
  CheckCircle2,
} from "lucide-react";

const milestones = [
  { year: "2004", event: "Firm established in Gurugram DLF Phase 1" },
  { year: "2009", event: "Completed 25th project milestone" },
  { year: "2014", event: "Expanded team to 5 professionals" },
  { year: "2021", event: "Won Trends Excellence Award for Architecture" },
  { year: "Present", event: "92+ projects completed across 355882 sq.ft" },
];

const philosophyPoints = [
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
];

const awards = [
  {
    name: "Trends Excellence Award for Architecture",
    year: "2021",
  },
  {
    name: "World Architecture Festival Award Nominee",
    year: "2024",
  },
];

export default function About() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center bg-gradient-to-br from-caribbean-primary to-caribbean-dark overflow-hidden">
        <AnimatedGridPattern
          numSquares={30}
          maxOpacity={0.2}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(500px_circle_at_center,white,transparent)]",
            "inset-x-0 inset-y-[-30%] h-[200%]"
          )}
        />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center text-white space-y-6"
          >
            <h1 className="text-5xl md:text-7xl font-bold">Our Story</h1>
            <p className="text-xl md:text-2xl text-caribbean-light max-w-3xl mx-auto">
              20 years of architectural excellence in Gurugram DLF Phase 1
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
                Sanjay Chopra Planning Studio was founded with a singular vision: to create
                architecture that transcends the ordinary and enriches lives. Based in Gurugram DLF
                Phase 1, we have spent 20 years transforming this vision into reality through
                thoughtful design and meticulous execution.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
                What began as a passion for creating meaningful spaces has evolved into a
                comprehensive architectural practice serving clients across Delhi NCR and beyond.
                Today, with 92+ completed projects spanning 355882 sq.ft, we continue to push
                boundaries while honoring the fundamental principles of good design.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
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
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Design Philosophy
            </h2>
            <p className="text-xl text-caribbean-primary font-semibold max-w-3xl mx-auto">
              Creating spaces that blend functionality with aesthetic appeal
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto mb-12"
          >
            <p className="text-lg text-gray-700 leading-relaxed text-center">
              At Sanjay Chopra Planning Studio, we believe that great architecture emerges from a
              deep understanding of context, client needs, and the interplay between form and
              function. Our Industrial Chic approach ensures that every project we deliver is:
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {philosophyPoints.map((point, index) => (
              <motion.div
                key={point.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start space-x-3">
                  <CheckCircle2 className="w-6 h-6 text-caribbean-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">{point.title}</h3>
                    <p className="text-gray-600 text-sm">{point.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-caribbean-primary to-caribbean-dark rounded-xl flex items-center justify-center">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Our Mission</h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                To deliver architectural solutions that exceed expectations, enhance lives, and
                contribute positively to the built environment through innovative design, technical
                expertise, and unwavering commitment to quality.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-caribbean-primary to-caribbean-dark rounded-xl flex items-center justify-center">
                <Eye className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Our Vision</h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                To be the most trusted architecture firm in Gurugram DLF Phase 1, known for design
                excellence, client satisfaction, and meaningful contribution to urban development.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-20 bg-gradient-to-br from-caribbean-primary to-caribbean-dark text-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Journey</h2>
          </motion.div>

          <div className="max-w-4xl mx-auto space-y-8">
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-center space-x-6 bg-white/10 backdrop-blur-sm p-6 rounded-xl"
              >
                <div className="flex-shrink-0">
                  <Calendar className="w-8 h-8 text-caribbean-light" />
                </div>
                <div className="flex-grow">
                  <div className="font-bold text-2xl text-caribbean-light mb-1">
                    {milestone.year}
                  </div>
                  <div className="text-lg">{milestone.event}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials & Awards */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Credentials & Recognition
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Credentials */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-xl shadow-lg"
              >
                <Users className="w-12 h-12 text-caribbean-primary mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Professional Affiliations</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-900">Council of Architecture</h4>
                    <p className="text-gray-600">Registration Number: CA/63378/2017</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">IIID</h4>
                    <p className="text-gray-600">Member since 2014</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">IIA</h4>
                    <p className="text-gray-600">Associate Member since 2020</p>
                  </div>
                </div>
              </motion.div>

              {/* Awards */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-xl shadow-lg"
              >
                <Award className="w-12 h-12 text-caribbean-primary mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Awards & Recognition</h3>
                <div className="space-y-4">
                  {awards.map((award, index) => (
                    <div key={index}>
                      <h4 className="font-semibold text-gray-900">{award.name}</h4>
                      <p className="text-gray-600">Year: {award.year}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center space-y-6 max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              Let's Create Something Remarkable
            </h2>
            <p className="text-xl text-gray-600">
              Ready to transform your vision into reality? We'd love to hear about your project.
            </p>
            <Link href="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-gradient-to-r from-caribbean-primary to-caribbean-dark text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-shadow duration-300 text-lg"
              >
                Contact Us
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
