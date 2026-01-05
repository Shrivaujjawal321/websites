import Link from "next/link";
import { ArrowRight, CheckCircle2, Building2, Heart, Home } from "lucide-react";

export default function ServicesPage() {
  const services = [
    {
      icon: Building2,
      title: "Landscape Architecture",
      description: "Design outdoor spaces that harmonize with architecture and enhance the natural environment.",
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
      idealFor: "Clients seeking professional landscape architecture solutions",
    },
    {
      icon: Heart,
      title: "Healthcare Architecture",
      description: "Professional healthcare architecture services delivered with expertise, innovation, and attention to detail that defines Greater Kailash Design Workshop.",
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
    {
      icon: Home,
      title: "Residential Design",
      description: "Transform your living spaces with thoughtful residential architecture that balances aesthetics, functionality, and your unique lifestyle needs.",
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
      idealFor: "Homeowners, developers, and investors looking for bespoke living spaces",
    },
  ];

  const approach = [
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
  ];

  const stats = [
    { label: "Total Projects", value: "67+" },
    { label: "Residential", value: "26" },
    { label: "Commercial", value: "20" },
    { label: "Institutional", value: "13" },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-dark-500 to-dark-500/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Comprehensive Architectural Services
          </h1>
          <p className="text-xl text-mustard-500 max-w-3xl mx-auto">
            From concept to completion, we deliver excellence at every stage
          </p>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-dark-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg prose-invert max-w-4xl mx-auto text-center mb-16">
            <p className="text-lg text-white/80 leading-relaxed">
              At Greater Kailash Design Workshop, we offer a complete range of architectural services tailored to meet diverse project requirements. With 16 years of experience and 67+ successful projects, our team delivers solutions that balance creativity, functionality, and sustainability.
            </p>
          </div>

          {/* Services Details */}
          <div className="space-y-20">
            {services.map((service, index) => (
              <div
                key={index}
                className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start"
              >
                <div>
                  <service.icon className="w-16 h-16 text-mustard-500 mb-6" />
                  <h2 className="text-3xl font-bold text-white mb-4">
                    {service.title}
                  </h2>
                  <p className="text-lg text-white/80 leading-relaxed mb-8">
                    {service.description}
                  </p>

                  <h3 className="text-xl font-bold text-mustard-500 mb-4">
                    What We Deliver
                  </h3>
                  <ul className="space-y-3 mb-8">
                    {service.deliverables.map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-mustard-500 flex-shrink-0 mt-0.5" />
                        <span className="text-white/80">{item}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="text-sm text-white/60 italic mb-4">
                    <strong>Ideal For:</strong> {service.idealFor}
                  </p>

                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 text-mustard-500 font-semibold hover:text-ochre-500 transition-colors"
                  >
                    Discuss Your {service.title} Project
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </div>

                <div className="bg-dark-500 border border-mustard-500/20 rounded-xl p-8">
                  <h3 className="text-xl font-bold text-white mb-6">
                    Our Process
                  </h3>
                  <ol className="space-y-4">
                    {service.process.map((step, i) => (
                      <li key={i} className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-8 h-8 bg-mustard-500 text-dark-500 rounded-full flex items-center justify-center font-bold">
                          {i + 1}
                        </div>
                        <div className="flex-grow pt-1">
                          <p className="text-white/80">{step}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-20 bg-dark-500/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-16">
            Our Approach
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {approach.map((item, index) => (
              <div
                key={index}
                className="p-8 bg-dark-500 border border-mustard-500/20 rounded-xl"
              >
                <h3 className="text-xl font-bold text-mustard-500 mb-4">
                  {item.title}
                </h3>
                <p className="text-white/70 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Statistics */}
      <section className="py-20 bg-dark-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-16">
            Project Statistics
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-mustard-500 mb-2">
                  {stat.value}
                </div>
                <div className="text-sm md:text-base text-white/70">{stat.label}</div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <p className="text-white/60">Total Area: 344,549 sq.ft</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-dark-500/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Begin?
          </h2>
          <p className="text-lg text-white/70 mb-8">
            Tell us about your project and let&apos;s explore how we can help bring your vision to life.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-mustard-500 text-dark-500 font-semibold rounded-lg hover:bg-ochre-500 transition-all duration-300 hover:scale-105"
          >
            Get a Free Consultation
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </>
  );
}
