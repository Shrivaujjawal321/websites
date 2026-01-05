import Link from "next/link";
import { Building2, Heart, Home, CheckCircle2, ArrowRight } from "lucide-react";

export default function ServicesPage() {
  const services = [
    {
      icon: <Building2 className="w-16 h-16" />,
      title: "Commercial Spaces",
      description:
        "Professional commercial spaces services delivered with expertise, innovation, and attention to detail that defines Hauz Khas Architecture Studio.",
      features: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
        "Space planning and optimization",
        "Sustainable design solutions",
      ],
    },
    {
      icon: <Heart className="w-16 h-16" />,
      title: "Healthcare Architecture",
      description:
        "Professional healthcare architecture services delivered with expertise, innovation, and attention to detail that defines Hauz Khas Architecture Studio.",
      features: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
        "Patient-centered design approach",
        "Regulatory compliance expertise",
      ],
    },
    {
      icon: <Home className="w-16 h-16" />,
      title: "Interior Architecture",
      description:
        "Professional interior architecture services delivered with expertise, innovation, and attention to detail that defines Hauz Khas Architecture Studio.",
      features: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
        "Material selection and sourcing",
        "Custom furniture design",
      ],
    },
  ];

  const process = [
    {
      number: "01",
      title: "Consultation",
      description: "Initial meeting to understand your vision and requirements",
    },
    {
      number: "02",
      title: "Concept Design",
      description: "Developing initial design concepts and proposals",
    },
    {
      number: "03",
      title: "Development",
      description: "Refining designs with detailed plans and specifications",
    },
    {
      number: "04",
      title: "Execution",
      description: "Coordinating construction and ensuring quality delivery",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-midnight">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-light mb-6">
              Our Services
            </h1>
            <p className="text-xl md:text-2xl text-light-dark">
              Comprehensive architectural services tailored to meet your unique requirements
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-midnight-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {services.map((service, index) => (
              <div
                key={index}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="bg-midnight border border-midnight-light/20 rounded-lg p-8 hover:border-navy-light transition-all duration-300">
                    <div className="text-navy-light mb-6">{service.icon}</div>
                    <h2 className="text-3xl font-bold text-light mb-4">
                      {service.title}
                    </h2>
                    <p className="text-light-dark text-lg mb-6">
                      {service.description}
                    </p>
                  </div>
                </div>

                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <h3 className="text-xl font-semibold text-light mb-6">
                    What We Deliver
                  </h3>
                  <ul className="space-y-4">
                    {service.features.map((feature, featureIndex) => (
                      <li
                        key={featureIndex}
                        className="flex items-start gap-3 text-light-dark"
                      >
                        <CheckCircle2 className="w-6 h-6 text-navy-light flex-shrink-0 mt-1" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-midnight">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-light mb-4">
              Our Process
            </h2>
            <p className="text-light-dark text-lg max-w-2xl mx-auto">
              A structured approach to delivering exceptional architectural solutions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((step, index) => (
              <div key={index} className="relative">
                <div className="bg-midnight-dark border border-midnight-light/20 rounded-lg p-6 hover:border-navy-light transition-all duration-300 h-full">
                  <div className="text-5xl font-bold text-navy-light/20 mb-4">
                    {step.number}
                  </div>
                  <h3 className="text-xl font-semibold text-light mb-3">
                    {step.title}
                  </h3>
                  <p className="text-light-dark">{step.description}</p>
                </div>
                {index < process.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <ArrowRight className="w-8 h-8 text-navy-light/30" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-midnight-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-light mb-6">
            Start Your Project Today
          </h2>
          <p className="text-xl text-light-dark mb-8">
            Contact us to discuss your requirements and get a free consultation
          </p>
          <Link
            href="/contact"
            className="inline-block px-8 py-4 bg-navy hover:bg-navy-light transition-all duration-300 rounded-lg text-light font-jost font-medium shadow-lg"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </>
  );
}
