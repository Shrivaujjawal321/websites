"use client";

import Link from "next/link";
import { PulseBeams } from "@/components/ui/pulse-beams";
import { ArrowRight, Award } from "lucide-react";

export default function AboutPage() {
  const beams = [
    {
      path: "M269 220.5H16.5C10.9772 220.5 6.5 224.977 6.5 230.5V398.5",
      gradientConfig: {
        initial: { x1: "0%", x2: "0%", y1: "80%", y2: "100%" },
        animate: {
          x1: ["0%", "0%", "200%"],
          x2: ["0%", "0%", "180%"],
          y1: ["80%", "0%", "0%"],
          y2: ["100%", "20%", "20%"],
        },
        transition: {
          duration: 2,
          repeat: Infinity,
          repeatType: "loop" as const,
          ease: "linear",
          repeatDelay: 2,
          delay: Math.random() * 2,
        },
      },
      connectionPoints: [
        { cx: 6.5, cy: 398.5, r: 6 },
        { cx: 269, cy: 220.5, r: 6 },
      ],
    },
    {
      path: "M568 200H841C846.523 200 851 195.523 851 190V40",
      gradientConfig: {
        initial: { x1: "0%", x2: "0%", y1: "80%", y2: "100%" },
        animate: {
          x1: ["20%", "100%", "100%"],
          x2: ["0%", "90%", "90%"],
          y1: ["80%", "80%", "-20%"],
          y2: ["100%", "100%", "0%"],
        },
        transition: {
          duration: 2,
          repeat: Infinity,
          repeatType: "loop" as const,
          ease: "linear",
          repeatDelay: 2,
          delay: Math.random() * 2,
        },
      },
      connectionPoints: [
        { cx: 851, cy: 34, r: 6.5 },
        { cx: 568, cy: 200, r: 6 },
      ],
    },
    {
      path: "M425.5 274V333C425.5 338.523 421.023 343 415.5 343H152C146.477 343 142 347.477 142 353V426.5",
      gradientConfig: {
        initial: { x1: "0%", x2: "0%", y1: "80%", y2: "100%" },
        animate: {
          x1: ["20%", "100%", "100%"],
          x2: ["0%", "90%", "90%"],
          y1: ["80%", "80%", "-20%"],
          y2: ["100%", "100%", "0%"],
        },
        transition: {
          duration: 2,
          repeat: Infinity,
          repeatType: "loop" as const,
          ease: "linear",
          repeatDelay: 2,
          delay: Math.random() * 2,
        },
      },
      connectionPoints: [
        { cx: 142, cy: 427, r: 6.5 },
        { cx: 425.5, cy: 274, r: 6 },
      ],
    },
  ];

  const gradientColors = {
    start: "#ffdb58",
    middle: "#cc7722",
    end: "#ffdb58",
  };

  const milestones = [
    { year: "2008", event: "Firm established in Defence Colony" },
    { year: "2013", event: "Completed 25th project milestone" },
    { year: "2018", event: "Expanded team to 3 professionals" },
    { year: "2021", event: "Won IIA Award for Excellence in Architecture" },
    { year: "Present", event: "67+ projects completed across 344,549 sq.ft" },
  ];

  const awards = [
    { title: "IIA Award for Excellence in Architecture", year: "2019" },
    { title: "Construction World Architect of the Year", year: "2018" },
    { title: "HUDCO Design Award", year: "2023" },
  ];

  return (
    <>
      {/* Hero Section with Pulse Beams */}
      <PulseBeams
        beams={beams}
        gradientColors={gradientColors}
        className="bg-dark-500 h-screen"
      >
        <div className="text-center px-4">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
            Our Story
          </h1>
          <p className="text-xl md:text-2xl text-mustard-500">
            16 years of architectural excellence in Defence Colony
          </p>
        </div>
      </PulseBeams>

      {/* Our Story */}
      <section className="py-20 bg-dark-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg prose-invert mx-auto">
            <p className="text-lg text-white/80 leading-relaxed mb-6">
              Greater Kailash Design Workshop was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Defence Colony, we have spent 16 years transforming this vision into reality through thoughtful design and meticulous execution.
            </p>
            <p className="text-lg text-white/80 leading-relaxed mb-6">
              What began as a passion for creating meaningful spaces has evolved into a comprehensive architectural practice serving clients across Delhi NCR and beyond. Today, with 67+ completed projects spanning 344,549 sq.ft, we continue to push boundaries while honoring the fundamental principles of good design.
            </p>
            <p className="text-lg text-white/80 leading-relaxed">
              Our journey has been marked by continuous learning, innovation, and an unwavering commitment to excellence. Each project we undertake is an opportunity to create something unique—a space that tells a story, serves a purpose, and stands the test of time.
            </p>
          </div>
        </div>
      </section>

      {/* Design Philosophy */}
      <section className="py-20 bg-dark-500/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Design Philosophy
            </h2>
            <p className="text-xl text-mustard-500 max-w-3xl mx-auto">
              Creating spaces that blend functionality with aesthetic appeal
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Contextually Responsive",
                description: "Designed to harmonize with its surroundings",
              },
              {
                title: "Functionally Excellent",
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
              {
                title: "Client-Focused",
                description: "Tailored to your unique needs and vision",
              },
            ].map((principle, index) => (
              <div
                key={index}
                className="p-6 bg-dark-500 border border-mustard-500/20 rounded-lg"
              >
                <h3 className="text-xl font-bold text-mustard-500 mb-3">
                  {principle.title}
                </h3>
                <p className="text-white/70">{principle.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-dark-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="p-8 bg-gradient-to-br from-mustard-500/10 to-transparent border border-mustard-500/20 rounded-xl">
              <h2 className="text-2xl font-bold text-white mb-4">Our Mission</h2>
              <p className="text-white/80 leading-relaxed">
                To deliver architectural solutions that exceed expectations, enhance lives, and contribute positively to the built environment through innovative design, technical expertise, and unwavering commitment to quality.
              </p>
            </div>
            <div className="p-8 bg-gradient-to-br from-ochre-500/10 to-transparent border border-ochre-500/20 rounded-xl">
              <h2 className="text-2xl font-bold text-white mb-4">Our Vision</h2>
              <p className="text-white/80 leading-relaxed">
                To be the most trusted architecture firm in Defence Colony, known for design excellence, client satisfaction, and meaningful contribution to urban development.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-20 bg-dark-500/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-16">
            Our Journey
          </h2>
          <div className="space-y-8">
            {milestones.map((milestone, index) => (
              <div key={index} className="flex items-start gap-6">
                <div className="flex-shrink-0 w-24 text-right">
                  <span className="text-2xl font-bold text-mustard-500">
                    {milestone.year}
                  </span>
                </div>
                <div className="flex-shrink-0 w-4 h-4 bg-mustard-500 rounded-full mt-2" />
                <div className="flex-grow">
                  <p className="text-lg text-white/80">{milestone.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-20 bg-dark-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-12">
            Credentials & Affiliations
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="p-6 bg-dark-500 border border-mustard-500/20 rounded-lg">
              <h3 className="text-xl font-bold text-mustard-500 mb-2">
                Council of Architecture
              </h3>
              <p className="text-white/70">Registration Number: CA/53104/2012</p>
            </div>
            <div className="p-6 bg-dark-500 border border-mustard-500/20 rounded-lg">
              <h3 className="text-xl font-bold text-mustard-500 mb-2">
                Professional Memberships
              </h3>
              <ul className="text-white/70 space-y-1">
                <li>IGBC - Certified Professional (2022)</li>
                <li>IIID - Member (2018)</li>
                <li>IIA - Associate Member (2012)</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="py-20 bg-dark-500/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-12">
            Awards & Recognition
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {awards.map((award, index) => (
              <div
                key={index}
                className="text-center p-6 bg-dark-500 border border-mustard-500/20 rounded-lg hover:border-mustard-500/50 transition-all"
              >
                <Award className="w-12 h-12 text-mustard-500 mx-auto mb-4" />
                <h3 className="text-lg font-bold text-white mb-2">
                  {award.title}
                </h3>
                <p className="text-mustard-500">{award.year}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-dark-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Let&apos;s Create Something Remarkable
          </h2>
          <p className="text-lg text-white/70 mb-8">
            Ready to transform your vision into reality? We&apos;d love to hear about your project.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-mustard-500 text-dark-500 font-semibold rounded-lg hover:bg-ochre-500 transition-all duration-300 hover:scale-105"
          >
            Contact Us
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </>
  );
}
