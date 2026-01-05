"use client";

import { BackgroundPaths } from "@/components/ui/background-paths";
import Link from "next/link";
import { Building2, Leaf, Briefcase, HeartPulse, Award, Users, CheckCircle } from "lucide-react";

export default function Home() {
  const services = [
    {
      icon: Building2,
      title: "Hospitality Design",
      description: "Create memorable hospitality experiences through architecture that delights guests and drives business.",
    },
    {
      icon: Leaf,
      title: "Sustainable Architecture",
      description: "Build responsibly with green design principles that reduce environmental impact while maximizing efficiency.",
    },
    {
      icon: Briefcase,
      title: "Commercial Spaces",
      description: "Create dynamic commercial environments that inspire productivity and reflect corporate values.",
    },
    {
      icon: HeartPulse,
      title: "Healthcare Architecture",
      description: "Professional healthcare architecture services delivered with expertise and attention to detail.",
    },
  ];

  const stats = [
    { label: "Years Experience", value: "14+" },
    { label: "Projects Completed", value: "82+" },
    { label: "Team Professionals", value: "8" },
    { label: "Industry Awards", value: "3" },
  ];

  const features = [
    "Proven track record with 82+ successful projects",
    "Recognized with 3 industry awards for design excellence",
    "8 dedicated professionals including 2 licensed architects",
    "Timeless architecture rooted in contextual sensitivity",
  ];

  return (
    <main className="min-h-screen">
      {/* Hero Section with Background Paths */}
      <section className="relative">
        <BackgroundPaths
          title="Defence Colony Urban Designers"
          subtitle="Shaping Spaces, Shaping Lives"
          buttonText="Start Your Project"
          buttonHref="/contact"
        />
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-slate-purple-800 font-sora mb-2">
                  {stat.value}
                </div>
                <div className="text-slate-purple-600 font-mulish">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gradient-to-br from-slate-purple-50 to-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-purple-800 mb-4 font-sora">
              What We Do
            </h2>
            <p className="text-xl text-slate-purple-600 font-mulish max-w-2xl mx-auto">
              Comprehensive architectural services tailored to your needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-slate-purple-100"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-slate-purple to-amethyst rounded-lg flex items-center justify-center mb-4">
                    <Icon className="text-white" size={24} />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-purple-800 mb-3 font-sora">
                    {service.title}
                  </h3>
                  <p className="text-slate-purple-600 font-mulish">{service.description}</p>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-block px-8 py-3 bg-slate-purple text-white rounded-lg font-mulish font-semibold hover:bg-slate-purple-700 transition-colors"
            >
              Explore All Services →
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-purple-800 mb-6 font-sora">
                Why Defence Colony Urban Designers?
              </h2>
              <p className="text-lg text-slate-purple-600 mb-8 font-mulish">
                With 14 years of architectural excellence in Connaught Place, we transform visions into iconic structures that inspire, function flawlessly, and stand the test of time.
              </p>
              <div className="space-y-4">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="text-amethyst mt-1 flex-shrink-0" size={20} />
                    <p className="text-slate-purple-700 font-mulish">{feature}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-slate-purple to-amethyst p-6 rounded-xl text-white">
                <Award size={32} className="mb-4" />
                <h3 className="text-2xl font-bold mb-2 font-sora">Award-Winning</h3>
                <p className="text-slate-purple-100 font-mulish">Design Excellence</p>
              </div>
              <div className="bg-gradient-to-br from-amethyst to-slate-purple-400 p-6 rounded-xl text-white mt-8">
                <Users size={32} className="mb-4" />
                <h3 className="text-2xl font-bold mb-2 font-sora">Expert Team</h3>
                <p className="text-slate-purple-100 font-mulish">8 Professionals</p>
              </div>
              <div className="bg-gradient-to-br from-slate-purple-400 to-slate-purple p-6 rounded-xl text-white -mt-8">
                <Building2 size={32} className="mb-4" />
                <h3 className="text-2xl font-bold mb-2 font-sora">82+ Projects</h3>
                <p className="text-slate-purple-100 font-mulish">Successfully Delivered</p>
              </div>
              <div className="bg-gradient-to-br from-amethyst-500 to-amethyst p-6 rounded-xl text-white">
                <Leaf size={32} className="mb-4" />
                <h3 className="text-2xl font-bold mb-2 font-sora">Sustainable</h3>
                <p className="text-slate-purple-100 font-mulish">Green Architecture</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-20 bg-gradient-to-br from-slate-purple-800 to-slate-purple-900 text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 font-sora">
              What Our Clients Say
            </h2>
            <blockquote className="text-xl md:text-2xl italic mb-6 font-mulish">
              "Working with Defence Colony Urban Designers was an exceptional experience. Their attention to detail and understanding of our vision resulted in a space that exceeded our expectations."
            </blockquote>
            <div className="text-slate-purple-200 font-mulish">
              <p className="font-semibold">Satisfied Client</p>
              <p>Residential Project, Connaught Place</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-slate-purple-50 to-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-purple-800 mb-4 font-sora">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl text-slate-purple-600 mb-8 font-mulish max-w-2xl mx-auto">
            Let's discuss your vision and bring it to life with exceptional architecture.
          </p>
          <Link
            href="/contact"
            className="inline-block px-8 py-4 bg-gradient-to-r from-slate-purple to-amethyst text-white rounded-lg font-mulish font-semibold text-lg hover:shadow-xl transition-all duration-300"
          >
            Schedule a Consultation →
          </Link>
        </div>
      </section>
    </main>
  );
}
