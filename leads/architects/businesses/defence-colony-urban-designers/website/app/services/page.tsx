import Link from "next/link";
import { Building2, Leaf, Briefcase, HeartPulse, CheckCircle, ArrowRight } from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: Building2,
      title: "Hospitality Design",
      description: "Create memorable hospitality experiences through architecture that delights guests and drives business.",
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Technical drawings and specifications",
        "Project coordination and supervision",
        "Post-completion support",
      ],
      process: [
        "Consultation: Understand your requirements, budget, and timeline",
        "Concept Development: Create initial designs and options",
        "Design Development: Refine selected concept with details",
        "Documentation: Prepare construction drawings and specs",
        "Execution Support: Coordinate with contractors and supervise",
      ],
      idealFor: "Clients seeking professional hospitality design solutions",
    },
    {
      icon: Leaf,
      title: "Sustainable Architecture",
      description: "Build responsibly with green design principles that reduce environmental impact while maximizing efficiency.",
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Technical drawings and specifications",
        "Project coordination and supervision",
        "Post-completion support",
      ],
      process: [
        "Consultation: Understand your requirements, budget, and timeline",
        "Concept Development: Create initial designs and options",
        "Design Development: Refine selected concept with details",
        "Documentation: Prepare construction drawings and specs",
        "Execution Support: Coordinate with contractors and supervise",
      ],
      idealFor: "Organizations committed to environmental responsibility",
    },
    {
      icon: Briefcase,
      title: "Commercial Spaces",
      description: "Create dynamic commercial environments that inspire productivity and reflect corporate values.",
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Technical drawings and specifications",
        "Project coordination and supervision",
        "Post-completion support",
      ],
      process: [
        "Consultation: Understand your requirements, budget, and timeline",
        "Concept Development: Create initial designs and options",
        "Design Development: Refine selected concept with details",
        "Documentation: Prepare construction drawings and specs",
        "Execution Support: Coordinate with contractors and supervise",
      ],
      idealFor: "Businesses seeking functional, brand-aligned workspaces",
    },
    {
      icon: HeartPulse,
      title: "Healthcare Architecture",
      description: "Professional healthcare architecture services delivered with expertise, innovation, and attention to detail that defines Defence Colony Urban Designers.",
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Technical drawings and specifications",
        "Project coordination and supervision",
        "Post-completion support",
      ],
      process: [
        "Consultation: Understand your requirements, budget, and timeline",
        "Concept Development: Create initial designs and options",
        "Design Development: Refine selected concept with details",
        "Documentation: Prepare construction drawings and specs",
        "Execution Support: Coordinate with contractors and supervise",
      ],
      idealFor: "Clients seeking professional healthcare architecture solutions",
    },
  ];

  const stats = [
    { label: "Total Projects", value: "82+" },
    { label: "Residential", value: "32" },
    { label: "Commercial", value: "24" },
    { label: "Institutional", value: "16" },
  ];

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-slate-purple-800 to-slate-purple-900 text-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 font-sora">
            Our Services
          </h1>
          <p className="text-xl md:text-2xl text-slate-purple-200 max-w-3xl mx-auto font-mulish">
            From concept to completion, we deliver excellence at every stage
          </p>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <p className="text-lg text-slate-purple-700 font-mulish leading-relaxed">
              At Defence Colony Urban Designers, we offer a complete range of architectural services tailored to meet diverse project requirements. With 14 years of experience and 82+ successful projects, our team delivers solutions that balance creativity, functionality, and sustainability.
            </p>
          </div>

          {/* Services Details */}
          <div className="space-y-20">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className={`flex flex-col ${
                    index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                  } gap-12 items-center`}
                >
                  <div className="lg:w-1/2">
                    <div className="bg-gradient-to-br from-slate-purple to-amethyst p-8 rounded-2xl text-white">
                      <Icon size={48} className="mb-4" />
                      <h2 className="text-3xl md:text-4xl font-bold mb-4 font-sora">
                        {service.title}
                      </h2>
                      <p className="text-slate-purple-100 text-lg mb-6 font-mulish">
                        {service.description}
                      </p>
                      <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg">
                        <p className="text-sm text-slate-purple-100 font-mulish">
                          <strong>Ideal For:</strong> {service.idealFor}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="lg:w-1/2 space-y-6">
                    <div className="bg-slate-purple-50 p-6 rounded-xl border border-slate-purple-100">
                      <h3 className="text-xl font-semibold text-slate-purple-800 mb-4 font-sora">
                        What We Deliver
                      </h3>
                      <ul className="space-y-2">
                        {service.deliverables.map((item, idx) => (
                          <li key={idx} className="flex items-start space-x-2">
                            <CheckCircle className="text-amethyst mt-1 flex-shrink-0" size={18} />
                            <span className="text-slate-purple-700 font-mulish">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-white p-6 rounded-xl border border-slate-purple-200 shadow-md">
                      <h3 className="text-xl font-semibold text-slate-purple-800 mb-4 font-sora">
                        Our Process
                      </h3>
                      <ol className="space-y-3">
                        {service.process.map((step, idx) => (
                          <li key={idx} className="flex items-start space-x-3">
                            <span className="flex-shrink-0 w-6 h-6 bg-amethyst text-white rounded-full flex items-center justify-center text-sm font-semibold">
                              {idx + 1}
                            </span>
                            <span className="text-slate-purple-700 font-mulish">{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    <Link
                      href="/contact"
                      className="inline-flex items-center space-x-2 px-6 py-3 bg-slate-purple text-white rounded-lg font-mulish font-semibold hover:bg-slate-purple-700 transition-colors"
                    >
                      <span>Discuss Your {service.title} Project</span>
                      <ArrowRight size={18} />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-20 bg-gradient-to-br from-slate-purple-50 to-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-purple-800 mb-4 font-sora">
              Our Approach
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {[
              {
                title: "Client-Centric Design",
                description: "Every project begins with listening. We invest time understanding your needs, preferences, and constraints to deliver solutions that truly work for you.",
              },
              {
                title: "Technical Excellence",
                description: "Our team combines creative vision with technical rigor, ensuring designs that are both inspiring and buildable within budget and timeline.",
              },
              {
                title: "Collaborative Process",
                description: "We believe in transparent communication and collaborative decision-making throughout the project lifecycle.",
              },
              {
                title: "Quality Assurance",
                description: "Rigorous quality checks at every stage ensure the final outcome matches our exacting standards and your expectations.",
              },
            ].map((approach, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-md border border-slate-purple-100"
              >
                <h3 className="text-xl font-semibold text-slate-purple-800 mb-3 font-sora">
                  {approach.title}
                </h3>
                <p className="text-slate-purple-700 font-mulish">{approach.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Statistics */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-purple-800 mb-4 font-sora">
              Project Statistics
            </h2>
            <p className="text-xl text-slate-purple-600 font-mulish">
              Total Area: 155,156 sq.ft
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-5xl font-bold text-slate-purple-800 mb-2 font-sora">
                  {stat.value}
                </div>
                <div className="text-slate-purple-600 font-mulish">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-slate-purple-800 to-slate-purple-900 text-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 font-sora">
            Ready to Begin?
          </h2>
          <p className="text-xl text-slate-purple-200 mb-8 font-mulish max-w-2xl mx-auto">
            Tell us about your project and let's explore how we can help bring your vision to life.
          </p>
          <Link
            href="/contact"
            className="inline-block px-8 py-4 bg-white text-slate-purple-800 rounded-lg font-mulish font-semibold text-lg hover:bg-slate-purple-100 transition-colors"
          >
            Get a Free Consultation →
          </Link>
        </div>
      </section>
    </main>
  );
}
