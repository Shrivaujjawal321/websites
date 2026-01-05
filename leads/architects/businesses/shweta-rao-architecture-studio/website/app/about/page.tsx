"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, BookOpen, Target, Users } from "lucide-react";
import { GridPattern } from "@/components/ui/animated-grid";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const milestones = [
  { year: "2008", event: "Firm established in Malviya Nagar" },
  { year: "2013", event: "Completed 25th project milestone" },
  { year: "2018", event: "Expanded team to 8 professionals" },
  { year: "2021", event: "Won NDTV Design and Architecture Award" },
  { year: "Present", event: "86+ projects completed across 430,669 sq.ft" },
];

const philosophy = [
  {
    title: "Contextually Responsive",
    description: "Designed to harmonize with its surroundings",
    icon: Target,
  },
  {
    title: "Functionally Excellence",
    description: "Optimized for how spaces are actually used",
    icon: Users,
  },
  {
    title: "Aesthetically Refined",
    description: "Beautiful in its simplicity and detail",
    icon: Award,
  },
  {
    title: "Sustainably Conscious",
    description: "Mindful of environmental impact",
    icon: BookOpen,
  },
];

const awards = [
  {
    title: "NDTV Design and Architecture Award",
    year: "2021",
  },
  {
    title: "World Architecture Festival Award Nominee",
    year: "2021",
  },
  {
    title: "Construction World Architect of the Year",
    year: "2018",
  },
];

export default function About() {
  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-hunter-900 text-white overflow-hidden">
        <GridPattern className="opacity-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              visible: {
                transition: {
                  staggerChildren: 0.2,
                },
              },
            }}
            className="text-center"
          >
            <motion.h1
              variants={fadeInUp}
              className="font-heading text-5xl md:text-6xl mb-6"
            >
              Our Story
            </motion.h1>
            <motion.p
              variants={fadeInUp}
              className="font-body text-xl md:text-2xl text-hunter-100 max-w-3xl mx-auto"
            >
              16 years of architectural excellence in Malviya Nagar
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative h-[500px] rounded-lg overflow-hidden shadow-2xl"
            >
              <Image
                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80"
                alt="Our Studio"
                fill
                className="object-cover"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-heading text-4xl text-hunter-800 mb-6">
                Our Story
              </h2>
              <div className="space-y-4 font-body text-lg text-hunter-700 leading-relaxed">
                <p>
                  Shweta Rao Architecture Studio was founded with a singular vision:
                  to create architecture that transcends the ordinary and enriches
                  lives. Based in Malviya Nagar, we have spent 16 years transforming
                  this vision into reality through thoughtful design and meticulous
                  execution.
                </p>
                <p>
                  What began as a passion for creating meaningful spaces has evolved
                  into a comprehensive architectural practice serving clients across
                  Delhi NCR and beyond. Today, with 86+ completed projects spanning
                  430,669 sq.ft, we continue to push boundaries while honoring the
                  fundamental principles of good design.
                </p>
                <p>
                  Our journey has been marked by continuous learning, innovation, and
                  an unwavering commitment to excellence. Each project we undertake
                  is an opportunity to create something unique—a space that tells a
                  story, serves a purpose, and stands the test of time.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Design Philosophy */}
      <section className="py-20 bg-hunter-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-4xl md:text-5xl text-hunter-800 mb-4">
              Design Philosophy
            </h2>
            <p className="font-body text-lg text-hunter-600 max-w-3xl mx-auto">
              Creating spaces that blend functionality with aesthetic appeal
            </p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {philosophy.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-6 rounded-lg shadow-lg text-center"
              >
                <item.icon className="w-12 h-12 mx-auto mb-4 text-hunter-600" />
                <h3 className="font-heading text-xl text-hunter-800 mb-3">
                  {item.title}
                </h3>
                <p className="font-body text-hunter-600">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-hunter-800 text-white p-8 rounded-lg"
            >
              <h3 className="font-heading text-3xl mb-4">Our Mission</h3>
              <p className="font-body text-lg text-hunter-100 leading-relaxed">
                To deliver architectural solutions that exceed expectations, enhance
                lives, and contribute positively to the built environment through
                innovative design, technical expertise, and unwavering commitment to
                quality.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-hunter-600 text-white p-8 rounded-lg"
            >
              <h3 className="font-heading text-3xl mb-4">Our Vision</h3>
              <p className="font-body text-lg text-hunter-100 leading-relaxed">
                To be the most trusted architecture firm in Malviya Nagar, known for
                design excellence, client satisfaction, and meaningful contribution
                to urban development.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-20 bg-hunter-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-4xl md:text-5xl text-hunter-800 mb-4">
              Our Journey
            </h2>
            <p className="font-body text-lg text-hunter-600 max-w-2xl mx-auto">
              Key milestones that shaped our practice
            </p>
          </motion.div>
          <div className="space-y-6">
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center space-x-6 bg-white p-6 rounded-lg shadow-md"
              >
                <div className="flex-shrink-0 w-24">
                  <span className="font-heading text-2xl text-hunter-600">
                    {milestone.year}
                  </span>
                </div>
                <div className="flex-1">
                  <p className="font-body text-lg text-hunter-700">
                    {milestone.event}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards & Recognition */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-4xl md:text-5xl text-hunter-800 mb-4">
              Awards & Recognition
            </h2>
            <p className="font-body text-lg text-hunter-600 max-w-2xl mx-auto">
              Recognized for excellence in architectural design
            </p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-8">
            {awards.map((award, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-6 rounded-lg shadow-lg text-center"
              >
                <Award className="w-16 h-16 mx-auto mb-4 text-hunter-600" />
                <h3 className="font-heading text-xl text-hunter-800 mb-2">
                  {award.title}
                </h3>
                <p className="font-body text-hunter-600">{award.year}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-20 bg-hunter-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="font-heading text-4xl md:text-5xl text-hunter-800 mb-8">
              Credentials & Affiliations
            </h2>
            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="font-heading text-xl text-hunter-800 mb-2">
                  Council of Architecture
                </h3>
                <p className="font-body text-hunter-600">CA/29066/2013</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="font-heading text-xl text-hunter-800 mb-2">IIID</h3>
                <p className="font-body text-hunter-600">Member since 2020</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="font-heading text-xl text-hunter-800 mb-2">IGBC</h3>
                <p className="font-body text-hunter-600">
                  Certified Professional Member since 2021
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-hunter-800 text-white relative overflow-hidden">
        <GridPattern className="opacity-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-4xl md:text-5xl mb-6">
              Let's Create Something Remarkable
            </h2>
            <p className="font-body text-xl text-hunter-100 mb-8 max-w-2xl mx-auto">
              Ready to transform your vision into reality? We'd love to hear about
              your project.
            </p>
            <Link
              href="/contact"
              className="bg-white text-hunter-800 px-8 py-4 rounded-md hover:bg-hunter-50 transition-colors font-body font-medium inline-flex items-center"
            >
              Contact Us <ArrowRight className="ml-2" size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
