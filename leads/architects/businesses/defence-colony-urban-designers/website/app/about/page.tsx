"use client";

import { PulseBeams } from "@/components/ui/pulse-beams";
import { Award, Target, Eye, TrendingUp } from "lucide-react";
import Link from "next/link";

export default function About() {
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

  const milestones = [
    { year: "2010", event: "Firm established in Connaught Place" },
    { year: "2015", event: "Completed 25th project milestone" },
    { year: "2020", event: "Expanded team to 8 professionals" },
    { year: "2021", event: "Won IIA Award for Excellence in Architecture" },
    { year: "Present", event: "82+ projects completed across 155,156 sq.ft" },
  ];

  const awards = [
    { title: "IIA Award for Excellence in Architecture", year: "2018" },
    { title: "Trends Excellence Award for Architecture", year: "2018" },
    { title: "Construction World Architect of the Year", year: "2023" },
  ];

  return (
    <main className="min-h-screen">
      {/* Hero Section with Pulse Beams */}
      <section className="relative pt-20">
        <PulseBeams
          beams={beams}
          className="bg-gradient-to-br from-slate-purple-900 to-slate-purple-800"
          gradientColors={{
            start: "#6b5b95",
            middle: "#9370db",
            end: "#af9fc3",
          }}
        >
          <div className="text-center max-w-3xl mx-auto px-4">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 font-sora">
              Our Story
            </h1>
            <p className="text-xl md:text-2xl text-slate-purple-200 font-mulish">
              14 years of architectural excellence in Connaught Place
            </p>
          </div>
        </PulseBeams>
      </section>

      {/* Our Story Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <div className="prose prose-lg max-w-none">
              <p className="text-lg text-slate-purple-700 mb-6 font-mulish leading-relaxed">
                Defence Colony Urban Designers was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Connaught Place, we have spent 14 years transforming this vision into reality through thoughtful design and meticulous execution.
              </p>
              <p className="text-lg text-slate-purple-700 mb-6 font-mulish leading-relaxed">
                What began as a passion for creating meaningful spaces has evolved into a comprehensive architectural practice serving clients across Delhi NCR and beyond. Today, with 82+ completed projects spanning 155,156 sq.ft, we continue to push boundaries while honoring the fundamental principles of good design.
              </p>
              <p className="text-lg text-slate-purple-700 font-mulish leading-relaxed">
                Our journey has been marked by continuous learning, innovation, and an unwavering commitment to excellence. Each project we undertake is an opportunity to create something unique—a space that tells a story, serves a purpose, and stands the test of time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Design Philosophy */}
      <section className="py-20 bg-gradient-to-br from-slate-purple-50 to-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-purple-800 mb-4 font-sora">
              Design Philosophy
            </h2>
            <p className="text-xl text-slate-purple-600 font-mulish italic">
              Timeless architecture rooted in contextual sensitivity
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <p className="text-lg text-slate-purple-700 mb-8 font-mulish text-center">
              At Defence Colony Urban Designers, we believe that great architecture emerges from a deep understanding of context, client needs, and the interplay between form and function. Our Industrial Chic approach ensures that every project we deliver is:
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                "Contextually Responsive: Designed to harmonize with its surroundings",
                "Functionally Excellent: Optimized for how spaces are actually used",
                "Aesthetically Refined: Beautiful in its simplicity and detail",
                "Sustainably Conscious: Mindful of environmental impact",
                "Technologically Current: Leveraging latest tools and methods",
              ].map((principle, index) => (
                <div
                  key={index}
                  className="bg-white p-6 rounded-lg shadow-md border border-slate-purple-100"
                >
                  <p className="text-slate-purple-700 font-mulish">{principle}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-gradient-to-br from-slate-purple to-amethyst p-8 rounded-xl text-white">
              <Target size={48} className="mb-4" />
              <h3 className="text-3xl font-bold mb-4 font-sora">Our Mission</h3>
              <p className="text-slate-purple-100 font-mulish leading-relaxed">
                To deliver architectural solutions that exceed expectations, enhance lives, and contribute positively to the built environment through innovative design, technical expertise, and unwavering commitment to quality.
              </p>
            </div>

            <div className="bg-gradient-to-br from-amethyst to-slate-purple-700 p-8 rounded-xl text-white">
              <Eye size={48} className="mb-4" />
              <h3 className="text-3xl font-bold mb-4 font-sora">Our Vision</h3>
              <p className="text-slate-purple-100 font-mulish leading-relaxed">
                To be the most trusted architecture firm in Connaught Place, known for design excellence, client satisfaction, and meaningful contribution to urban development.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-20 bg-gradient-to-br from-slate-purple-50 to-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-purple-800 mb-4 font-sora">
              Milestones
            </h2>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className="flex items-start space-x-4 bg-white p-6 rounded-lg shadow-md border border-slate-purple-100"
                >
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-gradient-to-br from-slate-purple to-amethyst rounded-full flex items-center justify-center">
                      <TrendingUp className="text-white" size={28} />
                    </div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-slate-purple-800 mb-2 font-sora">
                      {milestone.year}
                    </div>
                    <div className="text-slate-purple-700 font-mulish">{milestone.event}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Awards & Recognition */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-purple-800 mb-4 font-sora">
              Awards & Recognition
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {awards.map((award, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-slate-purple-50 to-white p-6 rounded-xl border-2 border-slate-purple-200 text-center"
              >
                <Award className="text-amethyst mx-auto mb-4" size={48} />
                <h3 className="text-xl font-semibold text-slate-purple-800 mb-2 font-sora">
                  {award.title}
                </h3>
                <p className="text-slate-purple-600 font-mulish">{award.year}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <div className="inline-block bg-slate-purple-100 px-6 py-3 rounded-lg">
              <p className="text-slate-purple-700 font-mulish">
                <strong>Credentials:</strong> Council of Architecture Registration CA/13455/1999
              </p>
            </div>
            <div className="mt-4">
              <p className="text-slate-purple-700 font-mulish">
                <strong>Professional Memberships:</strong> IIA Associate Member | IGBC Certified Professional
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-slate-purple-800 to-slate-purple-900 text-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 font-sora">
            Let's Create Something Remarkable
          </h2>
          <p className="text-xl text-slate-purple-200 mb-8 font-mulish max-w-2xl mx-auto">
            Ready to transform your vision into reality? We'd love to hear about your project.
          </p>
          <Link
            href="/contact"
            className="inline-block px-8 py-4 bg-white text-slate-purple-800 rounded-lg font-mulish font-semibold text-lg hover:bg-slate-purple-100 transition-colors"
          >
            Contact Us →
          </Link>
        </div>
      </section>
    </main>
  );
}
