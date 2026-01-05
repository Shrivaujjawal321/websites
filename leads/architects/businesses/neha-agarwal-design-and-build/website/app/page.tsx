"use client";

import { Vortex } from "@/components/ui/vortex";
import { Boxes } from "@/components/ui/background-boxes";
import Link from "next/link";
import { ArrowRight, Award, Users, Briefcase, CheckCircle2 } from "lucide-react";

export default function Home() {
  return (
    <>
      {/* Hero Section with Vortex */}
      <section className="relative h-screen w-full overflow-hidden">
        <Vortex
          backgroundColor="#1a1508"
          rangeY={800}
          particleCount={500}
          baseHue={35}
          className="flex items-center flex-col justify-center px-4 md:px-10 py-4 w-full h-full"
        >
          <div className="max-w-4xl mx-auto text-center pt-20">
            <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl text-marigold mb-6">
              Neha Agarwal Design & Build
            </h1>
            <p className="font-heading text-2xl md:text-3xl text-saffron mb-6">
              Modern Design, Timeless Value
            </p>
            <p className="font-body text-lg md:text-xl text-neutral-200 mb-8 max-w-3xl mx-auto">
              With 20 years of architectural excellence in Model Town, we
              transform visions into iconic structures. Specializing in Interior
              Architecture, Heritage Conservation, and Hospitality Design, we
              create spaces that inspire, function flawlessly, and stand the
              test of time.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="px-8 py-4 bg-marigold hover:bg-marigold-600 transition duration-200 rounded-lg text-dark font-semibold shadow-lg inline-flex items-center gap-2"
              >
                Start Your Project
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href="/portfolio"
                className="px-8 py-4 border-2 border-marigold text-marigold hover:bg-marigold/10 transition duration-200 rounded-lg font-semibold"
              >
                View Portfolio
              </Link>
            </div>
          </div>
        </Vortex>
      </section>

      {/* Services Section with Background Boxes */}
      <section className="relative w-full overflow-hidden bg-dark-900 py-20">
        <div className="absolute inset-0 w-full h-full bg-dark-900 z-20 [mask-image:radial-gradient(transparent,white)] pointer-events-none" />
        <Boxes />
        <div className="relative z-30 max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl md:text-5xl text-marigold mb-4">
              What We Do
            </h2>
            <p className="font-body text-lg text-neutral-300 max-w-2xl mx-auto">
              Comprehensive architectural services tailored to your needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Interior Architecture",
                description:
                  "Professional interior architecture services delivered with expertise and attention to detail.",
              },
              {
                title: "Heritage Conservation",
                description:
                  "Preserve architectural heritage while adapting historic structures for contemporary use and relevance.",
              },
              {
                title: "Hospitality Design",
                description:
                  "Create memorable hospitality experiences through architecture that delights guests and drives business.",
              },
              {
                title: "Commercial Spaces",
                description:
                  "Create dynamic commercial environments that inspire productivity and reflect corporate values.",
              },
            ].map((service, index) => (
              <div
                key={index}
                className="bg-dark/80 backdrop-blur-sm border border-marigold/20 rounded-lg p-6 hover:border-marigold/50 transition-all duration-300"
              >
                <h3 className="font-heading text-xl text-saffron mb-3">
                  {service.title}
                </h3>
                <p className="font-body text-neutral-300 text-sm mb-4">
                  {service.description}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-6 py-3 bg-marigold hover:bg-marigold-600 transition duration-200 rounded-lg text-dark font-semibold"
            >
              Explore All Services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-dark">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl md:text-5xl text-marigold mb-4">
              Why Neha Agarwal Design & Build?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Award,
                title: "20+ Years Experience",
                description:
                  "Proven track record with 124+ successful projects across Model Town and beyond.",
              },
              {
                icon: Award,
                title: "Award-Winning Design",
                description:
                  "Recognized with 5 industry awards for design excellence and innovation.",
              },
              {
                icon: Users,
                title: "Expert Team",
                description:
                  "6 dedicated professionals including 3 licensed architects working on your project.",
              },
              {
                icon: CheckCircle2,
                title: "Client-Centric Approach",
                description:
                  "Creating spaces that blend functionality with aesthetic appeal.",
              },
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="text-center"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-marigold/10 rounded-full mb-4">
                    <Icon className="h-8 w-8 text-marigold" />
                  </div>
                  <h3 className="font-heading text-xl text-saffron mb-3">
                    {item.title}
                  </h3>
                  <p className="font-body text-neutral-300 text-sm">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-20 bg-dark-900">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl md:text-4xl text-marigold mb-12">
            What Our Clients Say
          </h2>
          <blockquote className="text-xl md:text-2xl font-body text-neutral-200 italic mb-8">
            &quot;Working with Neha Agarwal Design & Build was an exceptional
            experience. Their attention to detail and understanding of our
            vision resulted in a space that exceeded our expectations.&quot;
          </blockquote>
          <div className="font-body text-marigold">
            <p className="font-semibold">Satisfied Client</p>
            <p className="text-sm text-neutral-400">
              Residential Project, Model Town
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-marigold via-saffron to-marigold">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl md:text-5xl text-dark mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="font-body text-lg text-dark-800 mb-8">
            Let&apos;s discuss your vision and bring it to life with exceptional
            architecture.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-dark hover:bg-dark-800 transition duration-200 rounded-lg text-marigold font-semibold shadow-xl"
          >
            Schedule a Consultation
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>
    </>
  );
}
