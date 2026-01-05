"use client";

import Link from "next/link";
import { Vortex } from "@/components/ui/vortex";
import { ArrowRight, Award, Users, Briefcase, CheckCircle2 } from "lucide-react";

export default function HomePage() {
  return (
    <>
      {/* Hero Section with Vortex */}
      <section className="relative h-screen w-full overflow-hidden">
        <Vortex
          backgroundColor="#f5f0fa"
          rangeY={800}
          particleCount={500}
          baseHue={270}
          className="flex items-center flex-col justify-center px-4 md:px-10 py-4 w-full h-full"
        >
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h1 className="text-5xl md:text-7xl font-heading font-bold text-lavender-900 leading-tight">
              Green Park Urban Designers
            </h1>
            <p className="text-xl md:text-2xl font-heading text-lavender-700 max-w-2xl mx-auto">
              Designing Spaces That Inspire
            </p>
            <p className="text-base md:text-lg font-body text-lavender-600 max-w-3xl mx-auto leading-relaxed">
              With 13 years of architectural excellence in Mayur Vihar, we transform visions into iconic structures. Specializing in Urban Planning, Educational Spaces, and Interior Architecture, we create spaces that inspire, function flawlessly, and stand the test of time.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link
                href="/contact"
                className="group px-8 py-4 bg-gradient-to-r from-lavender-600 to-violet text-white font-body font-semibold rounded-lg hover:shadow-2xl hover:scale-105 transition-all duration-200 flex items-center gap-2"
              >
                Start Your Project
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
              </Link>
              <Link
                href="/portfolio"
                className="px-8 py-4 bg-white/80 backdrop-blur-sm text-lavender-900 font-body font-semibold rounded-lg hover:bg-white hover:shadow-xl transition-all duration-200 border-2 border-lavender-300"
              >
                View Portfolio
              </Link>
            </div>
          </div>
        </Vortex>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-heading font-bold text-lavender-600 mb-2">13+</div>
              <div className="text-sm md:text-base font-body text-lavender-700">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-heading font-bold text-lavender-600 mb-2">114+</div>
              <div className="text-sm md:text-base font-body text-lavender-700">Projects Completed</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-heading font-bold text-lavender-600 mb-2">3</div>
              <div className="text-sm md:text-base font-body text-lavender-700">Awards Won</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-heading font-bold text-lavender-600 mb-2">4</div>
              <div className="text-sm md:text-base font-body text-lavender-700">Team Members</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-gradient-to-br from-lavender-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-lavender-900 mb-4">
              What We Do
            </h2>
            <p className="text-lg text-lavender-600 max-w-2xl mx-auto font-body">
              Comprehensive architectural services tailored to your needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Urban Planning",
                description: "Shape communities through strategic urban design that promotes livability, connectivity, and sustainable growth.",
              },
              {
                title: "Educational Spaces",
                description: "Professional educational spaces services delivered with expertise and attention to detail.",
              },
              {
                title: "Interior Architecture",
                description: "Professional interior architecture services delivered with expertise and attention to detail.",
              },
              {
                title: "Hospitality Design",
                description: "Create memorable hospitality experiences through architecture that delights guests and drives business.",
              },
            ].map((service, index) => (
              <div
                key={index}
                className="group p-8 bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-lavender-200 hover:border-lavender-400"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-lavender-600 to-violet rounded-lg mb-6 flex items-center justify-center">
                  <Briefcase className="text-white" size={28} />
                </div>
                <h3 className="text-xl font-heading font-bold text-lavender-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-lavender-600 font-body leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-violet font-body font-semibold hover:gap-3 transition-all duration-200"
            >
              Explore All Services
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-lavender-900 mb-4">
              Why Green Park Urban Designers?
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                icon: Award,
                title: "13+ Years Experience",
                description: "Proven track record with 114+ successful projects across Mayur Vihar and beyond.",
              },
              {
                icon: Award,
                title: "Award-Winning Design",
                description: "Recognized with 3 industry awards for design excellence and innovation.",
              },
              {
                icon: Users,
                title: "Expert Team",
                description: "4 dedicated professionals including 2 licensed architects working on your project.",
              },
              {
                icon: CheckCircle2,
                title: "Client-Centric Approach",
                description: "Creating spaces that blend functionality with aesthetic appeal.",
              },
            ].map((item, index) => (
              <div key={index} className="flex gap-6 p-6 rounded-xl hover:bg-lavender-50 transition-colors duration-300">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-gradient-to-br from-lavender-600 to-violet rounded-lg flex items-center justify-center">
                    <item.icon className="text-white" size={24} />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-heading font-bold text-lavender-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-lavender-600 font-body leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-20 bg-gradient-to-br from-lavender-600 to-violet text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-8">
            <div className="text-6xl mb-6">"</div>
            <p className="text-xl md:text-2xl font-heading leading-relaxed mb-8">
              Working with Green Park Urban Designers was an exceptional experience. Their attention to detail and understanding of our vision resulted in a space that exceeded our expectations.
            </p>
            <div className="space-y-1">
              <div className="font-body font-semibold text-lg">Satisfied Client</div>
              <div className="text-lavender-200 font-body">Residential Project, Mayur Vihar</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-lavender-900 mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-lg text-lavender-600 mb-8 font-body max-w-2xl mx-auto">
            Let's discuss your vision and bring it to life with exceptional architecture.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-lavender-600 to-violet text-white font-body font-semibold rounded-lg hover:shadow-2xl hover:scale-105 transition-all duration-200"
          >
            Schedule a Consultation
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </>
  );
}
