import { Metadata } from "next";
import { IconCloud } from "@/components/ui/icon-cloud";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, Building2, School, Hospital, Hotel, CheckCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Architectural Services | Hauz Khas Architects - Defence Colony",
  description: "Hauz Khas Architects offers Heritage Conservation, Educational Spaces, Healthcare Architecture services in Defence Colony. 16 years experience, 149+ projects. Free consultation available.",
  keywords: "heritage conservation, educational spaces, healthcare architecture, hospitality design, architecture services defence colony, hauz khas architects services",
};

export default function ServicesPage() {
  const services = [
    {
      icon: Building2,
      title: "Heritage Conservation",
      description: "Preserve architectural heritage while adapting historic structures for contemporary use and relevance.",
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Technical drawings and specifications",
        "Project coordination and supervision",
        "Post-completion support",
      ],
      idealFor: "Property owners of historic buildings and conservation bodies",
    },
    {
      icon: School,
      title: "Educational Spaces",
      description: "Professional educational spaces services delivered with expertise, innovation, and attention to detail that defines Hauz Khas Architects.",
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Technical drawings and specifications",
        "Project coordination and supervision",
        "Post-completion support",
      ],
      idealFor: "Clients seeking professional educational spaces solutions",
    },
    {
      icon: Hospital,
      title: "Healthcare Architecture",
      description: "Professional healthcare architecture services delivered with expertise, innovation, and attention to detail that defines Hauz Khas Architects.",
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Technical drawings and specifications",
        "Project coordination and supervision",
        "Post-completion support",
      ],
      idealFor: "Clients seeking professional healthcare architecture solutions",
    },
    {
      icon: Hotel,
      title: "Hospitality Design",
      description: "Create memorable hospitality experiences through architecture that delights guests and drives business.",
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Technical drawings and specifications",
        "Project coordination and supervision",
        "Post-completion support",
      ],
      idealFor: "Clients seeking professional hospitality design solutions",
    },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-tangerine-400 to-tangerine-500 text-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
            Comprehensive Architectural Services
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
            From concept to completion, we deliver excellence at every stage
          </p>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <p className="text-lg text-dark/80 leading-relaxed">
              At Hauz Khas Architects, we offer a complete range of architectural services tailored to meet diverse project requirements. With 16 years of experience and 149+ successful projects, our team delivers solutions that balance creativity, functionality, and sustainability.
            </p>
          </div>
        </div>
      </section>

      {/* Icon Cloud Section - Expertise Showcase */}
      <section className="py-20 bg-accent">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-dark mb-8 text-center">
            Our Expertise
          </h2>
          <p className="text-xl text-dark/60 text-center mb-12 max-w-2xl mx-auto">
            Comprehensive architectural capabilities across diverse project types
          </p>
          <IconCloud className="mx-auto" />
        </div>
      </section>

      {/* Detailed Services */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="space-y-24">
            {services.map((service, index) => (
              <div
                key={index}
                className={`flex flex-col ${
                  index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                } gap-12 items-center`}
              >
                <div className="flex-1">
                  <div className="w-20 h-20 bg-tangerine-100 rounded-full flex items-center justify-center mb-6">
                    <service.icon className="w-10 h-10 text-tangerine-500" />
                  </div>
                  <h3 className="text-3xl md:text-4xl font-bold text-dark mb-4">
                    {service.title}
                  </h3>
                  <p className="text-lg text-dark/80 leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <Link href="/contact">
                    <Button className="bg-tangerine-400 hover:bg-tangerine-500">
                      Discuss Your {service.title} Project
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </Link>
                </div>
                <div className="flex-1 bg-accent p-8 rounded-lg">
                  <h4 className="text-2xl font-bold text-dark mb-4">
                    What We Deliver
                  </h4>
                  <ul className="space-y-3 mb-8">
                    {service.deliverables.map((item, i) => (
                      <li key={i} className="flex items-start space-x-3">
                        <CheckCircle className="w-5 h-5 text-tangerine-400 flex-shrink-0 mt-0.5" />
                        <span className="text-dark/80">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="border-t border-dark/10 pt-6">
                    <h5 className="font-bold text-dark mb-2">Ideal For</h5>
                    <p className="text-dark/70">{service.idealFor}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="py-20 bg-dark text-white">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center">
            Our Process
          </h2>
          <div className="grid md:grid-cols-5 gap-8 max-w-6xl mx-auto">
            {[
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
            ].map((phase, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-tangerine-400 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-white">{phase.step}</span>
                </div>
                <h3 className="text-xl font-bold mb-2">{phase.title}</h3>
                <p className="text-white/70 text-sm">{phase.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-20 bg-accent">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-dark mb-16 text-center">
            Our Approach
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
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
              <div key={index} className="bg-white p-8 rounded-lg shadow-lg">
                <h3 className="text-xl font-bold text-dark mb-4">{approach.title}</h3>
                <p className="text-dark/70 leading-relaxed">{approach.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Statistics */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-dark mb-16 text-center">
            Project Statistics
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 max-w-5xl mx-auto">
            {[
              { label: "Total Projects", value: "149+" },
              { label: "Residential", value: "59" },
              { label: "Commercial", value: "44" },
              { label: "Institutional", value: "29" },
              { label: "Total Area", value: "489,494 sq.ft" },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <h3 className="text-3xl md:text-4xl font-bold text-tangerine-500 mb-2">
                  {stat.value}
                </h3>
                <p className="text-dark/60">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-tangerine-400 to-tangerine-500 text-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Begin?</h2>
          <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
            Tell us about your project and let's explore how we can help bring your vision to life.
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-white text-tangerine-500 hover:bg-white/90 text-lg px-8 py-6">
              Get a Free Consultation
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
