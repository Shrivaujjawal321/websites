import { Award, Target, Eye, TrendingUp } from "lucide-react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata = {
  title: "About Us | Modern Architectural Services - Model Town Architects",
  description: "Learn about Modern Architectural Services's 12 years of architectural excellence in Model Town. 10 professionals, 106+ projects. IIID member.",
};

export default function About() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-onyx text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <h1 className="text-5xl md:text-7xl font-heading font-bold mb-6">
              Our Story
            </h1>
            <p className="text-xl md:text-2xl text-white/80 font-body">
              12 years of architectural excellence in Model Town
            </p>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-onyx mb-6">
                Building Excellence Since 2012
              </h2>
              <div className="space-y-4 font-body text-lg text-charcoal/80">
                <p>
                  Modern Architectural Services was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Model Town, we have spent 12 years transforming this vision into reality through thoughtful design and meticulous execution.
                </p>
                <p>
                  What began as a passion for creating meaningful spaces has evolved into a comprehensive architectural practice serving clients across Delhi NCR and beyond. Today, with 106+ completed projects spanning 487,677 sq.ft, we continue to push boundaries while honoring the fundamental principles of good design.
                </p>
                <p>
                  Our journey has been marked by continuous learning, innovation, and an unwavering commitment to excellence. Each project we undertake is an opportunity to create something unique—a space that tells a story, serves a purpose, and stands the test of time.
                </p>
              </div>
            </div>
            <div className="bg-light rounded-2xl p-12">
              <div className="space-y-8">
                <div>
                  <div className="text-5xl font-heading font-bold text-onyx mb-2">106+</div>
                  <p className="text-charcoal/70 font-body">Projects Completed</p>
                </div>
                <div>
                  <div className="text-5xl font-heading font-bold text-onyx mb-2">487,677</div>
                  <p className="text-charcoal/70 font-body">Square Feet Designed</p>
                </div>
                <div>
                  <div className="text-5xl font-heading font-bold text-onyx mb-2">10</div>
                  <p className="text-charcoal/70 font-body">Team Members</p>
                </div>
                <div>
                  <div className="text-5xl font-heading font-bold text-onyx mb-2">3</div>
                  <p className="text-charcoal/70 font-body">Industry Awards</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Design Philosophy Section */}
      <section className="py-24 bg-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-onyx mb-6">
              Our Design Philosophy
            </h2>
            <p className="text-xl text-charcoal/70 font-body max-w-3xl mx-auto">
              Human-centric design focused on user experience
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <p className="text-lg text-charcoal/80 font-body mb-8">
              At Modern Architectural Services, we believe that great architecture emerges from a deep understanding of context, client needs, and the interplay between form and function. Our Industrial Chic approach ensures that every project we deliver is:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-heading font-bold text-onyx mb-2">
                  Contextually Responsive
                </h3>
                <p className="text-charcoal/70 font-body">
                  Designed to harmonize with its surroundings
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-heading font-bold text-onyx mb-2">
                  Functionally Excellent
                </h3>
                <p className="text-charcoal/70 font-body">
                  Optimized for how spaces are actually used
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-heading font-bold text-onyx mb-2">
                  Aesthetically Refined
                </h3>
                <p className="text-charcoal/70 font-body">
                  Beautiful in its simplicity and detail
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-heading font-bold text-onyx mb-2">
                  Sustainably Conscious
                </h3>
                <p className="text-charcoal/70 font-body">
                  Mindful of environmental impact
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-onyx text-white p-12 rounded-2xl">
              <Target size={48} className="mb-6" />
              <h2 className="text-3xl font-heading font-bold mb-4">
                Our Mission
              </h2>
              <p className="text-white/80 font-body text-lg">
                To deliver architectural solutions that exceed expectations, enhance lives, and contribute positively to the built environment through innovative design, technical expertise, and unwavering commitment to quality.
              </p>
            </div>
            <div className="bg-light p-12 rounded-2xl">
              <Eye size={48} className="mb-6 text-onyx" />
              <h2 className="text-3xl font-heading font-bold text-onyx mb-4">
                Our Vision
              </h2>
              <p className="text-charcoal/80 font-body text-lg">
                To be the most trusted architecture firm in Model Town, known for design excellence, client satisfaction, and meaningful contribution to urban development.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Awards & Recognition Section */}
      <section className="py-24 bg-onyx text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Award size={64} className="mx-auto mb-6" />
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
              Awards & Recognition
            </h2>
            <p className="text-xl text-white/80 font-body">
              Recognized for excellence in architectural design
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-charcoal p-8 rounded-xl text-center">
              <div className="text-3xl font-heading font-bold mb-2">2018</div>
              <h3 className="text-xl font-heading font-bold mb-2">
                GRIHA Exemplary Performance Award
              </h3>
              <p className="text-white/70 font-body">
                For sustainable design excellence
              </p>
            </div>
            <div className="bg-charcoal p-8 rounded-xl text-center">
              <div className="text-3xl font-heading font-bold mb-2">2022</div>
              <h3 className="text-xl font-heading font-bold mb-2">
                NDTV Design and Architecture Award
              </h3>
              <p className="text-white/70 font-body">
                For innovative architectural solutions
              </p>
            </div>
            <div className="bg-charcoal p-8 rounded-xl text-center">
              <div className="text-3xl font-heading font-bold mb-2">2023</div>
              <h3 className="text-xl font-heading font-bold mb-2">
                JK AYA Designer of the Year
              </h3>
              <p className="text-white/70 font-body">
                For overall design excellence
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Credentials Section */}
      <section className="py-24 bg-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-onyx mb-4">
              Credentials & Affiliations
            </h2>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-white p-8 rounded-xl shadow-sm mb-6">
              <h3 className="text-2xl font-heading font-bold text-onyx mb-2">
                Council of Architecture
              </h3>
              <p className="text-charcoal/70 font-body">
                Registration Number: CA/58123/2014
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-sm text-center">
                <h3 className="text-xl font-heading font-bold text-onyx mb-2">IIID</h3>
                <p className="text-charcoal/70 font-body text-sm">
                  Member since 2020
                </p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm text-center">
                <h3 className="text-xl font-heading font-bold text-onyx mb-2">IGBC</h3>
                <p className="text-charcoal/70 font-body text-sm">
                  Certified Professional since 2016
                </p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm text-center">
                <h3 className="text-xl font-heading font-bold text-onyx mb-2">IIA</h3>
                <p className="text-charcoal/70 font-body text-sm">
                  Associate Member since 2015
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-charcoal text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
            Let's Create Something Remarkable
          </h2>
          <p className="text-xl text-white/80 font-body mb-8">
            Ready to transform your vision into reality? We'd love to hear about your project.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-onyx rounded-lg font-body font-semibold hover:bg-light-gray transition-all duration-300"
          >
            Contact Us
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
}
