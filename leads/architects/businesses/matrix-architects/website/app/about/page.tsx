"use client";

import { PulseBeams } from "@/components/ui/pulse-beams";
import { Award, Users, Target, Lightbulb } from "lucide-react";

const beams = [
  {
    path: "M269 220.5H16.5C10.9772 220.5 6.5 224.977 6.5 230.5V398.5",
    gradientConfig: {
      initial: {
        x1: "0%",
        x2: "0%",
        y1: "80%",
        y2: "100%",
      },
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
      { cx: 269, cy: 220.5, r: 6 }
    ]
  },
  {
    path: "M568 200H841C846.523 200 851 195.523 851 190V40",
    gradientConfig: {
      initial: {
        x1: "0%",
        x2: "0%",
        y1: "80%",
        y2: "100%",
      },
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
      { cx: 568, cy: 200, r: 6 }
    ]
  },
  {
    path: "M425.5 274V333C425.5 338.523 421.023 343 415.5 343H152C146.477 343 142 347.477 142 353V426.5",
    gradientConfig: {
      initial: {
        x1: "0%",
        x2: "0%",
        y1: "80%",
        y2: "100%",
      },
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
      { cx: 425.5, cy: 274, r: 6 }
    ]
  },
  {
    path: "M493 274V333.226C493 338.749 497.477 343.226 503 343.226H760C765.523 343.226 770 347.703 770 353.226V427",
    gradientConfig: {
      initial: {
        x1: "40%",
        x2: "50%",
        y1: "160%",
        y2: "180%",
      },
      animate: {
        x1: "0%",
        x2: "10%",
        y1: "-40%",
        y2: "-20%",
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
      { cx: 770, cy: 427, r: 6.5 },
      { cx: 493, cy: 274, r: 6 }
    ]
  },
  {
    path: "M380 168V17C380 11.4772 384.477 7 390 7H414",
    gradientConfig: {
      initial: {
        x1: "-40%",
        x2: "-10%",
        y1: "0%",
        y2: "20%",
      },
      animate: {
        x1: ["40%", "0%", "0%"],
        x2: ["10%", "0%", "0%"],
        y1: ["0%", "0%", "180%"],
        y2: ["20%", "20%", "200%"],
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
      { cx: 420.5, cy: 6.5, r: 6 },
      { cx: 380, cy: 168, r: 6 }
    ]
  }
];

const gradientColors = {
  start: "#e5e4e2",
  middle: "#c0c0c0",
  end: "#a8a8a8"
};

export default function AboutPage() {
  return (
    <>
      {/* Hero Section with Pulse Beams */}
      <PulseBeams
        beams={beams}
        gradientColors={gradientColors}
        className="bg-dark min-h-screen"
      >
        <div className="text-center max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-heading text-platinum mb-6">
            About Matrix Architects
          </h1>
          <p className="text-xl md:text-2xl text-silver">
            Building tomorrow's spaces with sustainable design that respects environment and culture
          </p>
        </div>
      </PulseBeams>

      {/* Our Story Section */}
      <section className="py-20 bg-dark-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-heading text-platinum mb-6">
                Our Story
              </h2>
              <p className="text-silver mb-4 leading-relaxed">
                Matrix Architects was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Rohini, we have spent 14 years transforming this vision into reality through thoughtful design and meticulous execution.
              </p>
              <p className="text-silver mb-4 leading-relaxed">
                Our approach combines traditional architectural wisdom with contemporary innovation, always keeping sustainability at the forefront. We believe that great architecture should not only serve its functional purpose but also inspire and uplift those who experience it.
              </p>
              <p className="text-silver leading-relaxed">
                Every project we undertake is an opportunity to push boundaries, challenge conventions, and create spaces that tell compelling stories while respecting both the environment and cultural heritage.
              </p>
            </div>
            <div className="bg-dark border border-platinum/10 p-8 rounded-sm">
              <h3 className="text-2xl font-heading text-platinum mb-6">
                Our Credentials
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <span className="text-platinum mr-3 text-xl">•</span>
                  <span className="text-silver">131+ Completed Projects</span>
                </li>
                <li className="flex items-start">
                  <span className="text-platinum mr-3 text-xl">•</span>
                  <span className="text-silver">13 Professional Team Members</span>
                </li>
                <li className="flex items-start">
                  <span className="text-platinum mr-3 text-xl">•</span>
                  <span className="text-silver">14 Years of Experience</span>
                </li>
                <li className="flex items-start">
                  <span className="text-platinum mr-3 text-xl">•</span>
                  <span className="text-silver">Based in Rohini, Delhi NCR</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading text-platinum mb-4">
              Our Values
            </h2>
            <p className="text-lg text-silver max-w-2xl mx-auto">
              The principles that guide every project we undertake
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Excellence */}
            <div className="text-center">
              <div className="w-20 h-20 bg-platinum/10 rounded-sm flex items-center justify-center mx-auto mb-6">
                <Award className="text-platinum" size={40} />
              </div>
              <h3 className="text-xl font-heading text-platinum mb-3">
                Excellence
              </h3>
              <p className="text-silver text-sm">
                We strive for excellence in every detail, from initial concept to final execution.
              </p>
            </div>

            {/* Collaboration */}
            <div className="text-center">
              <div className="w-20 h-20 bg-platinum/10 rounded-sm flex items-center justify-center mx-auto mb-6">
                <Users className="text-platinum" size={40} />
              </div>
              <h3 className="text-xl font-heading text-platinum mb-3">
                Collaboration
              </h3>
              <p className="text-silver text-sm">
                Working closely with clients to understand and realize their unique vision.
              </p>
            </div>

            {/* Sustainability */}
            <div className="text-center">
              <div className="w-20 h-20 bg-platinum/10 rounded-sm flex items-center justify-center mx-auto mb-6">
                <Target className="text-platinum" size={40} />
              </div>
              <h3 className="text-xl font-heading text-platinum mb-3">
                Sustainability
              </h3>
              <p className="text-silver text-sm">
                Creating environmentally responsible designs that stand the test of time.
              </p>
            </div>

            {/* Innovation */}
            <div className="text-center">
              <div className="w-20 h-20 bg-platinum/10 rounded-sm flex items-center justify-center mx-auto mb-6">
                <Lightbulb className="text-platinum" size={40} />
              </div>
              <h3 className="text-xl font-heading text-platinum mb-3">
                Innovation
              </h3>
              <p className="text-silver text-sm">
                Embracing new technologies and methods while respecting traditional wisdom.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-dark-700 border-t border-platinum/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading text-platinum mb-4">
              Our Team
            </h2>
            <p className="text-lg text-silver max-w-2xl mx-auto">
              A diverse group of talented professionals dedicated to architectural excellence
            </p>
          </div>

          <div className="bg-dark border border-platinum/10 p-8 md:p-12 rounded-sm text-center">
            <p className="text-silver text-lg leading-relaxed mb-6">
              Our team of 13 experienced professionals brings together expertise in landscape architecture, heritage conservation, residential design, and urban planning. Each member is committed to delivering innovative solutions that exceed client expectations.
            </p>
            <p className="text-silver text-lg leading-relaxed">
              With 14 years of collective experience and over 131 successful projects, we have the knowledge and skills to handle projects of any scale and complexity.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
