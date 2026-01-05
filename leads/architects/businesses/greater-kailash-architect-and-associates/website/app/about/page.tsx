"use client";

import { motion } from "framer-motion";
import { AnimatedTooltip } from "@/components/ui/animated-tooltip";
import { Award, Target, Heart, Lightbulb } from "lucide-react";
import Image from "next/image";

export default function AboutPage() {
  const teamMembers = [
    {
      id: 1,
      name: "Rajesh Kumar",
      designation: "Principal Architect",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    },
    {
      id: 2,
      name: "Priya Sharma",
      designation: "Lead Designer",
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
    },
    {
      id: 3,
      name: "Amit Patel",
      designation: "Project Manager",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
    },
    {
      id: 4,
      name: "Sneha Verma",
      designation: "Interior Architect",
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
    },
    {
      id: 5,
      name: "Vikram Singh",
      designation: "Landscape Architect",
      image:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
    },
    {
      id: 6,
      name: "Anita Desai",
      designation: "Senior Architect",
      image:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&q=80",
    },
  ];

  const values = [
    {
      icon: Award,
      title: "Excellence",
      description:
        "We strive for excellence in every project, delivering exceptional architectural solutions that exceed expectations.",
    },
    {
      icon: Target,
      title: "Innovation",
      description:
        "Embracing cutting-edge design principles and sustainable practices to create forward-thinking spaces.",
    },
    {
      icon: Heart,
      title: "Client-Focused",
      description:
        "Your vision is our priority. We collaborate closely to ensure every detail reflects your needs.",
    },
    {
      icon: Lightbulb,
      title: "Creativity",
      description:
        "Pushing boundaries with imaginative designs that transform ordinary spaces into extraordinary experiences.",
    },
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary-50 to-aqua-light/10">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-dark mb-6">
              About Greater Kailash Architect & Associates
            </h1>
            <p className="text-xl text-dark-light font-body">
              11 years of architectural excellence, transforming visions into reality
              through innovative design and meticulous execution.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-dark mb-6">Our Story</h2>
              <p className="text-dark-light font-body mb-4 text-lg">
                Greater Kailash Architect & Associates was founded with a singular
                vision: to create architecture that transcends the ordinary and
                enriches lives. Based in Hauz Khas, we have spent 11 years
                transforming this vision into reality through thoughtful design and
                meticulous execution.
              </p>
              <p className="text-dark-light font-body mb-6 text-lg">
                Our journey has been marked by a commitment to innovative solutions
                for modern living challenges, sustainable design practices, and a
                deep understanding of our clients' needs.
              </p>

              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="text-dark font-semibold">
                    106+ Completed Projects
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="text-dark font-semibold">
                    10 Professional Team Members
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="text-dark font-semibold">
                    11 Years of Experience
                  </span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative h-[500px] rounded-2xl overflow-hidden shadow-xl"
            >
              <Image
                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80"
                alt="About Greater Kailash Architect & Associates"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gradient-to-br from-primary-50 to-aqua-light/10">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-dark mb-4">
              Our Values
            </h2>
            <p className="text-xl text-dark-light font-body max-w-2xl mx-auto">
              The principles that guide our work and define our commitment to
              excellence
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <value.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-dark mb-3">
                  {value.title}
                </h3>
                <p className="text-dark-light font-body">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-dark mb-4">
              Meet Our Team
            </h2>
            <p className="text-xl text-dark-light font-body max-w-2xl mx-auto mb-12">
              A dedicated team of professionals committed to bringing your
              architectural vision to life
            </p>

            <div className="flex justify-center">
              <AnimatedTooltip items={teamMembers} />
            </div>

            <p className="text-dark-light font-body mt-8 max-w-2xl mx-auto">
              Our diverse team brings together expertise in architecture, interior
              design, landscape architecture, and project management to deliver
              comprehensive solutions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Credentials Section */}
      <section className="py-20 bg-dark text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold mb-6 text-primary">
                Our Credentials
              </h2>
              <p className="text-primary-200 font-body mb-6 text-lg">
                With over a decade of experience in the architectural industry, we
                have established ourselves as a trusted partner for diverse projects
                across residential, commercial, and institutional sectors.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">
                      Certified Professionals
                    </h4>
                    <p className="text-primary-200 font-body">
                      Our team holds relevant certifications and licenses from
                      recognized architectural bodies.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">
                      Award-Winning Designs
                    </h4>
                    <p className="text-primary-200 font-body">
                      Recognition for excellence in architectural design and
                      innovation.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">
                      Sustainable Practices
                    </h4>
                    <p className="text-primary-200 font-body">
                      Commitment to environmentally responsible design and
                      construction methods.
                    </p>
                  </div>
                </li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-6"
            >
              <div className="bg-primary/10 rounded-2xl p-6 text-center">
                <h3 className="text-5xl font-bold text-primary mb-2">106+</h3>
                <p className="text-primary-200 font-body">Projects</p>
              </div>
              <div className="bg-primary/10 rounded-2xl p-6 text-center">
                <h3 className="text-5xl font-bold text-primary mb-2">11</h3>
                <p className="text-primary-200 font-body">Years</p>
              </div>
              <div className="bg-primary/10 rounded-2xl p-6 text-center">
                <h3 className="text-5xl font-bold text-primary mb-2">10</h3>
                <p className="text-primary-200 font-body">Team Members</p>
              </div>
              <div className="bg-primary/10 rounded-2xl p-6 text-center">
                <h3 className="text-5xl font-bold text-primary mb-2">95%</h3>
                <p className="text-primary-200 font-body">Satisfaction</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
