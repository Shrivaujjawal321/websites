import Link from "next/link";
import { ArrowRight, Target, Eye, Award } from "lucide-react";

export const metadata = {
  title: "About Us | Innovative Architecture Studio - Janakpuri Architects",
  description: "Learn about Innovative Architecture Studio's 15 years of architectural excellence in Janakpuri. 10 professionals, 129+ projects. IGBC member.",
};

export default function About() {
  const milestones = [
    { year: "2009", event: "Firm established in Janakpuri" },
    { year: "2014", event: "Completed 25th project milestone" },
    { year: "2019", event: "Expanded team to 10 professionals" },
    { year: "2021", event: "Won HUDCO Design Award" },
    { year: "Present", event: "129+ projects completed across 191952 sq.ft" },
  ];

  const awards = [
    {
      title: "HUDCO Design Award",
      year: "2022",
    },
    {
      title: "A+D Spectrum Foundation Architecture Award",
      year: "2020",
    },
    {
      title: "Archidesign Award for Sustainable Design",
      year: "2020",
    },
  ];

  return (
    <main>
      {/* Hero Section */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-32 bg-gradient-to-b from-sand-light to-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-taupe">
              Our Story
            </h1>
            <p className="text-xl md:text-2xl font-body text-taupe/70">
              15 years of architectural excellence in Janakpuri
            </p>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto space-y-8 font-body text-lg text-taupe/80 leading-relaxed">
            <p>
              Innovative Architecture Studio was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Janakpuri, we have spent 15 years transforming this vision into reality through thoughtful design and meticulous execution.
            </p>
            <p>
              What began as a passion for creating meaningful spaces has evolved into a comprehensive architectural practice serving clients across Delhi NCR and beyond. Today, with 129+ completed projects spanning 191952 sq.ft, we continue to push boundaries while honoring the fundamental principles of good design.
            </p>
            <p>
              Our journey has been marked by continuous learning, innovation, and an unwavering commitment to excellence. Each project we undertake is an opportunity to create something unique—a space that tells a story, serves a purpose, and stands the test of time.
            </p>
          </div>
        </div>
      </section>

      {/* Design Philosophy Section */}
      <section className="py-20 md:py-32 bg-sand-light">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-heading font-bold text-taupe mb-4">
                Design Philosophy
              </h2>
              <p className="text-xl font-body text-taupe/70">
                Timeless architecture rooted in contextual sensitivity
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                "Contextually Responsive: Designed to harmonize with its surroundings",
                "Functionally Excellent: Optimized for how spaces are actually used",
                "Aesthetically Refined: Beautiful in its simplicity and detail",
                "Sustainably Conscious: Mindful of environmental impact",
                "Technologically Current: Leveraging latest tools and methods",
              ].map((principle, index) => (
                <div
                  key={index}
                  className="p-6 bg-white rounded-lg border border-sand hover:shadow-lg transition-all duration-300"
                >
                  <p className="font-body text-taupe/80">{principle}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-4">
              <div className="w-12 h-12 bg-sand rounded-lg flex items-center justify-center mb-4">
                <Target className="text-taupe" size={24} />
              </div>
              <h2 className="text-3xl font-heading font-bold text-taupe">
                Our Mission
              </h2>
              <p className="font-body text-taupe/80 leading-relaxed">
                To deliver architectural solutions that exceed expectations, enhance lives, and contribute positively to the built environment through innovative design, technical expertise, and unwavering commitment to quality.
              </p>
            </div>

            <div className="space-y-4">
              <div className="w-12 h-12 bg-sand rounded-lg flex items-center justify-center mb-4">
                <Eye className="text-taupe" size={24} />
              </div>
              <h2 className="text-3xl font-heading font-bold text-taupe">
                Our Vision
              </h2>
              <p className="font-body text-taupe/80 leading-relaxed">
                To be the most trusted architecture firm in Janakpuri, known for design excellence, client satisfaction, and meaningful contribution to urban development.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Milestones Section */}
      <section className="py-20 md:py-32 bg-taupe text-sand-light">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-center mb-16">
              Milestones
            </h2>
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className="flex gap-6 items-start pb-8 border-b border-sand/20 last:border-0"
                >
                  <div className="flex-shrink-0 w-24 font-heading font-bold text-xl text-sand">
                    {milestone.year}
                  </div>
                  <div className="font-body text-lg opacity-90">
                    {milestone.event}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Awards Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-heading font-bold text-taupe mb-4">
                Awards & Recognition
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {awards.map((award, index) => (
                <div
                  key={index}
                  className="p-8 rounded-lg bg-sand-light border border-sand text-center hover:shadow-lg transition-all duration-300"
                >
                  <div className="w-16 h-16 bg-sand rounded-full flex items-center justify-center mx-auto mb-4">
                    <Award className="text-taupe" size={32} />
                  </div>
                  <h3 className="text-lg font-heading font-bold text-taupe mb-2">
                    {award.title}
                  </h3>
                  <p className="text-taupe/70 font-body">{award.year}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Credentials Section */}
      <section className="py-20 md:py-32 bg-sand-light">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-taupe text-center mb-12">
              Credentials & Affiliations
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-8 bg-white rounded-lg border border-sand">
                <h3 className="text-xl font-heading font-bold text-taupe mb-2">
                  Council of Architecture
                </h3>
                <p className="font-body text-taupe/70">
                  Registration Number: CA/32100/1998
                </p>
              </div>
              <div className="p-8 bg-white rounded-lg border border-sand">
                <h3 className="text-xl font-heading font-bold text-taupe mb-2">
                  Professional Memberships
                </h3>
                <p className="font-body text-taupe/70">
                  IGBC: Certified Professional Member since 2019
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-sand">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-taupe">
              Let's Create Something Remarkable
            </h2>
            <p className="text-lg md:text-xl font-body text-taupe/80">
              Ready to transform your vision into reality? We'd love to hear about your project.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-taupe hover:bg-taupe-light transition-all duration-300 rounded-lg text-sand-light font-body font-bold shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              Contact Us
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
