import Link from "next/link";
import { ArrowRight, Award, Target, Eye, Calendar } from "lucide-react";

export default function About() {
  const milestones = [
    { year: "2014", event: "Firm established in Model Town" },
    { year: "2019", event: "Completed 25th project milestone" },
    { year: "2020", event: "World Architecture Festival Award Nominee" },
    { year: "2021", event: "Won IIA Award for Excellence in Architecture" },
    { year: "2022", event: "JK AYA Designer of the Year" },
    { year: "2024", event: "Expanded team to 15 professionals" },
  ];

  const awards = [
    {
      title: "IIA Award for Excellence in Architecture",
      year: "2022",
    },
    {
      title: "JK AYA Designer of the Year",
      year: "2022",
    },
    {
      title: "World Architecture Festival Award Nominee",
      year: "2020",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-graphite to-graphite-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-ash-light mb-6">
              Our Story
            </h1>
            <p className="font-body text-xl text-ash-medium max-w-3xl mx-auto">
              10 years of architectural excellence in Model Town
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-ash-light">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            <p className="font-body text-lg text-graphite-700 leading-relaxed mb-6">
              Defence Colony Design Associates was founded with a singular vision: to create architecture that
              transcends the ordinary and enriches lives. Based in Model Town, we have spent 10 years transforming
              this vision into reality through thoughtful design and meticulous execution.
            </p>
            <p className="font-body text-lg text-graphite-700 leading-relaxed mb-6">
              What began as a passion for creating meaningful spaces has evolved into a comprehensive architectural
              practice serving clients across Delhi NCR and beyond. Today, with 70+ completed projects spanning
              346,732 sq.ft, we continue to push boundaries while honoring the fundamental principles of good design.
            </p>
            <p className="font-body text-lg text-graphite-700 leading-relaxed">
              Our journey has been marked by continuous learning, innovation, and an unwavering commitment to
              excellence. Each project we undertake is an opportunity to create something unique—a space that tells a
              story, serves a purpose, and stands the test of time.
            </p>
          </div>
        </div>
      </section>

      {/* Design Philosophy */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-graphite mb-6">
              Design Philosophy
            </h2>
            <p className="font-heading text-xl text-ash-dark max-w-3xl mx-auto">
              Creating spaces that blend functionality with aesthetic appeal
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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
                title: "Industrial Chic",
                description: "Modern design with timeless appeal",
              },
            ].map((item, index) => (
              <div key={index} className="bg-graphite-50 p-6 border-l-4 border-graphite">
                <h3 className="font-heading text-xl font-bold text-graphite mb-3">{item.title}</h3>
                <p className="font-body text-ash-dark">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-graphite text-ash-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-graphite-800 p-10 border-t-4 border-ash-light">
              <div className="flex items-center mb-6">
                <Target className="w-12 h-12 text-ash-light mr-4" />
                <h2 className="font-heading text-3xl font-bold">Our Mission</h2>
              </div>
              <p className="font-body text-lg text-ash-medium leading-relaxed">
                To deliver architectural solutions that exceed expectations, enhance lives, and contribute positively
                to the built environment through innovative design, technical expertise, and unwavering commitment to
                quality.
              </p>
            </div>

            <div className="bg-graphite-800 p-10 border-t-4 border-ash-light">
              <div className="flex items-center mb-6">
                <Eye className="w-12 h-12 text-ash-light mr-4" />
                <h2 className="font-heading text-3xl font-bold">Our Vision</h2>
              </div>
              <p className="font-body text-lg text-ash-medium leading-relaxed">
                To be the most trusted architecture firm in Model Town, known for design excellence, client
                satisfaction, and meaningful contribution to urban development.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Milestones Timeline */}
      <section className="py-20 bg-ash-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Calendar className="w-16 h-16 text-graphite mx-auto mb-6" />
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-graphite mb-4">
              Milestones
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {milestones.map((milestone, index) => (
              <div key={index} className="bg-white p-6 border-l-4 border-graphite hover:shadow-lg transition-shadow">
                <div className="font-heading text-2xl font-bold text-graphite mb-2">{milestone.year}</div>
                <p className="font-body text-ash-dark">{milestone.event}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards & Recognition */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Award className="w-16 h-16 text-graphite mx-auto mb-6" />
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-graphite mb-4">
              Awards & Recognition
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {awards.map((award, index) => (
              <div
                key={index}
                className="bg-graphite-50 p-8 text-center border-t-4 border-graphite hover:bg-graphite hover:text-ash-light transition-all duration-300 group"
              >
                <div className="font-heading text-4xl font-bold text-graphite mb-4 group-hover:text-ash-light">
                  {award.year}
                </div>
                <h3 className="font-heading text-lg font-semibold text-graphite group-hover:text-ash-light">
                  {award.title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-20 bg-graphite text-ash-light">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">Credentials & Affiliations</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <h3 className="font-heading text-xl font-bold mb-2">Council of Architecture</h3>
              <p className="font-body text-ash-medium">Registration: CA/78124/2006</p>
            </div>
            <div className="text-center">
              <h3 className="font-heading text-xl font-bold mb-2">IIID</h3>
              <p className="font-body text-ash-medium">Member since 2012</p>
            </div>
            <div className="text-center">
              <h3 className="font-heading text-xl font-bold mb-2">IIA</h3>
              <p className="font-body text-ash-medium">Associate Member since 2017</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-ash-light">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-graphite mb-6">
            Let's Create Something Remarkable
          </h2>
          <p className="font-body text-lg text-ash-dark mb-10 max-w-2xl mx-auto">
            Ready to transform your vision into reality? We'd love to hear about your project.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-10 py-5 bg-graphite text-ash-light font-heading font-semibold text-lg rounded-none hover:bg-graphite-700 transition-all duration-300 group"
          >
            Contact Us
            <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </>
  );
}
