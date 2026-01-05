"use client";

import { Vortex } from "@/components/ui/vortex";
import Link from "next/link";
import { ArrowRight, Building2, Heart, Home } from "lucide-react";

export default function HomePage() {
  const services = [
    {
      icon: <Building2 className="w-12 h-12" />,
      title: "Commercial Spaces",
      description: "Expert commercial spaces solutions for your project",
    },
    {
      icon: <Heart className="w-12 h-12" />,
      title: "Healthcare Architecture",
      description: "Expert healthcare architecture solutions for your project",
    },
    {
      icon: <Home className="w-12 h-12" />,
      title: "Interior Architecture",
      description: "Expert interior architecture solutions for your project",
    },
  ];

  const stats = [
    { value: "125+", label: "Completed Projects" },
    { value: "13", label: "Years Experience" },
    { value: "6", label: "Team Members" },
    { value: "95%", label: "Client Satisfaction" },
  ];

  return (
    <>
      {/* Hero Section with Vortex */}
      <section className="relative h-screen w-full overflow-hidden">
        <Vortex
          backgroundColor="#191970"
          rangeY={800}
          particleCount={500}
          baseHue={240}
          className="flex items-center flex-col justify-center px-4 md:px-10 py-4 w-full h-full"
        >
          <div className="max-w-4xl mx-auto text-center pt-20">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-light mb-6 leading-tight">
              Hauz Khas Architecture Studio
            </h1>
            <p className="text-lg md:text-xl lg:text-2xl text-light-dark mb-8 max-w-2xl mx-auto">
              Transforming Spaces with Industrial Chic Design
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/portfolio"
                className="px-8 py-4 bg-navy hover:bg-navy-light transition-all duration-300 rounded-lg text-light font-jost font-medium shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                View Projects
              </Link>
              <Link
                href="/contact"
                className="px-8 py-4 border-2 border-light text-light hover:bg-light hover:text-midnight transition-all duration-300 rounded-lg font-jost font-medium"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </Vortex>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-midnight-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-light mb-4">
              Our Services
            </h2>
            <p className="text-light-dark text-lg max-w-2xl mx-auto">
              Comprehensive architectural solutions tailored to your vision
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="group bg-midnight border border-midnight-light/20 rounded-lg p-8 hover:border-navy-light transition-all duration-300 hover:shadow-xl hover:shadow-navy/20 transform hover:-translate-y-2"
              >
                <div className="text-navy-light group-hover:text-light transition-colors mb-4">
                  {service.icon}
                </div>
                <h3 className="text-xl font-semibold text-light mb-3">
                  {service.title}
                </h3>
                <p className="text-light-dark">{service.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-6 py-3 border-2 border-navy-light text-light hover:bg-navy-light transition-all duration-300 rounded-lg font-jost font-medium"
            >
              View All Services
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-light mb-2">
                  {stat.value}
                </div>
                <div className="text-light-dark font-jost">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-midnight-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-light mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-lg md:text-xl text-light-dark mb-8 max-w-2xl mx-auto">
            Let&apos;s collaborate to bring your architectural vision to life. Contact us today for a free consultation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="px-8 py-4 bg-navy hover:bg-navy-light transition-all duration-300 rounded-lg text-light font-jost font-medium shadow-lg"
            >
              Schedule Consultation
            </Link>
            <a
              href="tel:+911194282031"
              className="px-8 py-4 border-2 border-light text-light hover:bg-light hover:text-midnight transition-all duration-300 rounded-lg font-jost font-medium"
            >
              Call Now
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
