"use client";

import { motion } from "framer-motion";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { CheckCircle2, Target, Eye, Award, Users, Building2 } from "lucide-react";

export default function About() {
  const values = [
    {
      icon: Target,
      title: "Our Mission",
      description:
        "To create architecture that transcends the ordinary and enriches lives through thoughtful design and meticulous execution.",
    },
    {
      icon: Eye,
      title: "Our Vision",
      description:
        "To be recognized as leaders in innovative architectural solutions that blend functionality with aesthetic excellence.",
    },
    {
      icon: Award,
      title: "Our Values",
      description:
        "Excellence, innovation, sustainability, and client satisfaction drive every decision we make.",
    },
  ];

  const milestones = [
    { year: "2002", event: "Founded in Karol Bagh, Delhi NCR" },
    { year: "2008", event: "Completed 50th project milestone" },
    { year: "2015", event: "Expanded team to 12 professionals" },
    { year: "2020", event: "Achieved 100+ projects portfolio" },
    { year: "2025", event: "132+ successful projects and growing" },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-sepia-gradient text-sepia-50 overflow-hidden">
        <AnimatedGridPattern
          numSquares={40}
          maxOpacity={0.2}
          duration={3}
          className="absolute inset-0 text-sepia-300"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">About Us</h1>
            <p className="text-xl md:text-2xl text-sepia-100 max-w-3xl mx-auto">
              23 years of transforming architectural visions into reality
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-sepia-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-sepia-900 mb-6">
                Our Story
              </h2>
              <p className="text-lg text-sepia-700 mb-6">
                Pooja Verma Design & Build was founded with a singular vision:
                to create architecture that transcends the ordinary and enriches
                lives. Based in Karol Bagh, we have spent 23 years transforming
                this vision into reality through thoughtful design and
                meticulous execution.
              </p>
              <p className="text-lg text-sepia-700 mb-6">
                Our journey has been marked by a commitment to innovative
                solutions for modern living challenges. Every project we
                undertake is an opportunity to push boundaries, exceed
                expectations, and create spaces that inspire.
              </p>
              <div className="grid grid-cols-2 gap-6 mt-8">
                <div className="bg-sepia-100 p-6 rounded-xl">
                  <Building2 className="text-sepia-600 mb-3" size={32} />
                  <div className="text-3xl font-bold text-sepia-900 mb-1">
                    132+
                  </div>
                  <div className="text-sepia-700">Completed Projects</div>
                </div>
                <div className="bg-sepia-100 p-6 rounded-xl">
                  <Users className="text-sepia-600 mb-3" size={32} />
                  <div className="text-3xl font-bold text-sepia-900 mb-1">
                    12
                  </div>
                  <div className="text-sepia-700">Team Members</div>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop"
                alt="Our Office"
                className="rounded-2xl shadow-2xl w-full h-[500px] object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-sepia-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-sepia-900 mb-4">
              What Drives Us
            </h2>
            <p className="text-lg text-sepia-700 max-w-2xl mx-auto">
              Our core values guide every decision and shape every project
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-sepia-50 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="bg-sepia-gradient w-16 h-16 rounded-xl flex items-center justify-center mb-6">
                  <value.icon className="text-sepia-50" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-sepia-900 mb-4">
                  {value.title}
                </h3>
                <p className="text-sepia-700">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 bg-sepia-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-sepia-900 mb-4">
              Our Journey
            </h2>
            <p className="text-lg text-sepia-700 max-w-2xl mx-auto">
              Key milestones in our 23-year legacy
            </p>
          </motion.div>

          <div className="space-y-8">
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-center gap-6"
              >
                <div className="bg-sepia-gradient text-sepia-50 w-24 h-24 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                  <span className="text-2xl font-bold">{milestone.year}</span>
                </div>
                <div className="flex-1 bg-sepia-100 p-6 rounded-xl shadow-md">
                  <p className="text-lg text-sepia-900 font-medium">
                    {milestone.event}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials Section */}
      <section className="py-20 bg-sepia-gradient text-sepia-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Our Credentials
            </h2>
            <p className="text-xl text-sepia-100 max-w-2xl mx-auto mb-12">
              Excellence backed by experience and expertise
            </p>
            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="space-y-4">
                <CheckCircle2 className="mx-auto text-sepia-300" size={40} />
                <p className="text-xl font-semibold">132+ Completed Projects</p>
              </div>
              <div className="space-y-4">
                <CheckCircle2 className="mx-auto text-sepia-300" size={40} />
                <p className="text-xl font-semibold">
                  12 Professional Team Members
                </p>
              </div>
              <div className="space-y-4">
                <CheckCircle2 className="mx-auto text-sepia-300" size={40} />
                <p className="text-xl font-semibold">23 Years of Experience</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
