"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { BackgroundPaths } from "@/components/ui/background-paths";
import { Button } from "@/components/ui/button";
import { Award, Target, Eye, CheckCircle } from "lucide-react";

function HeroSection() {
  return (
    <div className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-white">
      <div className="absolute inset-0">
        <BackgroundPaths title="Our Story" />
      </div>
    </div>
  );
}

function StorySection() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-dark mb-8">
              12 Years of Architectural Excellence
            </h2>
            <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
              <p>
                Defence Colony Design Workshop was founded with a singular vision: to create architecture that
                transcends the ordinary and enriches lives. Based in Shahdara, we have spent 12 years transforming
                this vision into reality through thoughtful design and meticulous execution.
              </p>
              <p>
                What began as a passion for creating meaningful spaces has evolved into a comprehensive architectural
                practice serving clients across Delhi NCR and beyond. Today, with 128+ completed projects spanning
                65,926 sq.ft, we continue to push boundaries while honoring the fundamental principles of good design.
              </p>
              <p>
                Our journey has been marked by continuous learning, innovation, and an unwavering commitment to
                excellence. Each project we undertake is an opportunity to create something unique—a space that tells
                a story, serves a purpose, and stands the test of time.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function PhilosophySection() {
  const principles = [
    "Contextually Responsive: Designed to harmonize with its surroundings",
    "Functionally Excellent: Optimized for how spaces are actually used",
    "Aesthetically Refined: Beautiful in its simplicity and detail",
    "Sustainably Conscious: Mindful of environmental impact",
    "Technologically Current: Leveraging latest tools and methods",
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-dark mb-6">
              Design Philosophy
            </h2>
            <p className="text-xl text-primary font-semibold mb-8">
              Sustainable design that respects environment and culture
            </p>
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              At Defence Colony Design Workshop, we believe that great architecture emerges from a deep understanding
              of context, client needs, and the interplay between form and function. Our Minimalist approach ensures
              that every project we deliver is:
            </p>
            <ul className="space-y-4">
              {principles.map((principle, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start space-x-3"
                >
                  <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">{principle}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function MissionVisionSection() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-primary/10 to-apricot/10 p-8 rounded-lg"
          >
            <Target className="w-12 h-12 text-primary mb-4" />
            <h3 className="text-3xl font-heading font-bold text-dark mb-4">Our Mission</h3>
            <p className="text-gray-700 leading-relaxed">
              To deliver architectural solutions that exceed expectations, enhance lives, and contribute positively
              to the built environment through innovative design, technical expertise, and unwavering commitment to
              quality.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-apricot/10 to-primary/10 p-8 rounded-lg"
          >
            <Eye className="w-12 h-12 text-primary mb-4" />
            <h3 className="text-3xl font-heading font-bold text-dark mb-4">Our Vision</h3>
            <p className="text-gray-700 leading-relaxed">
              To be the most trusted architecture firm in Shahdara, known for design excellence, client satisfaction,
              and meaningful contribution to urban development.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function MilestonesSection() {
  const milestones = [
    { year: "2012", event: "Firm established in Shahdara" },
    { year: "2017", event: "Completed 25th project milestone" },
    { year: "2021", event: "Won World Architecture Festival Award Nominee" },
    { year: "2022", event: "Expanded team to 11 professionals" },
    { year: "Present", event: "128+ projects completed across 65,926 sq.ft" },
  ];

  return (
    <section className="py-20 bg-dark text-white">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-12 text-center">
            Our Journey
          </h2>
          <div className="space-y-8">
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start space-x-6 border-l-4 border-primary pl-6 py-2"
              >
                <div className="text-2xl font-heading font-bold text-primary flex-shrink-0 w-24">
                  {milestone.year}
                </div>
                <div className="text-lg text-gray-300">{milestone.event}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function AwardsSection() {
  const awards = [
    {
      title: "World Architecture Festival Award Nominee",
      year: "2021",
      icon: Award,
    },
    {
      title: "Trends Excellence Award for Architecture",
      year: "2020",
      icon: Award,
    },
    {
      title: "HUDCO Design Award",
      year: "2023",
      icon: Award,
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-primary/5 to-apricot/5">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-dark mb-4">
            Awards & Recognition
          </h2>
          <p className="text-lg text-gray-600">Recognized for excellence in architectural design</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {awards.map((award, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-6 rounded-lg shadow-lg text-center"
            >
              <award.icon className="w-16 h-16 mx-auto mb-4 text-primary" />
              <h3 className="text-xl font-heading font-bold text-dark mb-2">{award.title}</h3>
              <p className="text-lg text-primary font-semibold">{award.year}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-20 bg-primary text-white">
      <div className="container mx-auto px-4 md:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
            Let's Create Something Remarkable
          </h2>
          <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
            Ready to transform your vision into reality? We'd love to hear about your project.
          </p>
          <Button
            asChild
            size="lg"
            className="bg-dark hover:bg-dark/90 text-white font-semibold text-lg px-8 py-6"
          >
            <Link href="/contact">Contact Us</Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <>
      <HeroSection />
      <StorySection />
      <PhilosophySection />
      <MissionVisionSection />
      <MilestonesSection />
      <AwardsSection />
      <CTASection />
    </>
  );
}
