import Link from "next/link";
import { ArrowRight, Building2, Home, Hotel, School, CheckCircle2, Users } from "lucide-react";

export default function ServicesPage() {
  const services = [
    {
      title: "Educational Spaces",
      description: "Professional educational spaces services delivered with expertise, innovation, and attention to detail that defines Meera Arora Design & Build.",
      icon: School,
      idealFor: "Clients seeking professional educational spaces solutions",
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Technical drawings and specifications",
        "Project coordination and supervision",
        "Post-completion support",
      ],
    },
    {
      title: "Interior Architecture",
      description: "Professional interior architecture services delivered with expertise, innovation, and attention to detail that defines Meera Arora Design & Build.",
      icon: Building2,
      idealFor: "Clients wanting cohesive interior solutions for any space type",
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Technical drawings and specifications",
        "Project coordination and supervision",
        "Post-completion support",
      ],
    },
    {
      title: "Residential Design",
      description: "Transform your living spaces with thoughtful residential architecture that balances aesthetics, functionality, and your unique lifestyle needs.",
      icon: Home,
      idealFor: "Homeowners, developers, and investors looking for bespoke living spaces",
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Technical drawings and specifications",
        "Project coordination and supervision",
        "Post-completion support",
      ],
    },
    {
      title: "Hospitality Design",
      description: "Create memorable hospitality experiences through architecture that delights guests and drives business.",
      icon: Hotel,
      idealFor: "Clients seeking professional hospitality design solutions",
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Technical drawings and specifications",
        "Project coordination and supervision",
        "Post-completion support",
      ],
    },
  ];

  const process = [
    {
      step: "01",
      title: "Consultation",
      description: "Understand your requirements, budget, and timeline",
    },
    {
      step: "02",
      title: "Concept Development",
      description: "Create initial designs and options",
    },
    {
      step: "03",
      title: "Design Development",
      description: "Refine selected concept with details",
    },
    {
      step: "04",
      title: "Documentation",
      description: "Prepare construction drawings and specs",
    },
    {
      step: "05",
      title: "Execution Support",
      description: "Coordinate with contractors and supervise",
    },
  ];

  const approaches = [
    {
      title: "Client-Centric Design",
      description: "Every project begins with listening. We invest time understanding your needs, preferences, and constraints to deliver solutions that truly work for you.",
      icon: Users,
    },
    {
      title: "Technical Excellence",
      description: "Our team combines creative vision with technical rigor, ensuring designs that are both inspiring and buildable within budget and timeline.",
      icon: CheckCircle2,
    },
    {
      title: "Collaborative Process",
      description: "We believe in transparent communication and collaborative decision-making throughout the project lifecycle.",
      icon: Building2,
    },
    {
      title: "Quality Assurance",
      description: "Rigorous quality checks at every stage ensure the final outcome matches our exacting standards and your expectations.",
      icon: CheckCircle2,
    },
  ];

  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="min-h-[60vh] flex items-center justify-center bg-gradient-to-b from-wisteria-dark to-wisteria-dark/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
          <h1 className="text-5xl md:text-7xl font-heading font-bold text-wisteria-light mb-6">
            Our Services
          </h1>
          <p className="text-xl md:text-2xl text-wisteria-light/90">
            From concept to completion, we deliver excellence at every stage
          </p>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-20 bg-wisteria-dark/60">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-lg text-wisteria-light/80 text-center">
            At Meera Arora Design & Build, we offer a complete range of architectural services tailored to meet diverse project requirements. With 25 years of experience and 41+ successful projects, our team delivers solutions that balance creativity, functionality, and sustainability.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-gradient-to-b from-wisteria-dark/60 to-wisteria-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-wisteria-dark/60 backdrop-blur-sm border border-wisteria-primary/20 rounded-2xl p-8 hover:border-wisteria-primary/60 transition-all"
              >
                <div className="flex flex-col lg:flex-row gap-8">
                  <div className="flex-1">
                    <div className="bg-wisteria-primary/10 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                      <service.icon className="text-wisteria-primary" size={32} />
                    </div>
                    <h2 className="text-3xl md:text-4xl font-heading font-bold text-wisteria-primary mb-4">
                      {service.title}
                    </h2>
                    <p className="text-lg text-wisteria-light/80 mb-6">{service.description}</p>

                    <div className="mb-6">
                      <h3 className="text-xl font-heading font-bold text-wisteria-light mb-3">
                        What We Deliver
                      </h3>
                      <ul className="space-y-2">
                        {service.deliverables.map((item, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <CheckCircle2
                              className="text-wisteria-primary flex-shrink-0 mt-1"
                              size={20}
                            />
                            <span className="text-wisteria-light/70">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mb-6">
                      <h3 className="text-xl font-heading font-bold text-wisteria-light mb-2">
                        Ideal For
                      </h3>
                      <p className="text-wisteria-light/70">{service.idealFor}</p>
                    </div>

                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 text-wisteria-primary hover:text-wisteria-light transition-colors font-semibold"
                    >
                      Discuss Your {service.title} Project
                      <ArrowRight size={20} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-wisteria-dark/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-wisteria-primary mb-4">
              Our Process
            </h2>
            <p className="text-xl text-wisteria-light/80 max-w-3xl mx-auto">
              A proven methodology for successful project delivery
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {process.map((item, index) => (
              <div
                key={index}
                className="bg-wisteria-dark/60 backdrop-blur-sm border border-wisteria-primary/20 rounded-xl p-6 text-center hover:border-wisteria-primary/60 transition-all"
              >
                <div className="text-4xl font-heading font-bold text-wisteria-primary mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-heading font-bold text-wisteria-light mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-wisteria-light/70">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Approach Section */}
      <section className="py-20 bg-gradient-to-b from-wisteria-dark/80 to-wisteria-dark/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-wisteria-primary mb-4">
              Our Approach
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {approaches.map((approach, index) => (
              <div
                key={index}
                className="bg-wisteria-dark/60 backdrop-blur-sm border border-wisteria-primary/20 rounded-xl p-6 hover:border-wisteria-primary/60 transition-all"
              >
                <div className="bg-wisteria-primary/10 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                  <approach.icon className="text-wisteria-primary" size={24} />
                </div>
                <h3 className="text-2xl font-heading font-bold text-wisteria-light mb-3">
                  {approach.title}
                </h3>
                <p className="text-wisteria-light/70">{approach.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-wisteria-dark/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-wisteria-primary mb-4">
              Project Statistics
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-heading font-bold text-wisteria-primary mb-2">
                41+
              </div>
              <div className="text-lg text-wisteria-light/80">Total Projects</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-heading font-bold text-wisteria-primary mb-2">
                16
              </div>
              <div className="text-lg text-wisteria-light/80">Residential</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-heading font-bold text-wisteria-primary mb-2">
                12
              </div>
              <div className="text-lg text-wisteria-light/80">Commercial</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-heading font-bold text-wisteria-primary mb-2">
                112K+
              </div>
              <div className="text-lg text-wisteria-light/80">Total Area (sq.ft)</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-wisteria-dark/80 border-t border-wisteria-primary/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-wisteria-primary mb-6">
            Ready to Begin?
          </h2>
          <p className="text-xl text-wisteria-light/80 mb-8 max-w-2xl mx-auto">
            Tell us about your project and let's explore how we can help bring your vision to life.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-wisteria-primary hover:bg-wisteria-deep text-wisteria-dark px-8 py-4 rounded-full font-body font-semibold text-lg transition-all hover:scale-105 shadow-lg shadow-wisteria-primary/50"
          >
            Get a Free Consultation
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </main>
  );
}
