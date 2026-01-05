import type { Metadata } from "next";
import Link from "next/link";
import { Award, Target, Eye, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us | Modern Architecture Studio - Karol Bagh Architects",
  description:
    "Learn about Modern Architecture Studio's 16 years of architectural excellence in Karol Bagh. 12 professionals, 56+ projects. IIA member.",
};

export default function AboutPage() {
  const milestones = [
    { year: "2008", event: "Firm established in Karol Bagh" },
    { year: "2013", event: "Completed 25th project milestone" },
    { year: "2018", event: "Expanded team to 12 professionals" },
    { year: "2021", event: "Won IIA Award for Excellence in Architecture" },
    { year: "Present", event: "56+ projects completed across 97,901 sq.ft" },
  ];

  const principles = [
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
  ];

  const awards = [
    {
      title: "IIA Award for Excellence in Architecture",
      year: "2019",
    },
    {
      title: "World Architecture Festival Award Nominee",
      year: "2024",
    },
    {
      title: "NDTV Design and Architecture Award",
      year: "2020",
    },
  ];

  return (
    <div className="min-h-screen bg-dark">
      {/* Hero Section */}
      <section className="relative py-24 bg-dark-light border-b border-amber/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-5xl md:text-6xl font-bold text-white mb-6">
            Our Story
          </h1>
          <p className="font-body text-xl text-gray-400 max-w-2xl mx-auto">
            16 years of architectural excellence in Karol Bagh
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-24 bg-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-6 font-body text-lg text-gray-300 leading-relaxed">
            <p>
              Modern Architecture Studio was founded with a singular vision: to create architecture
              that transcends the ordinary and enriches lives. Based in Karol Bagh, we have spent 16
              years transforming this vision into reality through thoughtful design and meticulous
              execution.
            </p>
            <p>
              What began as a passion for creating meaningful spaces has evolved into a comprehensive
              architectural practice serving clients across Delhi NCR and beyond. Today, with 56+
              completed projects spanning 97,901 sq.ft, we continue to push boundaries while honoring
              the fundamental principles of good design.
            </p>
            <p>
              Our journey has been marked by continuous learning, innovation, and an unwavering
              commitment to excellence. Each project we undertake is an opportunity to create something
              unique—a space that tells a story, serves a purpose, and stands the test of time.
            </p>
          </div>
        </div>
      </section>

      {/* Design Philosophy */}
      <section className="py-24 bg-dark-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-6">
              Design Philosophy
            </h2>
            <p className="font-body text-xl text-amber max-w-3xl mx-auto mb-8">
              Sustainable design that respects environment and culture
            </p>
            <p className="font-body text-lg text-gray-300 max-w-3xl mx-auto">
              At Modern Architecture Studio, we believe that great architecture emerges from a deep
              understanding of context, client needs, and the interplay between form and function. Our
              Minimalist approach ensures that every project we deliver is:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {principles.map((principle, index) => (
              <div
                key={index}
                className="p-6 bg-dark border border-amber/20 rounded-lg hover:border-amber/60 transition-all duration-300"
              >
                <CheckCircle2 className="w-8 h-8 text-amber mb-4" />
                <h3 className="font-heading text-xl font-bold text-white mb-2">
                  {principle.title}
                </h3>
                <p className="font-body text-gray-400">{principle.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="p-8 bg-dark-light border border-amber/20 rounded-lg">
              <Target className="w-12 h-12 text-amber mb-6" />
              <h2 className="font-heading text-3xl font-bold text-white mb-4">Our Mission</h2>
              <p className="font-body text-gray-300 leading-relaxed">
                To deliver architectural solutions that exceed expectations, enhance lives, and
                contribute positively to the built environment through innovative design, technical
                expertise, and unwavering commitment to quality.
              </p>
            </div>

            <div className="p-8 bg-dark-light border border-amber/20 rounded-lg">
              <Eye className="w-12 h-12 text-amber mb-6" />
              <h2 className="font-heading text-3xl font-bold text-white mb-4">Our Vision</h2>
              <p className="font-body text-gray-300 leading-relaxed">
                To be the most trusted architecture firm in Karol Bagh, known for design excellence,
                client satisfaction, and meaningful contribution to urban development.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-24 bg-dark-light">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-12 text-center">
            Milestones
          </h2>
          <div className="space-y-6">
            {milestones.map((milestone, index) => (
              <div
                key={index}
                className="flex items-start space-x-6 p-6 bg-dark border border-amber/20 rounded-lg hover:border-amber/60 transition-all duration-300"
              >
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 bg-gradient-to-br from-amber to-gold rounded-full flex items-center justify-center">
                    <span className="font-heading text-sm font-bold text-dark text-center">
                      {milestone.year}
                    </span>
                  </div>
                </div>
                <div className="flex-1 pt-4">
                  <p className="font-body text-lg text-gray-300">{milestone.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-24 bg-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-12 text-center">
            Credentials & Affiliations
          </h2>

          <div className="space-y-8">
            <div className="p-8 bg-dark-light border border-amber/20 rounded-lg">
              <h3 className="font-heading text-2xl font-bold text-white mb-4">
                Council of Architecture
              </h3>
              <p className="font-body text-gray-300">Registration Number: CA/69158/1998</p>
            </div>

            <div className="p-8 bg-dark-light border border-amber/20 rounded-lg">
              <h3 className="font-heading text-2xl font-bold text-white mb-4">
                Professional Memberships
              </h3>
              <ul className="space-y-3 font-body text-gray-300">
                <li className="flex items-center">
                  <CheckCircle2 className="w-5 h-5 text-amber mr-3" />
                  <span>
                    <strong className="text-white">IIA:</strong> Associate Member since 2011
                  </span>
                </li>
                <li className="flex items-center">
                  <CheckCircle2 className="w-5 h-5 text-amber mr-3" />
                  <span>
                    <strong className="text-white">IIID:</strong> Member Member since 2018
                  </span>
                </li>
                <li className="flex items-center">
                  <CheckCircle2 className="w-5 h-5 text-amber mr-3" />
                  <span>
                    <strong className="text-white">IGBC:</strong> Certified Professional Member since
                    2022
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="py-24 bg-dark-light">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-12 text-center">
            Awards & Recognition
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {awards.map((award, index) => (
              <div
                key={index}
                className="p-6 bg-dark border border-amber/20 rounded-lg text-center hover:border-amber/60 transition-all duration-300"
              >
                <Award className="w-12 h-12 text-amber mx-auto mb-4" />
                <h3 className="font-heading text-lg font-bold text-white mb-2">{award.title}</h3>
                <p className="font-body text-gray-400">{award.year}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-amber to-gold">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-dark mb-6">
            Let's Create Something Remarkable
          </h2>
          <p className="font-body text-xl text-dark/80 mb-8">
            Ready to transform your vision into reality? We'd love to hear about your project.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-4 bg-dark text-amber font-body font-bold rounded-lg hover:bg-dark-light transition-all duration-300"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
}
