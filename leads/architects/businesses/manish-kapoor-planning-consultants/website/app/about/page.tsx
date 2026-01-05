import Link from "next/link";
import { Award, Target, Eye, TrendingUp, ArrowRight } from "lucide-react";

export default function AboutPage() {
  const milestones = [
    { year: "2006", event: "Firm established in Vasant Kunj" },
    { year: "2011", event: "Completed 25th project milestone" },
    { year: "2016", event: "Expanded team to 5 professionals" },
    { year: "2021", event: "Won Construction World Architect of the Year" },
    { year: "Present", event: "30+ projects completed across 129,620 sq.ft" },
  ];

  const awards = [
    {
      title: "Construction World Architect of the Year",
      year: "2020",
    },
    {
      title: "Archidesign Award for Sustainable Design",
      year: "2021",
    },
    {
      title: "A+D Spectrum Foundation Architecture Award",
      year: "2020",
    },
  ];

  const values = [
    {
      icon: Target,
      title: "Contextually Responsive",
      description: "Designed to harmonize with its surroundings",
    },
    {
      icon: Award,
      title: "Functionally Excellence",
      description: "Optimized for how spaces are actually used",
    },
    {
      icon: Eye,
      title: "Aesthetically Refined",
      description: "Beautiful in its simplicity and detail",
    },
    {
      icon: TrendingUp,
      title: "Sustainably Conscious",
      description: "Mindful of environmental impact",
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-20 px-4 bg-gradient-to-br from-cerulean-600 to-cerulean-800 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.2),transparent_50%)]" />
        </div>
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <h1 className="font-arvo text-5xl md:text-6xl font-bold text-white mb-6">
            Our Story
          </h1>
          <p className="font-lato text-xl text-cerulean-50 max-w-3xl mx-auto">
            18 years of architectural excellence in Vasant Kunj
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-6 font-lato text-lg text-gray-700 leading-relaxed">
            <p>
              Manish Kapoor Planning Consultants was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Vasant Kunj, we have spent 18 years transforming this vision into reality through thoughtful design and meticulous execution.
            </p>
            <p>
              What began as a passion for creating meaningful spaces has evolved into a comprehensive architectural practice serving clients across Delhi NCR and beyond. Today, with 30+ completed projects spanning 129,620 sq.ft, we continue to push boundaries while honoring the fundamental principles of good design.
            </p>
            <p>
              Our journey has been marked by continuous learning, innovation, and an unwavering commitment to excellence. Each project we undertake is an opportunity to create something unique—a space that tells a story, serves a purpose, and stands the test of time.
            </p>
          </div>
        </div>
      </section>

      {/* Design Philosophy */}
      <section className="py-20 px-4 bg-cerulean-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-arvo text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Design Philosophy
            </h2>
            <p className="font-lato text-lg text-gray-600 max-w-3xl mx-auto">
              Sustainable design that respects environment and culture
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <value.icon className="h-12 w-12 text-cerulean-600 mb-4" />
                <h3 className="font-arvo text-xl font-bold text-gray-900 mb-3">
                  {value.title}
                </h3>
                <p className="font-lato text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-xl">
            <p className="font-lato text-lg text-gray-700 text-center leading-relaxed">
              At Manish Kapoor Planning Consultants, we believe that great architecture emerges from a deep understanding of context, client needs, and the interplay between form and function. Our Modern Contemporary approach ensures that every project we deliver is designed with intention and excellence.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-gradient-to-br from-cerulean-600 to-cerulean-700 p-10 rounded-2xl shadow-2xl text-white">
              <h2 className="font-arvo text-3xl font-bold mb-6">Our Mission</h2>
              <p className="font-lato text-lg leading-relaxed">
                To deliver architectural solutions that exceed expectations, enhance lives, and contribute positively to the built environment through innovative design, technical expertise, and unwavering commitment to quality.
              </p>
            </div>
            <div className="bg-gradient-to-br from-cerulean-700 to-cerulean-800 p-10 rounded-2xl shadow-2xl text-white">
              <h2 className="font-arvo text-3xl font-bold mb-6">Our Vision</h2>
              <p className="font-lato text-lg leading-relaxed">
                To be the most trusted architecture firm in Vasant Kunj, known for design excellence, client satisfaction, and meaningful contribution to urban development.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-arvo text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Milestones
            </h2>
            <p className="font-lato text-lg text-gray-600">
              Our journey of growth and excellence
            </p>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-cerulean-200"></div>

            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className={`relative flex items-center ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? "md:text-right md:pr-12" : "md:text-left md:pl-12"}`}>
                    <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300">
                      <div className="font-arvo text-2xl font-bold text-cerulean-600 mb-2">
                        {milestone.year}
                      </div>
                      <p className="font-lato text-gray-700">
                        {milestone.event}
                      </p>
                    </div>
                  </div>
                  <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-cerulean-600 rounded-full border-4 border-white shadow-lg"></div>
                  <div className="flex-1"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Awards & Recognition */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-arvo text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Awards & Recognition
            </h2>
            <p className="font-lato text-lg text-gray-600">
              Honored for our commitment to design excellence
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {awards.map((award, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-cerulean-50 to-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-cerulean-100"
              >
                <Award className="h-12 w-12 text-cerulean-600 mb-4 mx-auto" />
                <h3 className="font-arvo text-xl font-bold text-gray-900 mb-2 text-center">
                  {award.title}
                </h3>
                <p className="font-lato text-cerulean-600 text-center font-semibold">
                  {award.year}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-20 px-4 bg-cerulean-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-arvo text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Credentials & Affiliations
            </h2>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-xl mb-8">
            <h3 className="font-arvo text-2xl font-bold text-gray-900 mb-4 text-center">
              Council of Architecture
            </h3>
            <p className="font-lato text-lg text-gray-700 text-center">
              Registration Number: CA/74841/1999
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-lg text-center">
              <h4 className="font-arvo text-lg font-bold text-gray-900 mb-2">
                IIID
              </h4>
              <p className="font-lato text-sm text-gray-600">
                Member since 2021
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg text-center">
              <h4 className="font-arvo text-lg font-bold text-gray-900 mb-2">
                IIA
              </h4>
              <p className="font-lato text-sm text-gray-600">
                Associate Member since 2013
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg text-center">
              <h4 className="font-arvo text-lg font-bold text-gray-900 mb-2">
                IGBC
              </h4>
              <p className="font-lato text-sm text-gray-600">
                Certified Professional since 2016
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-cerulean-600 to-cerulean-800">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-arvo text-4xl md:text-5xl font-bold text-white mb-6">
            Let&apos;s Create Something Remarkable
          </h2>
          <p className="font-lato text-xl text-cerulean-50 mb-8">
            Ready to transform your vision into reality? We&apos;d love to hear about your project.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-10 py-5 bg-white text-cerulean-600 font-lato font-bold text-lg rounded-lg hover:bg-cerulean-50 transition-all duration-200 shadow-2xl hover:scale-105"
          >
            Contact Us
            <ArrowRight className="h-6 w-6" />
          </Link>
        </div>
      </section>
    </div>
  );
}
