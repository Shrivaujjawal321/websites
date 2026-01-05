import Link from "next/link";
import {
  Building2,
  CheckCircle2,
  ArrowRight,
  Users,
  Lightbulb,
  FileText,
  Hammer,
} from "lucide-react";

export default function ServicesPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-dark via-dark-900 to-dark-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-aleo text-5xl md:text-6xl font-bold mb-6">
            Comprehensive Architectural Services
          </h1>
          <p className="font-mukta text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
            From concept to completion, we deliver excellence at every stage
          </p>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="font-mukta text-lg text-gray-700 leading-relaxed text-center">
            At Karan Verma Building Designers, we offer a complete range of architectural services tailored to meet
            diverse project requirements. With 9 years of experience and 87+ successful projects, our team delivers
            solutions that balance creativity, functionality, and sustainability.
          </p>
        </div>
      </section>

      {/* Healthcare Architecture */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="bg-vermillion/10 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <Building2 className="text-vermillion" size={32} />
              </div>
              <h2 className="font-aleo text-4xl font-bold text-dark mb-6">
                Healthcare Architecture
              </h2>
              <p className="font-mukta text-lg text-gray-700 leading-relaxed mb-8">
                Professional healthcare architecture services delivered with expertise, innovation, and attention to
                detail that defines Karan Verma Building Designers.
              </p>

              <h3 className="font-aleo text-2xl font-bold text-dark mb-4">
                What We Deliver
              </h3>
              <ul className="space-y-3 mb-8">
                {[
                  "Comprehensive design documentation",
                  "3D visualizations and renderings",
                  "Technical drawings and specifications",
                  "Project coordination and supervision",
                  "Post-completion support",
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="text-vermillion flex-shrink-0 mt-1" size={20} />
                    <span className="font-mukta text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="bg-white p-6 rounded-lg border-l-4 border-vermillion mb-6">
                <h4 className="font-aleo text-lg font-bold text-dark mb-2">
                  Ideal For
                </h4>
                <p className="font-mukta text-gray-700">
                  Clients seeking professional healthcare architecture solutions
                </p>
              </div>

              <Link
                href="/contact/"
                className="inline-flex items-center bg-vermillion hover:bg-vermillion-600 text-white px-8 py-3 rounded-md font-mukta font-semibold transition-colors"
              >
                Discuss Your Healthcare Architecture Project
                <ArrowRight className="ml-2" size={20} />
              </Link>
            </div>

            <div>
              <h3 className="font-aleo text-2xl font-bold text-dark mb-6">
                Our Process
              </h3>
              <div className="space-y-4">
                {[
                  {
                    step: "1",
                    title: "Consultation",
                    description: "Understand your requirements, budget, and timeline",
                  },
                  {
                    step: "2",
                    title: "Concept Development",
                    description: "Create initial designs and options",
                  },
                  {
                    step: "3",
                    title: "Design Development",
                    description: "Refine selected concept with details",
                  },
                  {
                    step: "4",
                    title: "Documentation",
                    description: "Prepare construction drawings and specs",
                  },
                  {
                    step: "5",
                    title: "Execution Support",
                    description: "Coordinate with contractors and supervise",
                  },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow flex gap-4"
                  >
                    <div className="bg-vermillion text-white w-10 h-10 rounded-full flex items-center justify-center font-aleo font-bold flex-shrink-0">
                      {item.step}
                    </div>
                    <div>
                      <h4 className="font-aleo text-lg font-bold text-dark mb-1">
                        {item.title}
                      </h4>
                      <p className="font-mukta text-gray-600">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Urban Planning */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <h3 className="font-aleo text-2xl font-bold text-dark mb-6">
                Our Process
              </h3>
              <div className="space-y-4">
                {[
                  {
                    step: "1",
                    title: "Consultation",
                    description: "Understand your requirements, budget, and timeline",
                  },
                  {
                    step: "2",
                    title: "Concept Development",
                    description: "Create initial designs and options",
                  },
                  {
                    step: "3",
                    title: "Design Development",
                    description: "Refine selected concept with details",
                  },
                  {
                    step: "4",
                    title: "Documentation",
                    description: "Prepare construction drawings and specs",
                  },
                  {
                    step: "5",
                    title: "Execution Support",
                    description: "Coordinate with contractors and supervise",
                  },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="bg-gray-50 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow flex gap-4"
                  >
                    <div className="bg-tomato text-white w-10 h-10 rounded-full flex items-center justify-center font-aleo font-bold flex-shrink-0">
                      {item.step}
                    </div>
                    <div>
                      <h4 className="font-aleo text-lg font-bold text-dark mb-1">
                        {item.title}
                      </h4>
                      <p className="font-mukta text-gray-600">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <div className="bg-tomato/10 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <Building2 className="text-tomato" size={32} />
              </div>
              <h2 className="font-aleo text-4xl font-bold text-dark mb-6">
                Urban Planning
              </h2>
              <p className="font-mukta text-lg text-gray-700 leading-relaxed mb-8">
                Shape communities through strategic urban design that promotes livability, connectivity, and sustainable
                growth.
              </p>

              <h3 className="font-aleo text-2xl font-bold text-dark mb-4">
                What We Deliver
              </h3>
              <ul className="space-y-3 mb-8">
                {[
                  "Comprehensive design documentation",
                  "3D visualizations and renderings",
                  "Technical drawings and specifications",
                  "Project coordination and supervision",
                  "Post-completion support",
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="text-tomato flex-shrink-0 mt-1" size={20} />
                    <span className="font-mukta text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="bg-gray-50 p-6 rounded-lg border-l-4 border-tomato mb-6">
                <h4 className="font-aleo text-lg font-bold text-dark mb-2">
                  Ideal For
                </h4>
                <p className="font-mukta text-gray-700">
                  Government bodies, developers, and communities
                </p>
              </div>

              <Link
                href="/contact/"
                className="inline-flex items-center bg-tomato hover:bg-tomato-600 text-white px-8 py-3 rounded-md font-mukta font-semibold transition-colors"
              >
                Discuss Your Urban Planning Project
                <ArrowRight className="ml-2" size={20} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-24 bg-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-aleo text-4xl md:text-5xl font-bold mb-4">
              Our Approach
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <Users className="text-vermillion mx-auto mb-4" size={40} />
              <h3 className="font-aleo text-xl font-bold mb-3">
                Client-Centric Design
              </h3>
              <p className="font-mukta text-gray-300 text-sm">
                Every project begins with listening. We invest time understanding your needs, preferences, and
                constraints to deliver solutions that truly work for you.
              </p>
            </div>

            <div className="text-center">
              <Lightbulb className="text-vermillion mx-auto mb-4" size={40} />
              <h3 className="font-aleo text-xl font-bold mb-3">
                Technical Excellence
              </h3>
              <p className="font-mukta text-gray-300 text-sm">
                Our team combines creative vision with technical rigor, ensuring designs that are both inspiring and
                buildable within budget and timeline.
              </p>
            </div>

            <div className="text-center">
              <FileText className="text-vermillion mx-auto mb-4" size={40} />
              <h3 className="font-aleo text-xl font-bold mb-3">
                Collaborative Process
              </h3>
              <p className="font-mukta text-gray-300 text-sm">
                We believe in transparent communication and collaborative decision-making throughout the project
                lifecycle.
              </p>
            </div>

            <div className="text-center">
              <Hammer className="text-vermillion mx-auto mb-4" size={40} />
              <h3 className="font-aleo text-xl font-bold mb-3">
                Quality Assurance
              </h3>
              <p className="font-mukta text-gray-300 text-sm">
                Rigorous quality checks at every stage ensure the final outcome matches our exacting standards and your
                expectations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Project Statistics */}
      <section className="py-20 bg-vermillion">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-aleo text-4xl font-bold text-white mb-4">
              Project Statistics
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 text-center">
            {[
              { number: "87+", label: "Total Projects" },
              { number: "34", label: "Residential" },
              { number: "26", label: "Commercial" },
              { number: "17", label: "Institutional" },
              { number: "384K", label: "Total Area (sq.ft)" },
            ].map((stat, index) => (
              <div key={index}>
                <div className="font-aleo text-4xl md:text-5xl font-bold text-white mb-2">
                  {stat.number}
                </div>
                <div className="font-mukta text-white/90">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-aleo text-4xl md:text-5xl font-bold text-dark mb-6">
            Ready to Begin?
          </h2>
          <p className="font-mukta text-xl text-gray-600 mb-10">
            Tell us about your project and let's explore how we can help bring your vision to life.
          </p>
          <Link
            href="/contact/"
            className="inline-flex items-center bg-vermillion hover:bg-vermillion-600 text-white px-10 py-4 rounded-md font-mukta font-bold text-lg transition-all transform hover:scale-105 shadow-lg"
          >
            Get a Free Consultation
            <ArrowRight className="ml-2" size={24} />
          </Link>
        </div>
      </section>
    </>
  );
}
