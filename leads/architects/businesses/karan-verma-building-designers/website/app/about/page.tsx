"use client";

import { PulseBeams } from "@/components/ui/pulse-beams";
import { AnimatedTooltip } from "@/components/ui/animated-tooltip";
import { Award, CheckCircle2, Target, Eye } from "lucide-react";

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
  {
    path: "M493 274V333.226C493 338.749 497.477 343.226 503 343.226H760C765.523 343.226 770 347.703 770 353.226V427",
    gradientConfig: {
      initial: { x1: "40%", x2: "50%", y1: "160%", y2: "180%" },
      animate: { x1: "0%", x2: "10%", y1: "-40%", y2: "-20%" },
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
      { cx: 770, cy: 427, r: 6.5 },
      { cx: 493, cy: 274, r: 6 },
    ],
  },
];

const gradientColors = {
  start: "#e34234",
  middle: "#ff6347",
  end: "#ff7a5f",
};

const teamMembers = [
  {
    id: 1,
    name: "Karan Verma",
    designation: "Principal Architect",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
  },
  {
    id: 2,
    name: "Priya Sharma",
    designation: "Senior Architect",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop",
  },
  {
    id: 3,
    name: "Arjun Mehta",
    designation: "Design Architect",
    image: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=400&h=400&fit=crop",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero Section with Pulse Beams */}
      <PulseBeams
        beams={beams}
        gradientColors={gradientColors}
        className="bg-dark min-h-[60vh]"
        baseColor="#1a1210"
        accentColor="#655852"
      >
        <div className="text-center max-w-4xl mx-auto px-4">
          <h1 className="font-aleo text-5xl md:text-6xl font-bold text-white mb-6">
            Our Story
          </h1>
          <p className="font-mukta text-xl text-gray-300">
            9 years of architectural excellence in Shahdara
          </p>
        </div>
      </PulseBeams>

      {/* Our Story */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            <p className="font-mukta text-lg text-gray-700 leading-relaxed mb-6">
              Karan Verma Building Designers was founded with a singular vision: to create architecture that transcends
              the ordinary and enriches lives. Based in Shahdara, we have spent 9 years transforming this vision into
              reality through thoughtful design and meticulous execution.
            </p>
            <p className="font-mukta text-lg text-gray-700 leading-relaxed mb-6">
              What began as a passion for creating meaningful spaces has evolved into a comprehensive architectural
              practice serving clients across Delhi NCR and beyond. Today, with 87+ completed projects spanning 384,228
              sq.ft, we continue to push boundaries while honoring the fundamental principles of good design.
            </p>
            <p className="font-mukta text-lg text-gray-700 leading-relaxed">
              Our journey has been marked by continuous learning, innovation, and an unwavering commitment to excellence.
              Each project we undertake is an opportunity to create something unique—a space that tells a story, serves
              a purpose, and stands the test of time.
            </p>
          </div>
        </div>
      </section>

      {/* Design Philosophy */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-aleo text-4xl md:text-5xl font-bold text-dark mb-4">
              Design Philosophy
            </h2>
            <p className="font-mukta text-xl text-gray-600 max-w-3xl mx-auto">
              Sustainable design that respects environment and culture
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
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
                title: "Client Focused",
                description: "Tailored to meet unique needs and visions",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="bg-vermillion/10 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                  <CheckCircle2 className="text-vermillion" size={24} />
                </div>
                <h3 className="font-aleo text-xl font-bold text-dark mb-2">
                  {item.title}
                </h3>
                <p className="font-mukta text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-vermillion/5 p-8 rounded-lg border-l-4 border-vermillion">
              <Target className="text-vermillion mb-4" size={40} />
              <h3 className="font-aleo text-3xl font-bold text-dark mb-4">
                Our Mission
              </h3>
              <p className="font-mukta text-lg text-gray-700 leading-relaxed">
                To deliver architectural solutions that exceed expectations, enhance lives, and contribute positively
                to the built environment through innovative design, technical expertise, and unwavering commitment to quality.
              </p>
            </div>

            <div className="bg-tomato/5 p-8 rounded-lg border-l-4 border-tomato">
              <Eye className="text-tomato mb-4" size={40} />
              <h3 className="font-aleo text-3xl font-bold text-dark mb-4">
                Our Vision
              </h3>
              <p className="font-mukta text-lg text-gray-700 leading-relaxed">
                To be the most trusted architecture firm in Shahdara, known for design excellence, client satisfaction,
                and meaningful contribution to urban development.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-24 bg-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-aleo text-4xl md:text-5xl font-bold mb-4">
              Milestones
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
            {[
              { year: "2015", event: "Firm established in Shahdara" },
              { year: "2020", event: "Completed 25th project milestone" },
              { year: "2025", event: "Expanded team to 3 professionals" },
              { year: "2021", event: "Won JK AYA Designer of the Year" },
              { year: "Present", event: "87+ projects completed across 384,228 sq.ft" },
            ].map((milestone, index) => (
              <div key={index} className="text-center">
                <div className="font-aleo text-3xl font-bold text-vermillion mb-2">
                  {milestone.year}
                </div>
                <div className="font-mukta text-gray-300 text-sm">
                  {milestone.event}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section with Animated Tooltip */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-aleo text-4xl md:text-5xl font-bold text-dark mb-4">
              Our Team
            </h2>
            <p className="font-mukta text-xl text-gray-600">
              Meet the talented professionals behind our success
            </p>
          </div>

          <div className="flex justify-center">
            <AnimatedTooltip items={teamMembers} />
          </div>
        </div>
      </section>

      {/* Awards & Recognition */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-aleo text-4xl md:text-5xl font-bold text-dark mb-4">
              Awards & Recognition
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-vermillion/10 to-tomato/10 p-8 rounded-lg text-center border-2 border-vermillion/20">
              <Award className="text-vermillion mx-auto mb-4" size={48} />
              <h3 className="font-aleo text-2xl font-bold text-dark mb-2">
                JK AYA Designer of the Year
              </h3>
              <p className="font-mukta text-gray-600 text-lg">2020</p>
            </div>

            <div className="bg-gradient-to-br from-vermillion/10 to-tomato/10 p-8 rounded-lg text-center border-2 border-tomato/20">
              <Award className="text-tomato mx-auto mb-4" size={48} />
              <h3 className="font-aleo text-2xl font-bold text-dark mb-2">
                HUDCO Design Award
              </h3>
              <p className="font-mukta text-gray-600 text-lg">2018</p>
            </div>
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-16 bg-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h3 className="font-aleo text-2xl font-bold mb-8">
              Credentials & Affiliations
            </h3>
            <div className="flex flex-wrap justify-center gap-8 text-gray-300">
              <div>
                <p className="font-mukta">Council of Architecture</p>
                <p className="text-vermillion font-semibold">CA/53584/2012</p>
              </div>
              <div className="border-l border-gray-700 pl-8">
                <p className="font-mukta">IIA Associate Member since 2017</p>
              </div>
              <div className="border-l border-gray-700 pl-8">
                <p className="font-mukta">IIID Member since 2014</p>
              </div>
              <div className="border-l border-gray-700 pl-8">
                <p className="font-mukta">IGBC Certified since 2015</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
