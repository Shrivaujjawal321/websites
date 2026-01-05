"use client";
import { Vortex } from "@/components/ui/vortex";
import { CanvasRevealEffect } from "@/components/ui/canvas-reveal-effect";
import { AnimatedTooltip } from "@/components/ui/animated-tooltip";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Building2, Home, Sparkles, Users, Award, TrendingUp } from "lucide-react";

const teamMembers = [
  {
    id: 1,
    name: "Lead Architect",
    designation: "Design Director",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop",
  },
  {
    id: 2,
    name: "Senior Designer",
    designation: "Project Manager",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop",
  },
  {
    id: 3,
    name: "Interior Specialist",
    designation: "Design Consultant",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop",
  },
];

function ServiceCard({
  title,
  icon,
  description,
}: {
  title: string;
  icon: React.ReactNode;
  description: string;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="border border-bistre/20 group/canvas-card flex items-center justify-center max-w-sm w-full mx-auto p-8 relative h-[30rem] bg-[#FBF8F3] rounded-lg shadow-lg hover:shadow-2xl transition-shadow"
    >
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="h-full w-full absolute inset-0"
          >
            <CanvasRevealEffect
              animationSpeed={3}
              containerClassName="bg-bistre"
              colors={[
                [61, 43, 31],
                [107, 83, 68],
              ]}
              dotSize={2}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-20 text-center">
        <div className="text-center group-hover/canvas-card:-translate-y-4 group-hover/canvas-card:opacity-0 transition duration-200 w-full mx-auto flex flex-col items-center justify-center">
          <div className="w-20 h-20 rounded-full bg-bistre text-[#FBF8F3] flex items-center justify-center mb-6">
            {icon}
          </div>
          <h3 className="font-heading text-2xl text-bistre mb-3">{title}</h3>
          <p className="font-body text-bistre-light">{description}</p>
        </div>
        <h2 className="text-[#FBF8F3] text-xl opacity-0 group-hover/canvas-card:opacity-100 relative z-10 mt-4 font-heading group-hover/canvas-card:-translate-y-2 transition duration-200">
          {title}
        </h2>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section with Vortex */}
      <section className="h-screen w-full">
        <Vortex
          backgroundColor="#3D2B1F"
          rangeY={800}
          particleCount={500}
          baseHue={30}
          className="flex items-center flex-col justify-center px-2 md:px-10 py-4 w-full h-full"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl"
          >
            <h1 className="text-[#FBF8F3] text-4xl md:text-7xl font-heading mb-6">
              Premium Interior Architects
            </h1>
            <p className="text-bistre-light text-lg md:text-2xl mb-8 max-w-2xl mx-auto font-body">
              Transforming spaces with timeless design rooted in contextual sensitivity.
              9 years of architectural excellence in Karol Bagh.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center">
              <Link
                href="/portfolio"
                className="px-8 py-4 bg-bistre-accent hover:bg-bistre-light transition duration-200 rounded-full text-[#FBF8F3] font-body text-lg shadow-lg"
              >
                View Our Work
              </Link>
              <Link
                href="/contact"
                className="px-8 py-4 text-[#FBF8F3] border-2 border-bistre-accent hover:bg-bistre-accent/20 transition duration-200 rounded-full font-body text-lg"
              >
                Get In Touch
              </Link>
            </div>
          </motion.div>
        </Vortex>
      </section>

      {/* Services Section with Canvas Reveal */}
      <section className="py-20 bg-[#FBF8F3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl text-bistre mb-4">
              Our Expertise
            </h2>
            <p className="text-bistre-light text-lg max-w-2xl mx-auto font-body">
              Comprehensive architectural solutions tailored to your vision
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <ServiceCard
              title="Landscape Architecture"
              icon={<Sparkles size={40} />}
              description="Expert landscape architecture solutions delivered with innovation and attention to detail"
            />
            <ServiceCard
              title="Residential Design"
              icon={<Home size={40} />}
              description="Creating homes that blend comfort, elegance, and functionality seamlessly"
            />
          </div>

          <div className="text-center">
            <Link
              href="/services"
              className="inline-block bg-bistre text-[#FBF8F3] px-8 py-4 rounded-full hover:bg-bistre-dark transition-colors font-body text-lg"
            >
              Explore All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-bistre text-[#FBF8F3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="font-heading text-5xl md:text-6xl mb-2 text-bistre-accent">29+</div>
              <div className="font-body text-bistre-light">Completed Projects</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="font-heading text-5xl md:text-6xl mb-2 text-bistre-accent">9</div>
              <div className="font-body text-bistre-light">Years Experience</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="font-heading text-5xl md:text-6xl mb-2 text-bistre-accent">13</div>
              <div className="font-body text-bistre-light">Team Members</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="font-heading text-5xl md:text-6xl mb-2 text-bistre-accent">100%</div>
              <div className="font-body text-bistre-light">Client Satisfaction</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team Section with Animated Tooltip */}
      <section className="py-20 bg-bistre-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-4xl md:text-5xl text-[#FBF8F3] mb-4">
              Meet Our Team
            </h2>
            <p className="text-bistre-light text-lg mb-12 font-body">
              Passionate professionals dedicated to creating exceptional spaces
            </p>
            <div className="flex justify-center">
              <AnimatedTooltip items={teamMembers} />
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-bistre via-bistre-dark to-bistre-dark text-[#FBF8F3] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.4"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
          }} />
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-4xl md:text-5xl mb-6">
              Ready to Transform Your Space?
            </h2>
            <p className="text-xl mb-8 text-bistre-light font-body">
              Let's collaborate to bring your architectural vision to life. Contact us today for a free consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="bg-bistre-accent text-[#FBF8F3] px-8 py-4 rounded-full hover:bg-bistre-light transition-colors font-body text-lg inline-block"
              >
                Schedule Consultation
              </Link>
              <a
                href="tel:+911127151716"
                className="border-2 border-bistre-accent text-[#FBF8F3] px-8 py-4 rounded-full hover:bg-bistre-accent/20 transition-colors font-body text-lg inline-block"
              >
                Call Now
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
