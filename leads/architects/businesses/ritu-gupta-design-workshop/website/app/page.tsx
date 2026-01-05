"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ArrowRight, Building2, Hotel, TreePine, Leaf, Award, Users, Clock } from "lucide-react";
import { CanvasRevealEffect } from "@/components/ui/canvas-reveal-effect";
import { AnimatedTooltip } from "@/components/ui/animated-tooltip";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";

// Team members for tooltip
const teamMembers = [
  {
    id: 1,
    name: "Ritu Gupta",
    designation: "Principal Architect",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop",
  },
  {
    id: 2,
    name: "Ankit Sharma",
    designation: "Senior Designer",
    image: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=400&h=400&fit=crop",
  },
  {
    id: 3,
    name: "Priya Malhotra",
    designation: "Project Manager",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
  },
  {
    id: 4,
    name: "Rahul Verma",
    designation: "Landscape Architect",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
  },
];

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section with Animated Grid Pattern */}
      <section className="relative min-h-[90vh] flex items-center justify-center bg-gradient-to-br from-wenge-dark via-wenge to-wenge-light overflow-hidden">
        <AnimatedGridPattern
          numSquares={30}
          maxOpacity={0.2}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(500px_circle_at_center,white,transparent)]",
            "inset-x-0 inset-y-[-30%] h-[200%] skew-y-12 fill-wenge-light/20 stroke-wenge-light/20"
          )}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-heading font-bold text-white mb-6"
          >
            Ritu Gupta Design Workshop
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto"
          >
            Transforming Spaces with Traditional and Modern Elements Design
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link
              href="/portfolio"
              className="px-8 py-4 bg-white text-wenge-dark font-semibold rounded-md hover:bg-gray-100 transition-colors duration-300 flex items-center gap-2"
            >
              View Projects
              <ArrowRight size={20} />
            </Link>
            <Link
              href="/contact"
              className="px-8 py-4 border-2 border-white text-white font-semibold rounded-md hover:bg-white hover:text-wenge-dark transition-colors duration-300"
            >
              Contact Us
            </Link>
          </motion.div>

          {/* Team Tooltip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-12 flex flex-col items-center"
          >
            <p className="text-gray-300 mb-4">Meet Our Expert Team</p>
            <AnimatedTooltip items={teamMembers} />
          </motion.div>
        </div>
      </section>

      {/* Services Section with Canvas Reveal */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-wenge-dark mb-4">
              Our Services
            </h2>
            <p className="text-lg text-wenge max-w-2xl mx-auto">
              Comprehensive architectural solutions tailored to your vision
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <ServiceCard
              title="Residential Design"
              icon={<Building2 className="w-12 h-12" />}
              description="Expert residential design solutions for your dream home"
              colors={[[100, 84, 82], [138, 117, 115]]}
            />
            <ServiceCard
              title="Hospitality Design"
              icon={<Hotel className="w-12 h-12" />}
              description="Creating memorable experiences in hospitality spaces"
              colors={[[61, 51, 50], [100, 84, 82]]}
            />
            <ServiceCard
              title="Landscape Architecture"
              icon={<TreePine className="w-12 h-12" />}
              description="Harmonizing nature with architectural beauty"
              colors={[[138, 117, 115], [100, 84, 82]]}
            />
            <ServiceCard
              title="Sustainable Architecture"
              icon={<Leaf className="w-12 h-12" />}
              description="Eco-friendly designs for a better tomorrow"
              colors={[[100, 84, 82], [61, 51, 50]]}
            />
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-8 py-4 bg-wenge text-white font-semibold rounded-md hover:bg-wenge-dark transition-colors duration-300"
            >
              View All Services
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-wenge via-wenge-dark to-wenge text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <StatCard icon={<Building2 />} value="133+" label="Projects Completed" />
            <StatCard icon={<Clock />} value="19" label="Years Experience" />
            <StatCard icon={<Users />} value="12" label="Team Members" />
            <StatCard icon={<Award />} value="95%" label="Client Satisfaction" />
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-wenge-dark mb-4">
              Featured Projects
            </h2>
            <p className="text-lg text-wenge max-w-2xl mx-auto">
              Explore our portfolio of award-winning architectural designs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Modern Villa Residence",
                category: "Residential",
                image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop",
              },
              {
                title: "Boutique Hotel Design",
                category: "Hospitality",
                image: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=800&h=600&fit=crop",
              },
              {
                title: "Urban Garden Landscape",
                category: "Landscape",
                image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop",
              },
            ].map((project, index) => (
              <ProjectCard key={index} {...project} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 px-8 py-4 bg-wenge text-white font-semibold rounded-md hover:bg-wenge-dark transition-colors duration-300"
            >
              View All Projects
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-wenge-dark text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Let's collaborate to bring your architectural vision to life. Contact us today for a free consultation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="px-8 py-4 bg-white text-wenge-dark font-semibold rounded-md hover:bg-gray-100 transition-colors duration-300"
            >
              Schedule Consultation
            </Link>
            <a
              href="tel:+911152306171"
              className="px-8 py-4 border-2 border-white text-white font-semibold rounded-md hover:bg-white hover:text-wenge-dark transition-colors duration-300"
            >
              Call Now
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

// Service Card with Canvas Reveal Effect
function ServiceCard({
  title,
  icon,
  description,
  colors,
}: {
  title: string;
  icon: React.ReactNode;
  description: string;
  colors: number[][];
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative border-2 border-wenge/20 rounded-lg p-6 h-80 flex flex-col items-center justify-center text-center overflow-hidden group cursor-pointer"
    >
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0"
          >
            <CanvasRevealEffect
              animationSpeed={3}
              containerClassName="bg-wenge-dark"
              colors={colors}
              dotSize={2}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-10 transition-all duration-300 group-hover:-translate-y-2">
        <div className="text-wenge group-hover:text-white transition-colors duration-300 mb-4">
          {icon}
        </div>
        <h3 className="text-xl font-heading font-bold text-wenge-dark group-hover:text-white transition-colors duration-300 mb-3">
          {title}
        </h3>
        <p className="text-wenge group-hover:text-gray-200 transition-colors duration-300 opacity-0 group-hover:opacity-100">
          {description}
        </p>
      </div>
    </div>
  );
}

// Stat Card
function StatCard({ icon, value, label }: { icon: React.ReactNode; value: string; label: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="text-center"
    >
      <div className="inline-flex items-center justify-center w-16 h-16 mb-4 text-wenge-light">
        {icon}
      </div>
      <div className="text-5xl font-heading font-bold mb-2">{value}</div>
      <div className="text-gray-300">{label}</div>
    </motion.div>
  );
}

// Project Card
function ProjectCard({ title, category, image }: { title: string; category: string; image: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-shadow duration-300"
    >
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-wenge-dark via-wenge-dark/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300"></div>
      <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
        <div className="text-sm text-wenge-light mb-2">{category}</div>
        <h3 className="text-2xl font-heading font-bold">{title}</h3>
      </div>
    </motion.div>
  );
}
