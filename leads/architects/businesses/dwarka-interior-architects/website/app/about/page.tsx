import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

export const metadata = {
  title: "About Us | Dwarka Interior Architects - Mayur Vihar Architects",
  description:
    "Learn about Dwarka Interior Architects's 9 years of architectural excellence in Mayur Vihar. 15 professionals, 45+ projects. IIID member.",
};

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-khaki/30 to-beige">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-libre text-4xl md:text-5xl lg:text-6xl font-bold text-olive mb-6">
            Our Story
          </h1>
          <p className="font-rubik text-lg md:text-xl text-olive/80 max-w-3xl mx-auto">
            9 years of architectural excellence in Mayur Vihar
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-beige">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-6 font-rubik text-olive/80 text-lg leading-relaxed">
            <p>
              Dwarka Interior Architects was founded with a singular vision: to create architecture
              that transcends the ordinary and enriches lives. Based in Mayur Vihar, we have spent
              9 years transforming this vision into reality through thoughtful design and
              meticulous execution.
            </p>
            <p>
              What began as a passion for creating meaningful spaces has evolved into a
              comprehensive architectural practice serving clients across Delhi NCR and beyond.
              Today, with 45+ completed projects spanning 223,790 sq.ft, we continue to push
              boundaries while honoring the fundamental principles of good design.
            </p>
            <p>
              Our journey has been marked by continuous learning, innovation, and an unwavering
              commitment to excellence. Each project we undertake is an opportunity to create
              something unique—a space that tells a story, serves a purpose, and stands the test of
              time.
            </p>
          </div>
        </div>
      </section>

      {/* Design Philosophy */}
      <section className="py-20 bg-khaki/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-libre text-3xl md:text-4xl font-bold text-olive mb-4">
              Design Philosophy
            </h2>
            <p className="font-rubik text-lg text-olive/80 max-w-3xl mx-auto">
              Innovative solutions for modern living challenges
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <p className="font-rubik text-olive/80 text-lg mb-8">
              At Dwarka Interior Architects, we believe that great architecture emerges from a deep
              understanding of context, client needs, and the interplay between form and function.
              Our Sustainable Green Architecture approach ensures that every project we deliver is:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
              ].map((principle, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <CheckCircle2 className="w-6 h-6 text-olive flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-rubik font-semibold text-olive">{principle.title}</h3>
                    <p className="font-rubik text-olive/70 text-sm">{principle.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-beige">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-4">
              <h2 className="font-libre text-3xl font-bold text-olive">Our Mission</h2>
              <p className="font-rubik text-olive/80 text-lg">
                To deliver architectural solutions that exceed expectations, enhance lives, and
                contribute positively to the built environment through innovative design, technical
                expertise, and unwavering commitment to quality.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="font-libre text-3xl font-bold text-olive">Our Vision</h2>
              <p className="font-rubik text-olive/80 text-lg">
                To be the most trusted architecture firm in Mayur Vihar, known for design
                excellence, client satisfaction, and meaningful contribution to urban development.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-20 bg-olive text-beige">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-libre text-3xl md:text-4xl font-bold text-center mb-16">
            Milestones
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { year: "2015", event: "Firm established in Mayur Vihar" },
              { year: "2020", event: "Completed 25th project milestone" },
              { year: "2021", event: "Won JK AYA Designer of the Year" },
              { year: "2025", event: "Expanded team to 15 professionals" },
              { year: "Present", event: "45+ projects completed across 223,790 sq.ft" },
            ].map((milestone, index) => (
              <div key={index} className="text-center">
                <div className="font-libre text-4xl font-bold mb-2">{milestone.year}</div>
                <div className="font-rubik text-beige/80">{milestone.event}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-20 bg-khaki/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-libre text-3xl md:text-4xl font-bold text-olive mb-4">
              Credentials & Affiliations
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            <div className="bg-white rounded-lg p-8 shadow-sm">
              <h3 className="font-libre text-xl font-bold text-olive mb-4">
                Council of Architecture
              </h3>
              <p className="font-rubik text-olive/70">Registration Number: CA/73491/2001</p>
            </div>

            <div className="bg-white rounded-lg p-8 shadow-sm">
              <h3 className="font-libre text-xl font-bold text-olive mb-4">
                Professional Memberships
              </h3>
              <ul className="space-y-2 font-rubik text-olive/70">
                <li>IIID: Member since 2020</li>
                <li>IIA: Associate Member since 2012</li>
                <li>IGBC: Certified Professional Member since 2015</li>
              </ul>
            </div>
          </div>

          <div className="mt-12 text-center">
            <div className="bg-white rounded-lg p-8 shadow-sm inline-block">
              <h3 className="font-libre text-xl font-bold text-olive mb-2">
                Awards & Recognition
              </h3>
              <p className="font-rubik text-olive/70">JK AYA Designer of the Year (2020)</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-beige">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-libre text-3xl md:text-4xl font-bold text-olive mb-4">
            Let's Create Something Remarkable
          </h2>
          <p className="font-rubik text-olive/80 text-lg mb-8">
            Ready to transform your vision into reality? We'd love to hear about your project.
          </p>
          <Link
            href="/contact"
            className="inline-block px-8 py-3 bg-olive text-beige hover:bg-olive/90 transition duration-200 rounded-md font-rubik font-medium"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </>
  );
}
