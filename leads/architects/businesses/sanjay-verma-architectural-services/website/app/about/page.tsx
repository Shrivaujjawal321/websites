"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Award, Users, Lightbulb, Target, CheckCircle2 } from "lucide-react";

export default function About() {
  const values = [
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "Pushing boundaries with creative solutions that blend tradition with modernity.",
    },
    {
      icon: Target,
      title: "Excellence",
      description: "Unwavering commitment to quality in every project we undertake.",
    },
    {
      icon: Users,
      title: "Collaboration",
      description: "Working closely with clients to bring their visions to life.",
    },
    {
      icon: Award,
      title: "Integrity",
      description: "Building trust through transparency, honesty, and ethical practices.",
    },
  ];

  const achievements = [
    "29+ Successfully Completed Projects",
    "24 Years of Architectural Excellence",
    "5 Professional Team Members",
    "95% Client Satisfaction Rate",
    "Award-Winning Designs",
    "Heritage Conservation Specialist",
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-payne-50 to-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-6xl font-neuton font-bold text-payne-dark mb-6">
              About Sanjay Verma Architectural Services
            </h1>
            <p className="text-xl text-payne-700 max-w-3xl mx-auto font-chivo">
              Creating spaces that blend functionality with aesthetic appeal
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-neuton font-bold text-payne-dark mb-6">Our Story</h2>
              <p className="text-lg text-payne-700 mb-6 font-chivo">
                Sanjay Verma Architectural Services was founded with a singular vision: to create
                architecture that transcends the ordinary and enriches lives. Based in Mayur Vihar,
                Delhi NCR, we have spent 24 years transforming this vision into reality through
                thoughtful design and meticulous execution.
              </p>
              <p className="text-lg text-payne-700 mb-6 font-chivo">
                Our approach combines traditional craftsmanship with modern innovation, creating
                spaces that are not only beautiful but also functional and sustainable. We
                specialize in heritage conservation, residential design, and commercial architecture,
                bringing expertise and passion to every project.
              </p>
              <p className="text-lg text-payne-700 font-chivo">
                With a team of 5 dedicated professionals and over 29 completed projects, we continue
                to push the boundaries of architectural excellence while maintaining our commitment
                to client satisfaction and design integrity.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl"
            >
              <Image
                src="/assets/images/about-hero.png"
                alt="About Sanjay Verma Architectural Services"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-payne-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-neuton font-bold text-payne-dark mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-payne-700 max-w-2xl mx-auto font-chivo">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-payne-200 text-center"
              >
                <div className="w-16 h-16 bg-payne-primary/10 rounded-full flex items-center justify-center mb-6 mx-auto">
                  <value.icon className="text-payne-primary" size={32} />
                </div>
                <h3 className="text-2xl font-neuton font-bold text-payne-dark mb-4">
                  {value.title}
                </h3>
                <p className="text-payne-700 font-chivo">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-neuton font-bold text-payne-dark mb-6">
                Our Credentials
              </h2>
              <p className="text-lg text-payne-700 mb-8 font-chivo">
                Over two decades of architectural excellence have earned us recognition and trust in
                the industry. Our commitment to quality and innovation is reflected in every project
                we deliver.
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                {achievements.map((achievement, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-start space-x-3"
                  >
                    <CheckCircle2 className="text-payne-primary flex-shrink-0 mt-1" size={24} />
                    <span className="text-payne-700 font-chivo">{achievement}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-payne-dark text-white p-12 rounded-2xl shadow-2xl"
            >
              <h3 className="text-3xl font-neuton font-bold mb-8">Why Choose Us?</h3>
              <div className="space-y-6">
                <div>
                  <h4 className="text-xl font-neuton font-bold mb-2">Expertise</h4>
                  <p className="text-payne-200 font-chivo">
                    24 years of experience in heritage conservation, residential, and commercial
                    architecture.
                  </p>
                </div>
                <div>
                  <h4 className="text-xl font-neuton font-bold mb-2">Quality</h4>
                  <p className="text-payne-200 font-chivo">
                    Uncompromising attention to detail and commitment to excellence in every
                    project.
                  </p>
                </div>
                <div>
                  <h4 className="text-xl font-neuton font-bold mb-2">Innovation</h4>
                  <p className="text-payne-200 font-chivo">
                    Blending traditional craftsmanship with modern design principles and
                    sustainable practices.
                  </p>
                </div>
                <div>
                  <h4 className="text-xl font-neuton font-bold mb-2">Client Focus</h4>
                  <p className="text-payne-200 font-chivo">
                    95% client satisfaction rate through personalized service and collaborative
                    approach.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-20 bg-payne-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-4xl md:text-5xl font-neuton font-bold text-payne-dark mb-4">
              Based in Mayur Vihar, Delhi NCR
            </h2>
            <p className="text-xl text-payne-700 max-w-2xl mx-auto mb-8 font-chivo">
              Serving clients across Delhi NCR with architectural excellence and personalized
              service
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="inline-flex items-center justify-center bg-payne-primary text-white px-8 py-3 rounded-lg hover:bg-payne-dark transition-colors font-chivo font-semibold shadow-md hover:shadow-lg"
              >
                Get in Touch
              </a>
              <a
                href="tel:+911123761837"
                className="inline-flex items-center justify-center border-2 border-payne-primary text-payne-primary px-8 py-3 rounded-lg hover:bg-payne-primary hover:text-white transition-colors font-chivo font-semibold"
              >
                Call Us
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
