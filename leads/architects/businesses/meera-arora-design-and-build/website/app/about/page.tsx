"use client";

import { PulseBeams } from "@/components/ui/pulse-beams";
import { Award, Users, TrendingUp, Heart } from "lucide-react";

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
];

const gradientColors = {
  start: "#c9a0dc",
  middle: "#9b59b6",
  end: "#d4a5e8",
};

export default function AboutPage() {
  return (
    <main className="pt-20">
      {/* Hero Section with Pulse Beams */}
      <section>
        <PulseBeams
          beams={beams}
          gradientColors={gradientColors}
          className="bg-wisteria-dark"
          baseColor="#2d1b3d"
          accentColor="#9b59b6"
        >
          <div className="max-w-4xl mx-auto text-center px-4">
            <h1 className="text-5xl md:text-7xl font-heading font-bold text-wisteria-light mb-6">
              Our Story
            </h1>
            <p className="text-xl md:text-2xl text-wisteria-light/90">
              25 years of architectural excellence in Defence Colony
            </p>
          </div>
        </PulseBeams>
      </section>

      {/* Our Story Section */}
      <section className="py-20 bg-wisteria-dark/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg prose-invert max-w-none">
            <p className="text-lg text-wisteria-light/80 mb-6">
              Meera Arora Design & Build was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Defence Colony, we have spent 25 years transforming this vision into reality through thoughtful design and meticulous execution.
            </p>
            <p className="text-lg text-wisteria-light/80 mb-6">
              What began as a passion for creating meaningful spaces has evolved into a comprehensive architectural practice serving clients across Delhi NCR and beyond. Today, with 41+ completed projects spanning 112,529 sq.ft, we continue to push boundaries while honoring the fundamental principles of good design.
            </p>
            <p className="text-lg text-wisteria-light/80">
              Our journey has been marked by continuous learning, innovation, and an unwavering commitment to excellence. Each project we undertake is an opportunity to create something unique—a space that tells a story, serves a purpose, and stands the test of time.
            </p>
          </div>
        </div>
      </section>

      {/* Design Philosophy Section */}
      <section className="py-20 bg-gradient-to-b from-wisteria-dark/80 to-wisteria-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-wisteria-primary mb-4">
              Design Philosophy
            </h2>
            <p className="text-xl text-wisteria-light/80 max-w-3xl mx-auto">
              Innovative solutions for modern living challenges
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
                title: "Client-Centric",
                description: "Focused on exceeding expectations",
              },
            ].map((principle, index) => (
              <div
                key={index}
                className="bg-wisteria-dark/60 backdrop-blur-sm border border-wisteria-primary/20 rounded-xl p-6 hover:border-wisteria-primary/60 transition-all"
              >
                <h3 className="text-xl font-heading font-bold text-wisteria-primary mb-3">
                  {principle.title}
                </h3>
                <p className="text-wisteria-light/70">{principle.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-20 bg-wisteria-dark/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-wisteria-dark/60 backdrop-blur-sm border border-wisteria-primary/20 rounded-2xl p-8">
              <div className="bg-wisteria-primary/10 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <TrendingUp className="text-wisteria-primary" size={32} />
              </div>
              <h2 className="text-3xl font-heading font-bold text-wisteria-primary mb-4">
                Our Mission
              </h2>
              <p className="text-lg text-wisteria-light/80">
                To deliver architectural solutions that exceed expectations, enhance lives, and contribute positively to the built environment through innovative design, technical expertise, and unwavering commitment to quality.
              </p>
            </div>

            <div className="bg-wisteria-dark/60 backdrop-blur-sm border border-wisteria-primary/20 rounded-2xl p-8">
              <div className="bg-wisteria-primary/10 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <Heart className="text-wisteria-primary" size={32} />
              </div>
              <h2 className="text-3xl font-heading font-bold text-wisteria-primary mb-4">
                Our Vision
              </h2>
              <p className="text-lg text-wisteria-light/80">
                To be the most trusted architecture firm in Defence Colony, known for design excellence, client satisfaction, and meaningful contribution to urban development.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Milestones Section */}
      <section className="py-20 bg-gradient-to-b from-wisteria-dark to-wisteria-dark/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-wisteria-primary mb-12 text-center">
            Milestones
          </h2>

          <div className="space-y-8">
            {[
              { year: "1999", event: "Firm established in Defence Colony" },
              { year: "2004", event: "Completed 25th project milestone" },
              { year: "2009", event: "Expanded team to 5 professionals" },
              { year: "2021", event: "Won IIA Award for Excellence in Architecture" },
              { year: "Present", event: "41+ projects completed across 112,529 sq.ft" },
            ].map((milestone, index) => (
              <div key={index} className="flex gap-6 items-start">
                <div className="bg-wisteria-primary text-wisteria-dark font-heading font-bold text-xl px-4 py-2 rounded-lg flex-shrink-0">
                  {milestone.year}
                </div>
                <div className="pt-2">
                  <p className="text-lg text-wisteria-light/80">{milestone.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials Section */}
      <section className="py-20 bg-wisteria-dark/60">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-wisteria-primary mb-12 text-center">
            Credentials & Affiliations
          </h2>

          <div className="space-y-8">
            <div className="bg-wisteria-dark/60 backdrop-blur-sm border border-wisteria-primary/20 rounded-xl p-6">
              <h3 className="text-2xl font-heading font-bold text-wisteria-light mb-2">
                Council of Architecture
              </h3>
              <p className="text-wisteria-light/70">Registration Number: CA/61269/2003</p>
            </div>

            <div className="bg-wisteria-dark/60 backdrop-blur-sm border border-wisteria-primary/20 rounded-xl p-6">
              <h3 className="text-2xl font-heading font-bold text-wisteria-light mb-4">
                Professional Memberships
              </h3>
              <ul className="space-y-2 text-wisteria-light/70">
                <li>• IIA: Associate Member since 2015</li>
                <li>• IGBC: Certified Professional Member since 2015</li>
                <li>• IIID: Member Member since 2021</li>
              </ul>
            </div>

            <div className="bg-wisteria-dark/60 backdrop-blur-sm border border-wisteria-primary/20 rounded-xl p-6">
              <div className="flex items-start gap-4">
                <Award className="text-wisteria-primary flex-shrink-0 mt-1" size={32} />
                <div>
                  <h3 className="text-2xl font-heading font-bold text-wisteria-light mb-2">
                    IIA Award for Excellence in Architecture
                  </h3>
                  <p className="text-wisteria-light/70">Year: 2021</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
