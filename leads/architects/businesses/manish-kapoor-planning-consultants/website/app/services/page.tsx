import Link from "next/link";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";
import { ArrowRight, CheckCircle, Lightbulb, Users, Settings, Award } from "lucide-react";

export default function ServicesPage() {
  const services = [
    {
      title: "Healthcare Architecture",
      description: "Professional healthcare architecture services delivered with expertise, innovation, and attention to detail that defines Manish Kapoor Planning Consultants.",
      icon: "🏥",
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Technical drawings and specifications",
        "Project coordination and supervision",
        "Post-completion support",
      ],
      process: [
        { step: "Consultation", desc: "Understand your requirements, budget, and timeline" },
        { step: "Concept Development", desc: "Create initial designs and options" },
        { step: "Design Development", desc: "Refine selected concept with details" },
        { step: "Documentation", desc: "Prepare construction drawings and specs" },
        { step: "Execution Support", desc: "Coordinate with contractors and supervise" },
      ],
      idealFor: "Clients seeking professional healthcare architecture solutions",
    },
    {
      title: "Hospitality Design",
      description: "Create memorable hospitality experiences through architecture that delights guests and drives business.",
      icon: "🏨",
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Technical drawings and specifications",
        "Project coordination and supervision",
        "Post-completion support",
      ],
      process: [
        { step: "Consultation", desc: "Understand your requirements, budget, and timeline" },
        { step: "Concept Development", desc: "Create initial designs and options" },
        { step: "Design Development", desc: "Refine selected concept with details" },
        { step: "Documentation", desc: "Prepare construction drawings and specs" },
        { step: "Execution Support", desc: "Coordinate with contractors and supervise" },
      ],
      idealFor: "Clients seeking professional hospitality design solutions",
    },
  ];

  const approach = [
    {
      icon: Users,
      title: "Client-Centric Design",
      description: "Every project begins with listening. We invest time understanding your needs, preferences, and constraints to deliver solutions that truly work for you.",
    },
    {
      icon: Award,
      title: "Technical Excellence",
      description: "Our team combines creative vision with technical rigor, ensuring designs that are both inspiring and buildable within budget and timeline.",
    },
    {
      icon: Lightbulb,
      title: "Collaborative Process",
      description: "We believe in transparent communication and collaborative decision-making throughout the project lifecycle.",
    },
    {
      icon: Settings,
      title: "Quality Assurance",
      description: "Rigorous quality checks at every stage ensure the final outcome matches our exacting standards and your expectations.",
    },
  ];

  const stats = [
    { label: "Total Projects", value: "30+" },
    { label: "Residential", value: "12" },
    { label: "Commercial", value: "9" },
    { label: "Institutional", value: "6" },
    { label: "Total Area", value: "129,620 sq.ft" },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section with Animated Grid */}
      <section className="relative py-32 px-4 bg-gradient-to-br from-cerulean-600 to-cerulean-800 overflow-hidden">
        <AnimatedGridPattern
          numSquares={40}
          maxOpacity={0.3}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(500px_circle_at_center,white,transparent)]",
            "inset-x-0 inset-y-[-30%] h-[200%] skew-y-12 text-white",
          )}
        />
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <h1 className="font-arvo text-5xl md:text-6xl font-bold text-white mb-6">
            Comprehensive Architectural Services
          </h1>
          <p className="font-lato text-xl text-cerulean-50 max-w-3xl mx-auto">
            From concept to completion, we deliver excellence at every stage
          </p>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <p className="font-lato text-lg text-gray-700 leading-relaxed max-w-4xl">
              At Manish Kapoor Planning Consultants, we offer a complete range of architectural services tailored to meet diverse project requirements. With 18 years of experience and 30+ successful projects, our team delivers solutions that balance creativity, functionality, and sustainability.
            </p>
          </div>

          {/* Services Detail */}
          <div className="space-y-20">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-cerulean-50 to-white rounded-3xl shadow-2xl overflow-hidden"
              >
                <div className="p-10 md:p-16">
                  <div className="flex items-center gap-4 mb-6">
                    <span className="text-6xl">{service.icon}</span>
                    <h2 className="font-arvo text-4xl md:text-5xl font-bold text-gray-900">
                      {service.title}
                    </h2>
                  </div>
                  <p className="font-lato text-xl text-gray-700 mb-10 leading-relaxed">
                    {service.description}
                  </p>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
                    {/* What We Deliver */}
                    <div>
                      <h3 className="font-arvo text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                        <CheckCircle className="h-6 w-6 text-cerulean-600" />
                        What We Deliver
                      </h3>
                      <ul className="space-y-4">
                        {service.deliverables.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <CheckCircle className="h-5 w-5 text-cerulean-600 mt-1 flex-shrink-0" />
                            <span className="font-lato text-gray-700">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Our Process */}
                    <div>
                      <h3 className="font-arvo text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                        <Settings className="h-6 w-6 text-cerulean-600" />
                        Our Process
                      </h3>
                      <ol className="space-y-4">
                        {service.process.map((step, idx) => (
                          <li key={idx} className="flex gap-4">
                            <span className="flex-shrink-0 w-8 h-8 bg-cerulean-600 text-white rounded-full flex items-center justify-center font-bold">
                              {idx + 1}
                            </span>
                            <div>
                              <h4 className="font-arvo font-bold text-gray-900 mb-1">
                                {step.step}
                              </h4>
                              <p className="font-lato text-sm text-gray-600">
                                {step.desc}
                              </p>
                            </div>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>

                  <div className="bg-white p-6 rounded-xl border-2 border-cerulean-200">
                    <h4 className="font-arvo text-lg font-bold text-gray-900 mb-2">
                      Ideal For
                    </h4>
                    <p className="font-lato text-gray-700">{service.idealFor}</p>
                  </div>

                  <div className="mt-8">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 px-8 py-4 bg-cerulean-600 text-white font-lato font-bold rounded-lg hover:bg-cerulean-700 transition-all duration-200 shadow-lg hover:shadow-xl"
                    >
                      Discuss Your {service.title} Project
                      <ArrowRight className="h-5 w-5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-arvo text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our Approach
            </h2>
            <p className="font-lato text-lg text-gray-600 max-w-2xl mx-auto">
              How we deliver exceptional architectural solutions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {approach.map((item, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <item.icon className="h-12 w-12 text-cerulean-600 mb-4" />
                <h3 className="font-arvo text-2xl font-bold text-gray-900 mb-3">
                  {item.title}
                </h3>
                <p className="font-lato text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Statistics */}
      <section className="py-20 px-4 bg-cerulean-600">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-arvo text-4xl md:text-5xl font-bold text-white mb-4">
              Project Statistics
            </h2>
            <p className="font-lato text-xl text-cerulean-50">
              Proven track record of success
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-md p-6 rounded-xl text-center border border-white/20 hover:bg-white/20 transition-all duration-300"
              >
                <div className="font-arvo text-4xl font-bold text-white mb-2">
                  {stat.value}
                </div>
                <div className="font-lato text-cerulean-50 text-sm">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-cerulean-700 to-cerulean-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-arvo text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Begin?
          </h2>
          <p className="font-lato text-xl text-cerulean-50 mb-8">
            Tell us about your project and let&apos;s explore how we can help bring your vision to life.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-10 py-5 bg-white text-cerulean-600 font-lato font-bold text-lg rounded-lg hover:bg-cerulean-50 transition-all duration-200 shadow-2xl hover:scale-105"
          >
            Get a Free Consultation
            <ArrowRight className="h-6 w-6" />
          </Link>
        </div>
      </section>
    </div>
  );
}
