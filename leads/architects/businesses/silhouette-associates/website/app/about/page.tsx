"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Users, Award, Briefcase, Target } from "lucide-react";
import { AnimatedTooltip } from "@/components/ui/animated-tooltip";

export default function About() {
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const stats = [
    { icon: Briefcase, number: "135+", label: "Completed Projects" },
    { icon: Users, number: "5", label: "Team Members" },
    { icon: Award, number: "10", label: "Years of Experience" },
    { icon: Target, number: "100%", label: "Client Satisfaction" },
  ];

  const team = [
    {
      id: 1,
      name: "Rajesh Kumar",
      designation: "Lead Architect",
      image:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80",
    },
    {
      id: 2,
      name: "Priya Sharma",
      designation: "Senior Designer",
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80",
    },
    {
      id: 3,
      name: "Amit Verma",
      designation: "Project Manager",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80",
    },
    {
      id: 4,
      name: "Neha Gupta",
      designation: "Heritage Specialist",
      image:
        "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-fern-50 to-white">
        <div className="container-custom">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-primary mb-6">About Silhouette Associates</h1>
            <p className="text-xl text-fern-700 leading-relaxed">
              Transforming visions into architectural masterpieces for over a
              decade
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-primary mb-6">Our Story</h2>
              <p className="text-lg text-fern-700 leading-relaxed mb-4">
                Silhouette Associates was founded with a singular vision: to
                create architecture that transcends the ordinary and enriches
                lives. Based in Defence Colony, we have spent 10 years
                transforming this vision into reality through thoughtful design
                and meticulous execution.
              </p>
              <p className="text-lg text-fern-700 leading-relaxed mb-4">
                Creating spaces that blend functionality with aesthetic appeal,
                we specialize in Healthcare Architecture, Heritage Conservation,
                and Commercial Spaces. Each project is approached with fresh
                eyes, innovative thinking, and unwavering commitment to
                excellence.
              </p>
              <p className="text-lg text-fern-700 leading-relaxed">
                Our portfolio of 135+ completed projects stands as testament to
                our dedication to creating spaces that inspire, function
                flawlessly, and stand the test of time.
              </p>
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative h-96 lg:h-[500px] rounded-lg overflow-hidden shadow-2xl"
            >
              <Image
                src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80"
                alt="Architectural workspace"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section bg-primary text-white noise-bg">
        <div className="container-custom">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-white mb-4">Our Credentials</h2>
            <p className="text-xl text-fern-100 max-w-2xl mx-auto">
              A decade of excellence in architectural innovation
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <stat.icon className="w-12 h-12 mx-auto mb-4 text-accent" />
                <div className="text-4xl font-heading font-bold mb-2">
                  {stat.number}
                </div>
                <div className="text-fern-100 text-lg">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section bg-fern-50">
        <div className="container-custom">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-primary mb-4">Meet Our Team</h2>
            <p className="text-lg text-fern-700 max-w-2xl mx-auto mb-8">
              Talented professionals dedicated to bringing your vision to life
            </p>
            <div className="flex justify-center">
              <AnimatedTooltip items={team} />
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
            {team.map((member, index) => (
              <motion.div
                key={member.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="card text-center"
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl mb-2 text-fern-900">{member.name}</h3>
                  <p className="text-fern-600">{member.designation}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section bg-white">
        <div className="container-custom">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-primary mb-4">Our Values</h2>
            <p className="text-lg text-fern-700 max-w-2xl mx-auto">
              The principles that guide our work and relationships
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Excellence",
                description:
                  "We pursue excellence in every project, ensuring the highest standards of design and execution.",
              },
              {
                title: "Innovation",
                description:
                  "We embrace innovative solutions and cutting-edge techniques to create unique architectural experiences.",
              },
              {
                title: "Sustainability",
                description:
                  "We are committed to sustainable design practices that respect the environment and future generations.",
              },
            ].map((value, index) => (
              <motion.div
                key={value.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="card p-8 text-center hover:border-2 hover:border-primary"
              >
                <h3 className="text-2xl mb-4 text-primary">{value.title}</h3>
                <p className="text-fern-700 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section bg-secondary text-white noise-bg">
        <div className="container-custom text-center">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            transition={{ duration: 0.6 }}
            className="text-white mb-4"
          >
            Let's Work Together
          </motion.h2>
          <motion.p
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-fern-100 mb-8 max-w-2xl mx-auto"
          >
            Ready to transform your vision into reality? Contact us today to
            discuss your project.
          </motion.p>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Link
              href="/contact"
              className="btn bg-white text-primary hover:bg-fern-50"
            >
              Get in Touch
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
