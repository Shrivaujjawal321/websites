"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { Boxes } from "@/components/ui/background-boxes";
import { Award, Users, Target, Lightbulb } from "lucide-react";

export default function About() {
  const values = [
    {
      icon: <Target size={32} />,
      title: "Excellence",
      description: "We strive for perfection in every project, ensuring the highest standards of architectural design.",
    },
    {
      icon: <Lightbulb size={32} />,
      title: "Innovation",
      description: "Embracing cutting-edge technology and creative solutions to push architectural boundaries.",
    },
    {
      icon: <Users size={32} />,
      title: "Collaboration",
      description: "Working closely with clients to transform their vision into architectural masterpieces.",
    },
    {
      icon: <Award size={32} />,
      title: "Sustainability",
      description: "Committed to eco-friendly designs that respect and preserve our environment.",
    },
  ];

  const team = [
    {
      name: "John Anderson",
      role: "Principal Architect",
      image: "/images/team-1.jpg",
    },
    {
      name: "Sarah Mitchell",
      role: "Senior Designer",
      image: "/images/team-2.jpg",
    },
    {
      name: "Michael Chen",
      role: "Project Manager",
      image: "/images/team-3.jpg",
    },
    {
      name: "Emily Rodriguez",
      role: "Sustainability Consultant",
      image: "/images/team-4.jpg",
    },
  ];

  return (
    <div>
      {/* Hero Section with Background Boxes */}
      <section className="relative min-h-[70vh] w-full overflow-hidden bg-pewter-900 flex flex-col items-center justify-center">
        <div className="absolute inset-0 w-full h-full bg-pewter-900 z-20 [mask-image:radial-gradient(transparent,white)] pointer-events-none" />
        <Boxes />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-20 max-w-4xl mx-auto px-4 text-center"
        >
          <h1 className="font-heading text-5xl md:text-7xl font-bold text-white mb-6">
            About Us
          </h1>
          <p className="font-body text-xl md:text-2xl text-silver-200 max-w-3xl mx-auto">
            Crafting architectural excellence since 2000, transforming visions into iconic structures
          </p>
        </motion.div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="font-heading text-4xl md:text-5xl font-bold text-black mb-6">
                Our Story
              </h2>
              <div className="space-y-4 font-body text-pewter-700">
                <p>
                  Founded in 2000, Contemporary Architect & Associates has been at the forefront of innovative architectural design for over two decades. Our journey began with a simple vision: to create spaces that inspire, function beautifully, and stand the test of time.
                </p>
                <p>
                  Through years of dedication and countless projects, we've built a reputation for excellence in sustainable architecture. Our team of talented architects, designers, and engineers work collaboratively to bring your dreams to life, always pushing the boundaries of what's possible.
                </p>
                <p>
                  Today, we're proud to have completed over 150 projects, won 40+ prestigious awards, and maintained a 95% client satisfaction rate. But our greatest achievement is seeing the joy and satisfaction our designs bring to the people who live and work in them.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative h-[500px] rounded-sm overflow-hidden shadow-2xl"
            >
              <Image
                src="/images/about-hero.png"
                alt="Our Office"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-silver-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-black mb-4">
              Our Core Values
            </h2>
            <p className="font-body text-lg text-pewter-600 max-w-2xl mx-auto">
              The principles that guide every project we undertake
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-sm shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="text-black mb-4">{value.icon}</div>
                <h3 className="font-heading text-xl font-bold text-black mb-3">
                  {value.title}
                </h3>
                <p className="font-body text-pewter-600">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-black mb-4">
              Meet Our Team
            </h2>
            <p className="font-body text-lg text-pewter-600 max-w-2xl mx-auto">
              Talented professionals dedicated to bringing your vision to life
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="relative h-80 mb-4 rounded-sm overflow-hidden shadow-lg">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover grayscale hover:grayscale-0 transition-all duration-300"
                  />
                </div>
                <h3 className="font-heading text-xl font-bold text-black mb-1">
                  {member.name}
                </h3>
                <p className="font-body text-pewter-600">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards Section */}
      <section className="py-24 bg-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
              Awards & Recognition
            </h2>
            <p className="font-body text-lg text-silver-300 max-w-2xl mx-auto">
              Honored for excellence in architectural design and innovation
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { year: "2024", award: "Best Sustainable Design Award", org: "Architecture Excellence" },
              { year: "2023", award: "Innovation in Architecture", org: "Design Institute" },
              { year: "2022", award: "Commercial Project of the Year", org: "Global Architecture Forum" },
            ].map((award, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-pewter-900 p-8 rounded-sm border border-pewter-700"
              >
                <Award size={40} className="text-silver-400 mb-4" />
                <div className="font-heading text-2xl font-bold mb-2">{award.year}</div>
                <h3 className="font-body text-lg font-semibold mb-2">{award.award}</h3>
                <p className="font-body text-silver-400 text-sm">{award.org}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
