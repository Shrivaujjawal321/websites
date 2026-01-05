import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Award, Target, Eye, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us | Green Park Urban Designers - Mayur Vihar Architects",
  description: "Learn about Green Park Urban Designers's 13 years of architectural excellence in Mayur Vihar. 4 professionals, 114+ projects. IGBC member.",
};

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-lavender-50 via-white to-lavender-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-heading font-bold text-lavender-900 mb-6">
              Our Story
            </h1>
            <p className="text-xl text-lavender-600 font-body">
              13 years of architectural excellence in Mayur Vihar
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            <p className="text-lg text-lavender-700 font-body leading-relaxed mb-6">
              Green Park Urban Designers was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Mayur Vihar, we have spent 13 years transforming this vision into reality through thoughtful design and meticulous execution.
            </p>
            <p className="text-lg text-lavender-700 font-body leading-relaxed mb-6">
              What began as a passion for creating meaningful spaces has evolved into a comprehensive architectural practice serving clients across Delhi NCR and beyond. Today, with 114+ completed projects spanning 495,795 sq.ft, we continue to push boundaries while honoring the fundamental principles of good design.
            </p>
            <p className="text-lg text-lavender-700 font-body leading-relaxed">
              Our journey has been marked by continuous learning, innovation, and an unwavering commitment to excellence. Each project we undertake is an opportunity to create something unique—a space that tells a story, serves a purpose, and stands the test of time.
            </p>
          </div>
        </div>
      </section>

      {/* Design Philosophy */}
      <section className="py-20 bg-gradient-to-br from-lavender-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-lavender-900 mb-4">
              Design Philosophy
            </h2>
            <p className="text-xl text-lavender-600 font-body max-w-3xl mx-auto">
              Creating spaces that blend functionality with aesthetic appeal
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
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
                title: "Minimalist Approach",
                description: "Clean lines and purposeful design",
              },
            ].map((principle, index) => (
              <div
                key={index}
                className="p-6 bg-white rounded-xl shadow-sm border border-lavender-200 hover:shadow-lg transition-shadow duration-300"
              >
                <CheckCircle2 className="text-violet mb-4" size={28} />
                <h3 className="text-lg font-heading font-bold text-lavender-900 mb-2">
                  {principle.title}
                </h3>
                <p className="text-lavender-600 font-body">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="p-8 bg-gradient-to-br from-lavender-600 to-violet text-white rounded-2xl">
              <Target className="mb-6" size={40} />
              <h2 className="text-3xl font-heading font-bold mb-4">Our Mission</h2>
              <p className="text-lg font-body leading-relaxed">
                To deliver architectural solutions that exceed expectations, enhance lives, and contribute positively to the built environment through innovative design, technical expertise, and unwavering commitment to quality.
              </p>
            </div>
            <div className="p-8 bg-gradient-to-br from-lavender-100 to-lavender-200 rounded-2xl border-2 border-lavender-300">
              <Eye className="mb-6 text-violet" size={40} />
              <h2 className="text-3xl font-heading font-bold text-lavender-900 mb-4">Our Vision</h2>
              <p className="text-lg font-body text-lavender-700 leading-relaxed">
                To be the most trusted architecture firm in Mayur Vihar, known for design excellence, client satisfaction, and meaningful contribution to urban development.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-20 bg-gradient-to-br from-lavender-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-lavender-900 mb-4">
              Our Journey
            </h2>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {[
                { year: "2011", event: "Firm established in Mayur Vihar" },
                { year: "2016", event: "Completed 25th project milestone" },
                { year: "2021", event: "Expanded team to 4 professionals" },
                { year: "2021", event: "Won World Architecture Festival Award Nominee" },
                { year: "Present", event: "114+ projects completed across 495,795 sq.ft" },
              ].map((milestone, index) => (
                <div key={index} className="flex gap-6 items-start">
                  <div className="flex-shrink-0 w-24">
                    <div className="text-2xl font-heading font-bold text-violet">
                      {milestone.year}
                    </div>
                  </div>
                  <div className="flex-grow pt-1">
                    <div className="h-px bg-gradient-to-r from-lavender-400 to-transparent mb-4"></div>
                    <p className="text-lg text-lavender-700 font-body">
                      {milestone.event}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Awards & Recognition */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-lavender-900 mb-4">
              Awards & Recognition
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "World Architecture Festival Award Nominee",
                year: "2018",
              },
              {
                title: "NDTV Design and Architecture Award",
                year: "2023",
              },
              {
                title: "Trends Excellence Award for Architecture",
                year: "2024",
              },
            ].map((award, index) => (
              <div
                key={index}
                className="p-8 bg-gradient-to-br from-lavender-50 to-white rounded-2xl border-2 border-lavender-200 hover:border-lavender-400 transition-colors duration-300 text-center"
              >
                <Award className="mx-auto mb-4 text-violet" size={48} />
                <h3 className="text-xl font-heading font-bold text-lavender-900 mb-2">
                  {award.title}
                </h3>
                <p className="text-lavender-600 font-body font-semibold">
                  {award.year}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-20 bg-gradient-to-br from-lavender-600 to-violet text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
              Credentials & Affiliations
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto text-center">
            <div>
              <div className="text-2xl font-heading font-bold mb-2">Council of Architecture</div>
              <div className="text-lavender-200 font-body">CA/7084/2007</div>
            </div>
            <div>
              <div className="text-2xl font-heading font-bold mb-2">IGBC</div>
              <div className="text-lavender-200 font-body">Certified Professional Member since 2016</div>
            </div>
            <div>
              <div className="text-2xl font-heading font-bold mb-2">IIA</div>
              <div className="text-lavender-200 font-body">Associate Member since 2014</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-lavender-900 mb-6">
            Let's Create Something Remarkable
          </h2>
          <p className="text-lg text-lavender-600 mb-8 font-body max-w-2xl mx-auto">
            Ready to transform your vision into reality? We'd love to hear about your project.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-lavender-600 to-violet text-white font-body font-semibold rounded-lg hover:shadow-2xl hover:scale-105 transition-all duration-200"
          >
            Contact Us
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </>
  );
}
