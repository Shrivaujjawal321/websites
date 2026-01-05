import Link from "next/link";
import { ArrowRight, Award, Users, Target, Eye } from "lucide-react";

export const metadata = {
  title: "About Us | Hauz Khas Design Associates - Model Town Architects",
  description: "Learn about Hauz Khas Design Associates's 20 years of architectural excellence in Model Town. 8 professionals, 41+ projects. IGBC member.",
};

export default function AboutPage() {
  const milestones = [
    { year: "2004", event: "Firm established in Model Town" },
    { year: "2009", event: "Completed 25th project milestone" },
    { year: "2014", event: "Expanded team to 8 professionals" },
    { year: "2021", event: "Won NDTV Design and Architecture Award" },
    { year: "Present", event: "41+ projects completed across 404199 sq.ft" },
  ];

  const awards = [
    {
      title: "NDTV Design and Architecture Award",
      year: "2024",
    },
    {
      title: "Construction World Architect of the Year",
      year: "2019",
    },
    {
      title: "GRIHA Exemplary Performance Award",
      year: "2018",
    },
  ];

  const philosophyPoints = [
    "Contextually Responsive: Designed to harmonize with its surroundings",
    "Functionally Excellent: Optimized for how spaces are actually used",
    "Aesthetically Refined: Beautiful in its simplicity and detail",
    "Sustainably Conscious: Mindful of environmental impact",
    "Technologically Current: Leveraging latest tools and methods",
  ];

  return (
    <div className="bg-white pt-20">
      {/* Hero Section */}
      <section className="py-24 bg-gunmetal text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-5xl md:text-6xl font-bold mb-6">
            Our Story
          </h1>
          <p className="font-body text-xl text-gray-300 max-w-3xl mx-auto">
            20 years of architectural excellence in Model Town
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            <p className="font-body text-lg text-gray-700 leading-relaxed mb-6">
              Hauz Khas Design Associates was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Model Town, we have spent 20 years transforming this vision into reality through thoughtful design and meticulous execution.
            </p>
            <p className="font-body text-lg text-gray-700 leading-relaxed mb-6">
              What began as a passion for creating meaningful spaces has evolved into a comprehensive architectural practice serving clients across Delhi NCR and beyond. Today, with 41+ completed projects spanning 404199 sq.ft, we continue to push boundaries while honoring the fundamental principles of good design.
            </p>
            <p className="font-body text-lg text-gray-700 leading-relaxed">
              Our journey has been marked by continuous learning, innovation, and an unwavering commitment to excellence. Each project we undertake is an opportunity to create something unique—a space that tells a story, serves a purpose, and stands the test of time.
            </p>
          </div>
        </div>
      </section>

      {/* Design Philosophy */}
      <section className="py-24 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-gunmetal mb-4">
              Design Philosophy
            </h2>
            <p className="font-body text-xl text-gray-600 max-w-3xl mx-auto">
              Innovative solutions for modern living challenges
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <p className="font-body text-lg text-gray-700 mb-8">
              At Hauz Khas Design Associates, we believe that great architecture emerges from a deep understanding of context, client needs, and the interplay between form and function. Our Modern Contemporary approach ensures that every project we deliver is:
            </p>
            <ul className="space-y-4">
              {philosophyPoints.map((point, index) => (
                <li key={index} className="flex items-start">
                  <div className="flex-shrink-0 h-6 w-6 rounded-full bg-primary flex items-center justify-center mt-1">
                    <div className="h-2 w-2 rounded-full bg-white"></div>
                  </div>
                  <span className="ml-4 font-body text-lg text-gray-700">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="text-center md:text-left">
              <Target className="h-16 w-16 text-primary mb-6 mx-auto md:mx-0" />
              <h2 className="font-heading text-3xl font-bold text-gunmetal mb-4">
                Our Mission
              </h2>
              <p className="font-body text-lg text-gray-700">
                To deliver architectural solutions that exceed expectations, enhance lives, and contribute positively to the built environment through innovative design, technical expertise, and unwavering commitment to quality.
              </p>
            </div>
            <div className="text-center md:text-left">
              <Eye className="h-16 w-16 text-primary mb-6 mx-auto md:mx-0" />
              <h2 className="font-heading text-3xl font-bold text-gunmetal mb-4">
                Our Vision
              </h2>
              <p className="font-body text-lg text-gray-700">
                To be the most trusted architecture firm in Model Town, known for design excellence, client satisfaction, and meaningful contribution to urban development.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-24 bg-gunmetal text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-center mb-16">
            Milestones
          </h2>
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-primary hidden md:block"></div>
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className={`flex flex-col md:flex-row items-center ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  <div className="flex-1 text-center md:text-right md:pr-8">
                    {index % 2 === 0 && (
                      <>
                        <div className="font-heading text-3xl font-bold text-primary mb-2">
                          {milestone.year}
                        </div>
                        <div className="font-body text-lg">{milestone.event}</div>
                      </>
                    )}
                  </div>
                  <div className="w-4 h-4 bg-primary rounded-full z-10 my-4 md:my-0"></div>
                  <div className="flex-1 text-center md:text-left md:pl-8">
                    {index % 2 !== 0 && (
                      <>
                        <div className="font-heading text-3xl font-bold text-primary mb-2">
                          {milestone.year}
                        </div>
                        <div className="font-body text-lg">{milestone.event}</div>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Awards & Recognition */}
      <section className="py-24 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-gunmetal text-center mb-16">
            Awards & Recognition
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {awards.map((award, index) => (
              <div key={index} className="text-center p-8 bg-white rounded-lg shadow-sm">
                <Award className="h-16 w-16 text-primary mx-auto mb-4" />
                <h3 className="font-heading text-xl font-semibold text-gunmetal mb-2">
                  {award.title}
                </h3>
                <p className="font-body text-gray-600">Year: {award.year}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-gunmetal text-center mb-16">
            Credentials & Affiliations
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="text-center p-8 bg-secondary rounded-lg">
              <Users className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="font-heading text-xl font-semibold text-gunmetal mb-2">
                Council of Architecture
              </h3>
              <p className="font-body text-gray-600">Registration Number: CA/7798/2004</p>
            </div>
            <div className="text-center p-8 bg-secondary rounded-lg">
              <Award className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="font-heading text-xl font-semibold text-gunmetal mb-2">
                IGBC Member
              </h3>
              <p className="font-body text-gray-600">Certified Professional Member since 2020</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
            Let's Create Something Remarkable
          </h2>
          <p className="font-body text-xl mb-8">
            Ready to transform your vision into reality? We'd love to hear about your project.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-4 bg-white text-gunmetal font-body font-semibold rounded-md hover:bg-secondary transition-colors duration-200"
          >
            Contact Us
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
