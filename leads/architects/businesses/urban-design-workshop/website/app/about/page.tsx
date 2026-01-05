"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Award, Target, Eye, TrendingUp, ArrowRight } from "lucide-react";
import { BackgroundPaths } from "@/components/ui/background-paths";
import { AnimatedGrid } from "@/components/ui/animated-grid";
import { Button } from "@/components/ui/button";

export default function AboutPage() {
  const milestones = [
    { year: "2005", event: "Firm established in Saket" },
    { year: "2010", event: "Completed 25th project milestone" },
    { year: "2015", event: "Expanded team to 5 professionals" },
    { year: "2021", event: "Won Trends Excellence Award for Architecture" },
    { year: "Present", event: "100+ projects completed across 133,424 sq.ft" },
  ];

  const awards = [
    {
      title: "Trends Excellence Award for Architecture",
      year: "2024",
      icon: Award,
    },
    {
      title: "JK AYA Designer of the Year",
      year: "2023",
      icon: Award,
    },
    {
      title: "IIA Award for Excellence in Architecture",
      year: "2018",
      icon: Award,
    },
  ];

  const values = [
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

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-razzmatazz-900 via-razzmatazz-700 to-razzmatazz-600">
        <BackgroundPaths />

        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-white mb-6">
              Our Story
            </h1>
            <p className="text-xl md:text-2xl text-razzmatazz-100 font-body max-w-3xl mx-auto">
              19 years of architectural excellence in Saket
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-6 text-lg font-body text-gray-700 leading-relaxed"
            >
              <p>
                Urban Design Workshop was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Saket, we have spent 19 years transforming this vision into reality through thoughtful design and meticulous execution.
              </p>
              <p>
                What began as a passion for creating meaningful spaces has evolved into a comprehensive architectural practice serving clients across Delhi NCR and beyond. Today, with 100+ completed projects spanning 133,424 sq.ft, we continue to push boundaries while honoring the fundamental principles of good design.
              </p>
              <p>
                Our journey has been marked by continuous learning, innovation, and an unwavering commitment to excellence. Each project we undertake is an opportunity to create something unique—a space that tells a story, serves a purpose, and stands the test of time.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Design Philosophy Section */}
      <section className="py-24 bg-gradient-to-b from-white to-razzmatazz-50">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-gray-900 mb-6">
              Design Philosophy
            </h2>
            <p className="text-2xl font-heading text-razzmatazz-600 max-w-3xl mx-auto italic">
              Creating spaces that blend functionality with aesthetic appeal
            </p>
          </motion.div>

          <div className="max-w-5xl mx-auto">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-lg font-body text-gray-700 mb-12 leading-relaxed text-center"
            >
              At Urban Design Workshop, we believe that great architecture emerges from a deep understanding of context, client needs, and the interplay between form and function. Our Traditional with Modern Elements approach ensures that every project we deliver is:
            </motion.p>

            <div className="grid md:grid-cols-2 gap-6">
              {values.map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start space-x-4 bg-white p-6 rounded-xl shadow-md"
                >
                  <div className="w-3 h-3 bg-razzmatazz-600 rounded-full mt-2 flex-shrink-0" />
                  <div>
                    <h3 className="font-heading font-bold text-xl text-gray-900 mb-2">
                      {value.title}
                    </h3>
                    <p className="text-gray-600 font-body">{value.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="relative py-24 bg-gray-900 text-white overflow-hidden">
        <AnimatedGrid />

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center md:text-left"
            >
              <div className="w-16 h-16 bg-razzmatazz-600 rounded-full flex items-center justify-center mb-6 mx-auto md:mx-0">
                <Target className="w-8 h-8" />
              </div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">Our Mission</h2>
              <p className="text-lg font-body text-gray-300 leading-relaxed">
                To deliver architectural solutions that exceed expectations, enhance lives, and contribute positively to the built environment through innovative design, technical expertise, and unwavering commitment to quality.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-center md:text-left"
            >
              <div className="w-16 h-16 bg-razzmatazz-600 rounded-full flex items-center justify-center mb-6 mx-auto md:mx-0">
                <Eye className="w-8 h-8" />
              </div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">Our Vision</h2>
              <p className="text-lg font-body text-gray-300 leading-relaxed">
                To be the most trusted architecture firm in Saket, known for design excellence, client satisfaction, and meaningful contribution to urban development.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Milestones Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-gray-900 mb-4">
              Milestones
            </h2>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-razzmatazz-200" />

              {milestones.map((milestone, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`relative flex items-center mb-12 ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? "md:text-right md:pr-12" : "md:pl-12"}`}>
                    <div className="ml-16 md:ml-0 bg-razzmatazz-50 p-6 rounded-xl shadow-md">
                      <div className="flex items-center space-x-3 mb-2">
                        <TrendingUp className="w-5 h-5 text-razzmatazz-600" />
                        <span className="text-2xl font-heading font-bold text-razzmatazz-600">
                          {milestone.year}
                        </span>
                      </div>
                      <p className="font-body text-gray-700">{milestone.event}</p>
                    </div>
                  </div>
                  <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-razzmatazz-600 rounded-full border-4 border-white transform -translate-x-1/2" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Awards Section */}
      <section className="py-24 bg-gradient-to-b from-razzmatazz-50 to-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-gray-900 mb-4">
              Awards & Recognition
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {awards.map((award, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-razzmatazz-500 to-razzmatazz-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <award.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-heading font-bold text-gray-900 mb-3">
                  {award.title}
                </h3>
                <p className="text-razzmatazz-600 font-body font-semibold text-lg">{award.year}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-900 mb-8">
                Credentials & Affiliations
              </h2>
              <div className="bg-gradient-to-r from-razzmatazz-50 to-razzmatazz-100 p-8 rounded-2xl">
                <p className="text-lg font-body text-gray-800 mb-6">
                  <span className="font-bold">Council of Architecture Registration:</span> CA/94050/2015
                </p>
                <div className="flex flex-wrap justify-center gap-6 text-gray-700 font-body">
                  <span><span className="font-bold">IIA:</span> Associate Member since 2010</span>
                  <span>•</span>
                  <span><span className="font-bold">IIID:</span> Member Member since 2020</span>
                  <span>•</span>
                  <span><span className="font-bold">IGBC:</span> Certified Professional Member since 2020</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-razzmatazz-600 to-razzmatazz-800 text-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
              Let's Create Something Remarkable
            </h2>
            <p className="text-xl text-razzmatazz-100 mb-10 font-body">
              Ready to transform your vision into reality? We'd love to hear about your project.
            </p>
            <Link href="/contact">
              <Button
                size="lg"
                className="bg-white text-razzmatazz-600 hover:bg-razzmatazz-50 font-body font-bold text-lg px-10 py-7 rounded-xl shadow-2xl"
              >
                Contact Us
                <ArrowRight className="ml-2 h-6 w-6" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
