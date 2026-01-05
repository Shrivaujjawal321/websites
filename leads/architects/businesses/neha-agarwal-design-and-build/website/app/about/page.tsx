import { Award, Target, Eye, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "About Us | Neha Agarwal Design & Build - Model Town Architects",
  description:
    "Learn about Neha Agarwal Design & Build's 20 years of architectural excellence in Model Town. 6 professionals, 124+ projects. IIID member.",
};

export default function About() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-dark via-dark-800 to-dark">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <h1 className="font-heading text-4xl md:text-6xl text-marigold mb-6">
            Our Story
          </h1>
          <p className="font-body text-xl text-saffron max-w-2xl mx-auto">
            20 years of architectural excellence in Model Town
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-dark-900">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="prose prose-lg prose-invert max-w-none">
            <p className="font-body text-neutral-200 leading-relaxed mb-6">
              Neha Agarwal Design & Build was founded with a singular vision: to
              create architecture that transcends the ordinary and enriches
              lives. Based in Model Town, we have spent 20 years transforming
              this vision into reality through thoughtful design and meticulous
              execution.
            </p>
            <p className="font-body text-neutral-200 leading-relaxed mb-6">
              What began as a passion for creating meaningful spaces has evolved
              into a comprehensive architectural practice serving clients across
              Delhi NCR and beyond. Today, with 124+ completed projects spanning
              160,492 sq.ft, we continue to push boundaries while honoring the
              fundamental principles of good design.
            </p>
            <p className="font-body text-neutral-200 leading-relaxed">
              Our journey has been marked by continuous learning, innovation,
              and an unwavering commitment to excellence. Each project we
              undertake is an opportunity to create something unique—a space
              that tells a story, serves a purpose, and stands the test of time.
            </p>
          </div>
        </div>
      </section>

      {/* Design Philosophy */}
      <section className="py-20 bg-dark">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl text-marigold mb-4">
              Design Philosophy
            </h2>
            <p className="font-body text-lg text-saffron max-w-3xl mx-auto">
              Creating spaces that blend functionality with aesthetic appeal
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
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
              <div
                key={index}
                className="bg-dark-900 border border-marigold/20 rounded-lg p-6 hover:border-marigold/50 transition-all"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-marigold flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-heading text-lg text-saffron mb-2">
                      {principle.title}
                    </h3>
                    <p className="font-body text-neutral-300 text-sm">
                      {principle.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-dark-900">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-dark border border-marigold/20 rounded-lg p-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-marigold/10 rounded-full mb-6">
                <Target className="h-8 w-8 text-marigold" />
              </div>
              <h2 className="font-heading text-2xl text-marigold mb-4">
                Our Mission
              </h2>
              <p className="font-body text-neutral-200 leading-relaxed">
                To deliver architectural solutions that exceed expectations,
                enhance lives, and contribute positively to the built
                environment through innovative design, technical expertise, and
                unwavering commitment to quality.
              </p>
            </div>

            <div className="bg-dark border border-marigold/20 rounded-lg p-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-marigold/10 rounded-full mb-6">
                <Eye className="h-8 w-8 text-marigold" />
              </div>
              <h2 className="font-heading text-2xl text-marigold mb-4">
                Our Vision
              </h2>
              <p className="font-body text-neutral-200 leading-relaxed">
                To be the most trusted architecture firm in Model Town, known
                for design excellence, client satisfaction, and meaningful
                contribution to urban development.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-20 bg-dark">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <h2 className="font-heading text-3xl md:text-4xl text-marigold mb-12 text-center">
            Milestones
          </h2>
          <div className="space-y-8">
            {[
              { year: "2004", event: "Firm established in Model Town" },
              { year: "2009", event: "Completed 25th project milestone" },
              { year: "2014", event: "Expanded team to 6 professionals" },
              {
                year: "2021",
                event: "Won Archidesign Award for Sustainable Design",
              },
              {
                year: "Present",
                event: "124+ projects completed across 160,492 sq.ft",
              },
            ].map((milestone, index) => (
              <div
                key={index}
                className="flex gap-6 items-start"
              >
                <div className="flex-shrink-0 w-24">
                  <span className="font-heading text-2xl text-marigold">
                    {milestone.year}
                  </span>
                </div>
                <div className="flex-1 pt-1">
                  <p className="font-body text-neutral-200 text-lg">
                    {milestone.event}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-20 bg-dark-900">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h2 className="font-heading text-2xl text-marigold mb-6">
                Credentials & Affiliations
              </h2>
              <div className="space-y-4">
                <div className="bg-dark border border-marigold/20 rounded-lg p-6">
                  <h3 className="font-heading text-lg text-saffron mb-2">
                    Council of Architecture
                  </h3>
                  <p className="font-body text-neutral-300">
                    Registration Number: CA/77960/2002
                  </p>
                </div>
                <div className="bg-dark border border-marigold/20 rounded-lg p-6">
                  <h3 className="font-heading text-lg text-saffron mb-2">
                    Professional Memberships
                  </h3>
                  <ul className="space-y-2 font-body text-neutral-300">
                    <li>IIID: Member since 2015</li>
                    <li>IGBC: Certified Professional since 2015</li>
                  </ul>
                </div>
              </div>
            </div>

            <div>
              <h2 className="font-heading text-2xl text-marigold mb-6">
                Awards & Recognition
              </h2>
              <div className="space-y-4">
                {[
                  {
                    name: "Archidesign Award for Sustainable Design",
                    year: "2024",
                  },
                  { name: "JK AYA Designer of the Year", year: "2018" },
                  { name: "NDTV Design and Architecture Award", year: "2021" },
                ].map((award, index) => (
                  <div
                    key={index}
                    className="bg-dark border border-marigold/20 rounded-lg p-6"
                  >
                    <div className="flex items-start gap-3">
                      <Award className="h-6 w-6 text-marigold flex-shrink-0 mt-1" />
                      <div>
                        <h3 className="font-heading text-lg text-saffron mb-1">
                          {award.name}
                        </h3>
                        <p className="font-body text-neutral-400 text-sm">
                          {award.year}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-marigold via-saffron to-marigold">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl md:text-4xl text-dark mb-6">
            Let&apos;s Create Something Remarkable
          </h2>
          <p className="font-body text-lg text-dark-800 mb-8">
            Ready to transform your vision into reality? We&apos;d love to hear
            about your project.
          </p>
          <Link
            href="/contact"
            className="inline-block px-8 py-4 bg-dark hover:bg-dark-800 transition duration-200 rounded-lg text-marigold font-semibold shadow-xl"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </>
  );
}
