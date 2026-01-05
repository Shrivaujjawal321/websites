"use client";

import { PulseBeams } from "@/components/ui/pulse-beams";
import { Award, Users, Lightbulb, Target } from "lucide-react";

export default function AboutPage() {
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
        { cx: 269, cy: 220.5, r: 6 },
      ],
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
        { cx: 568, cy: 200, r: 6 },
      ],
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
        { cx: 425.5, cy: 274, r: 6 },
      ],
    },
  ];

  const gradientColors = {
    start: "#4169e1",
    middle: "#191970",
    end: "#000080",
  };

  const values = [
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: "Innovation",
      description: "Pushing boundaries with creative architectural solutions",
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Excellence",
      description: "Committed to delivering exceptional quality in every project",
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Collaboration",
      description: "Working closely with clients to realize their vision",
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Integrity",
      description: "Building trust through transparency and professionalism",
    },
  ];

  return (
    <>
      {/* Hero Section with Pulse Beams */}
      <section className="relative min-h-screen">
        <PulseBeams
          beams={beams}
          gradientColors={gradientColors}
          className="bg-midnight"
          baseColor="#2d2d8f"
          accentColor="#4169e1"
        >
          <div className="max-w-4xl mx-auto text-center px-4 pt-32">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-light mb-6">
              About Us
            </h1>
            <p className="text-xl md:text-2xl text-light-dark">
              Transforming architectural visions into reality since 2012
            </p>
          </div>
        </PulseBeams>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-midnight-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-light mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-light-dark text-lg">
                <p>
                  Hauz Khas Architecture Studio was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Vasant Vihar, we have spent 13 years transforming this vision into reality through thoughtful design and meticulous execution.
                </p>
                <p>
                  Our approach combines innovative design thinking with practical functionality, ensuring that every project we undertake is not only aesthetically pleasing but also serves its intended purpose with excellence.
                </p>
                <p className="text-light font-semibold">
                  Innovative solutions for modern living challenges
                </p>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-navy-light mb-2">125+</div>
                  <div className="text-light-dark text-sm">Projects</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-navy-light mb-2">13</div>
                  <div className="text-light-dark text-sm">Years</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-navy-light mb-2">6</div>
                  <div className="text-light-dark text-sm">Team Members</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square bg-midnight border border-midnight-light/20 rounded-lg overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-navy via-midnight to-midnight-dark flex items-center justify-center">
                  <div className="text-center p-8">
                    <Award className="w-24 h-24 text-navy-light mx-auto mb-4" />
                    <p className="text-light text-xl font-semibold">
                      Award-Winning Designs
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-midnight">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-light mb-4">
              Our Values
            </h2>
            <p className="text-light-dark text-lg max-w-2xl mx-auto">
              The principles that guide our work and define our approach
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-midnight-dark border border-midnight-light/20 rounded-lg p-6 hover:border-navy-light transition-all duration-300"
              >
                <div className="text-navy-light mb-4">{value.icon}</div>
                <h3 className="text-xl font-semibold text-light mb-2">
                  {value.title}
                </h3>
                <p className="text-light-dark">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-midnight-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-light mb-4">
              Our Expertise
            </h2>
            <p className="text-light-dark text-lg max-w-2xl mx-auto">
              A dedicated team of 6 professionals bringing diverse skills and perspectives to every project
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {["Design", "Planning", "Execution"].map((area, index) => (
              <div
                key={index}
                className="bg-midnight border border-midnight-light/20 rounded-lg p-8 text-center hover:border-navy-light transition-all duration-300"
              >
                <div className="text-5xl font-bold text-navy-light mb-4">
                  {index + 1}
                </div>
                <h3 className="text-xl font-semibold text-light">{area}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
