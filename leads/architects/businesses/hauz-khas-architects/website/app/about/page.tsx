import { Metadata } from "next";
import { BackgroundPaths } from "@/components/ui/background-paths";
import { Award, Target, Eye, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us | Hauz Khas Architects - Defence Colony Architects",
  description: "Learn about Hauz Khas Architects's 16 years of architectural excellence in Defence Colony. 13 professionals, 149+ projects. IGBC member.",
  keywords: "about hauz khas architects, Defence Colony architecture firm, architects in delhi",
};

export default function AboutPage() {
  return (
    <div className="pt-20">
      {/* Hero Section with Background Paths */}
      <BackgroundPaths title="Our Story" />

      {/* Company Story */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <p className="text-lg text-dark/80 leading-relaxed mb-6">
              Hauz Khas Architects was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Defence Colony, we have spent 16 years transforming this vision into reality through thoughtful design and meticulous execution.
            </p>
            <p className="text-lg text-dark/80 leading-relaxed mb-6">
              What began as a passion for creating meaningful spaces has evolved into a comprehensive architectural practice serving clients across Delhi NCR and beyond. Today, with 149+ completed projects spanning 489,494 sq.ft, we continue to push boundaries while honoring the fundamental principles of good design.
            </p>
            <p className="text-lg text-dark/80 leading-relaxed">
              Our journey has been marked by continuous learning, innovation, and an unwavering commitment to excellence. Each project we undertake is an opportunity to create something unique—a space that tells a story, serves a purpose, and stands the test of time.
            </p>
          </div>
        </div>
      </section>

      {/* Design Philosophy */}
      <section className="py-20 bg-accent">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-dark mb-8 text-center">
              Design Philosophy
            </h2>
            <div className="text-center mb-12">
              <p className="text-xl text-tangerine-500 font-semibold">
                Sustainable design that respects environment and culture
              </p>
            </div>
            <p className="text-lg text-dark/80 leading-relaxed mb-8">
              At Hauz Khas Architects, we believe that great architecture emerges from a deep understanding of context, client needs, and the interplay between form and function. Our Sustainable Green Architecture approach ensures that every project we deliver is:
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                { icon: CheckCircle, text: "Contextually Responsive: Designed to harmonize with its surroundings" },
                { icon: CheckCircle, text: "Functionally Excellent: Optimized for how spaces are actually used" },
                { icon: CheckCircle, text: "Aesthetically Refined: Beautiful in its simplicity and detail" },
                { icon: CheckCircle, text: "Sustainably Conscious: Mindful of environmental impact" },
                { icon: CheckCircle, text: "Technologically Current: Leveraging latest tools and methods" },
              ].map((item, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <item.icon className="w-6 h-6 text-tangerine-400 flex-shrink-0 mt-1" />
                  <p className="text-dark/80">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <div className="text-center md:text-left">
              <div className="flex justify-center md:justify-start mb-6">
                <div className="w-16 h-16 bg-tangerine-100 rounded-full flex items-center justify-center">
                  <Target className="w-8 h-8 text-tangerine-500" />
                </div>
              </div>
              <h3 className="text-3xl font-bold text-dark mb-4">Our Mission</h3>
              <p className="text-lg text-dark/80 leading-relaxed">
                To deliver architectural solutions that exceed expectations, enhance lives, and contribute positively to the built environment through innovative design, technical expertise, and unwavering commitment to quality.
              </p>
            </div>
            <div className="text-center md:text-left">
              <div className="flex justify-center md:justify-start mb-6">
                <div className="w-16 h-16 bg-tangerine-100 rounded-full flex items-center justify-center">
                  <Eye className="w-8 h-8 text-tangerine-500" />
                </div>
              </div>
              <h3 className="text-3xl font-bold text-dark mb-4">Our Vision</h3>
              <p className="text-lg text-dark/80 leading-relaxed">
                To be the most trusted architecture firm in Defence Colony, known for design excellence, client satisfaction, and meaningful contribution to urban development.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-20 bg-dark text-white">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center">
            Our Journey
          </h2>
          <div className="max-w-3xl mx-auto space-y-8">
            {[
              { year: "2008", event: "Firm established in Defence Colony" },
              { year: "2013", event: "Completed 25th project milestone" },
              { year: "2018", event: "Expanded team to 13 professionals" },
              { year: "2021", event: "Won World Architecture Festival Award Nominee" },
              { year: "Present", event: "149+ projects completed across 489,494 sq.ft" },
            ].map((milestone, index) => (
              <div key={index} className="flex items-start space-x-6">
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 bg-tangerine-400 rounded-full flex items-center justify-center">
                    <span className="text-2xl font-bold text-white">{milestone.year}</span>
                  </div>
                </div>
                <div className="flex-grow pt-5">
                  <p className="text-xl text-white/90">{milestone.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-20 bg-accent">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-dark mb-12 text-center">
            Credentials & Affiliations
          </h2>
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-lg shadow-lg">
                <h3 className="text-2xl font-bold text-dark mb-4">Council of Architecture</h3>
                <p className="text-dark/60 mb-2">Registration Number:</p>
                <p className="text-xl font-semibold text-tangerine-500">CA/16958/2014</p>
              </div>
              <div className="bg-white p-8 rounded-lg shadow-lg">
                <h3 className="text-2xl font-bold text-dark mb-4">Professional Memberships</h3>
                <p className="text-dark/80">
                  <strong>IGBC:</strong> Certified Professional Member since 2017
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-dark mb-12 text-center">
            Awards & Recognition
          </h2>
          <div className="max-w-3xl mx-auto">
            <div className="bg-gradient-to-br from-tangerine-400 to-tangerine-500 p-8 rounded-lg shadow-xl text-white text-center">
              <Award className="w-16 h-16 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-2">
                World Architecture Festival Award Nominee
              </h3>
              <p className="text-xl text-white/90">2020</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-dark text-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Let's Create Something Remarkable
          </h2>
          <p className="text-xl mb-8 text-white/80 max-w-2xl mx-auto">
            Ready to transform your vision into reality? We'd love to hear about your project.
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-tangerine-400 hover:bg-tangerine-500 text-lg px-8 py-6">
              Contact Us
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
