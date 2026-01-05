"use client";

import { motion } from "framer-motion";
import { BackgroundPaths } from "@/components/ui/background-paths";
import { Award, Target, Eye, Users, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function AboutPage() {
  return (
    <>
      <HeroSection />
      <StorySection />
      <PhilosophySection />
      <MissionVisionSection />
      <MilestonesSection />
      <CredentialsSection />
      <AwardsSection />
      <CTASection />
    </>
  );
}

function HeroSection() {
  return (
    <BackgroundPaths title="Our Story">
      <motion.p
        className="text-lg md:text-xl text-gray-600 mt-6 font-body"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
      >
        19 years of architectural excellence in Saket
      </motion.p>
    </BackgroundPaths>
  );
}

function StorySection() {
  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-lg md:text-xl text-gray-700 font-body leading-relaxed mb-6">
              Priya Kapoor Architect & Associates was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Saket, we have spent 19 years transforming this vision into reality through thoughtful design and meticulous execution.
            </p>
            <p className="text-lg md:text-xl text-gray-700 font-body leading-relaxed mb-6">
              What began as a passion for creating meaningful spaces has evolved into a comprehensive architectural practice serving clients across Delhi NCR and beyond. Today, with 31+ completed projects spanning 97,500 sq.ft, we continue to push boundaries while honoring the fundamental principles of good design.
            </p>
            <p className="text-lg md:text-xl text-gray-700 font-body leading-relaxed">
              Our journey has been marked by continuous learning, innovation, and an unwavering commitment to excellence. Each project we undertake is an opportunity to create something unique—a space that tells a story, serves a purpose, and stands the test of time.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function PhilosophySection() {
  const principles = [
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
  ];

  return (
    <section className="py-20 md:py-32 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-6xl font-heading font-bold text-gray-900 mb-6">
            Design Philosophy
          </h2>
          <p className="text-xl text-primary font-body font-semibold mb-6">
            Human-centric design focused on user experience
          </p>
          <p className="text-lg text-gray-700 font-body max-w-3xl mx-auto leading-relaxed">
            At Priya Kapoor Architect & Associates, we believe that great architecture emerges from a deep understanding of context, client needs, and the interplay between form and function. Our Traditional with Modern Elements approach ensures that every project we deliver is:
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {principles.map((principle, index) => (
            <motion.div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 group hover:border-primary/30"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <div className="w-6 h-6 bg-primary rounded-full"></div>
              </div>
              <h3 className="text-xl font-heading font-bold text-gray-900 mb-3">
                {principle.title}
              </h3>
              <p className="text-gray-600 font-body">
                {principle.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function MissionVisionSection() {
  return (
    <section className="py-20 md:py-32 bg-gradient-to-br from-primary to-primary-dark text-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-4">
              <Target className="w-12 h-12" />
              <h2 className="text-3xl md:text-4xl font-heading font-bold">
                Our Mission
              </h2>
            </div>
            <p className="text-lg font-body leading-relaxed opacity-95">
              To deliver architectural solutions that exceed expectations, enhance lives, and contribute positively to the built environment through innovative design, technical expertise, and unwavering commitment to quality.
            </p>
          </motion.div>

          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-4">
              <Eye className="w-12 h-12" />
              <h2 className="text-3xl md:text-4xl font-heading font-bold">
                Our Vision
              </h2>
            </div>
            <p className="text-lg font-body leading-relaxed opacity-95">
              To be the most trusted architecture firm in Saket, known for design excellence, client satisfaction, and meaningful contribution to urban development.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function MilestonesSection() {
  const milestones = [
    { year: "2005", event: "Firm established in Saket" },
    { year: "2010", event: "Completed 25th project milestone" },
    { year: "2015", event: "Expanded team to 12 professionals" },
    { year: "2021", event: "Won World Architecture Festival Award Nominee" },
    { year: "Present", event: "31+ projects completed across 97,500 sq.ft" },
  ];

  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-6xl font-heading font-bold text-gray-900 mb-4">
            Milestones
          </h2>
        </motion.div>

        <div className="max-w-4xl mx-auto space-y-8">
          {milestones.map((milestone, index) => (
            <motion.div
              key={index}
              className="flex items-start gap-6 group"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="flex-shrink-0 w-24 text-right">
                <span className="text-2xl font-heading font-bold text-primary">
                  {milestone.year}
                </span>
              </div>
              <div className="flex-shrink-0 w-4 h-4 bg-primary rounded-full mt-2 group-hover:scale-125 transition-transform"></div>
              <div className="flex-grow pt-1">
                <p className="text-lg font-body text-gray-700">
                  {milestone.event}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CredentialsSection() {
  return (
    <section className="py-20 md:py-32 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-6xl font-heading font-bold text-gray-900 mb-4">
            Credentials & Affiliations
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <motion.div
            className="bg-white p-8 rounded-2xl shadow-lg text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-heading font-bold text-gray-900 mb-2">
              Council of Architecture
            </h3>
            <p className="text-gray-600 font-body">
              Registration Number: CA/86839/2007
            </p>
          </motion.div>

          <motion.div
            className="bg-white p-8 rounded-2xl shadow-lg text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-heading font-bold text-gray-900 mb-2">
              IIA
            </h3>
            <p className="text-gray-600 font-body">
              Associate Member since 2020
            </p>
          </motion.div>

          <motion.div
            className="bg-white p-8 rounded-2xl shadow-lg text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-heading font-bold text-gray-900 mb-2">
              IIID
            </h3>
            <p className="text-gray-600 font-body">
              Member since 2017
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function AwardsSection() {
  const awards = [
    {
      title: "World Architecture Festival Award Nominee",
      year: "2024",
    },
    {
      title: "Trends Excellence Award for Architecture",
      year: "2020",
    },
    {
      title: "Archidesign Award for Sustainable Design",
      year: "2024",
    },
  ];

  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-6xl font-heading font-bold text-gray-900 mb-4">
            Awards & Recognition
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {awards.map((award, index) => (
            <motion.div
              key={index}
              className="bg-gradient-to-br from-primary to-primary-dark p-8 rounded-2xl shadow-xl text-white text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Award className="w-12 h-12 mx-auto mb-4" />
              <h3 className="text-xl font-heading font-bold mb-2">
                {award.title}
              </h3>
              <p className="text-lg font-body opacity-90">
                {award.year}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-20 md:py-32 bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-orange-500 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          className="text-center max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-6xl font-heading font-bold mb-6">
            Let's Create Something Remarkable
          </h2>
          <p className="text-lg md:text-xl text-gray-300 mb-8 font-body">
            Ready to transform your vision into reality? We'd love to hear about your project.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white rounded-full font-body font-semibold text-lg hover:bg-primary-light transition-all duration-300 shadow-xl hover:shadow-2xl group"
          >
            Contact Us
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
