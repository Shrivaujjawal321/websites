"use client";

import Link from "next/link";
import Image from "next/image";
import { Boxes } from "@/components/ui/background-boxes";
import { ArrowRight, Award, Users, Building2, CheckCircle2 } from "lucide-react";

export default function Home() {
  return (
    <>
      {/* Hero Section with Background Boxes */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-dark pt-20">
        <div className="absolute inset-0 w-full h-full bg-dark z-20 [mask-image:radial-gradient(transparent,white)] pointer-events-none" />
        <Boxes />

        <div className="relative z-30 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-aleo text-5xl md:text-7xl font-bold text-white mb-6">
            Karan Verma Building Designers
          </h1>
          <p className="font-mukta text-xl md:text-2xl text-gray-300 mb-4">
            Your Vision, Our Expertise
          </p>
          <p className="font-mukta text-lg text-gray-400 max-w-3xl mx-auto mb-10 leading-relaxed">
            With 9 years of architectural excellence in Shahdara, we transform visions into iconic structures.
            Specializing in Healthcare Architecture and Urban Planning, we create spaces that inspire, function flawlessly,
            and stand the test of time.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact/"
              className="inline-flex items-center justify-center bg-vermillion hover:bg-vermillion-600 text-white px-8 py-4 rounded-md font-mukta font-semibold transition-all transform hover:scale-105 shadow-lg"
            >
              Start Your Project
              <ArrowRight className="ml-2" size={20} />
            </Link>
            <Link
              href="/portfolio/"
              className="inline-flex items-center justify-center border-2 border-white hover:bg-white hover:text-dark text-white px-8 py-4 rounded-md font-mukta font-semibold transition-all"
            >
              View Portfolio
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-vermillion">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="font-aleo text-5xl font-bold text-white mb-2">9+</div>
              <div className="font-mukta text-white/90">Years Experience</div>
            </div>
            <div>
              <div className="font-aleo text-5xl font-bold text-white mb-2">87+</div>
              <div className="font-mukta text-white/90">Projects Completed</div>
            </div>
            <div>
              <div className="font-aleo text-5xl font-bold text-white mb-2">2</div>
              <div className="font-mukta text-white/90">Industry Awards</div>
            </div>
            <div>
              <div className="font-aleo text-5xl font-bold text-white mb-2">384K</div>
              <div className="font-mukta text-white/90">Sq.Ft Designed</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-aleo text-4xl md:text-5xl font-bold text-dark mb-4">
              What We Do
            </h2>
            <p className="font-mukta text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive architectural services tailored to your needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Healthcare Architecture */}
            <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow border-t-4 border-vermillion">
              <Building2 className="text-vermillion mb-4" size={40} />
              <h3 className="font-aleo text-2xl font-bold text-dark mb-4">
                Healthcare Architecture
              </h3>
              <p className="font-mukta text-gray-600 mb-6 leading-relaxed">
                Professional healthcare architecture services delivered with expertise and attention to detail.
              </p>
              <Link
                href="/services/"
                className="inline-flex items-center text-vermillion hover:text-vermillion-600 font-mukta font-semibold"
              >
                Learn More
                <ArrowRight className="ml-2" size={18} />
              </Link>
            </div>

            {/* Urban Planning */}
            <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow border-t-4 border-tomato">
              <Building2 className="text-tomato mb-4" size={40} />
              <h3 className="font-aleo text-2xl font-bold text-dark mb-4">
                Urban Planning
              </h3>
              <p className="font-mukta text-gray-600 mb-6 leading-relaxed">
                Shape communities through strategic urban design that promotes livability, connectivity, and sustainable growth.
              </p>
              <Link
                href="/services/"
                className="inline-flex items-center text-tomato hover:text-tomato-600 font-mukta font-semibold"
              >
                Learn More
                <ArrowRight className="ml-2" size={18} />
              </Link>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services/"
              className="inline-flex items-center bg-dark hover:bg-dark-800 text-white px-8 py-3 rounded-md font-mukta font-semibold transition-colors"
            >
              Explore All Services
              <ArrowRight className="ml-2" size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-aleo text-4xl md:text-5xl font-bold text-dark mb-4">
              Why Karan Verma Building Designers?
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-vermillion/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="text-vermillion" size={32} />
              </div>
              <h3 className="font-aleo text-xl font-bold text-dark mb-2">
                9+ Years Experience
              </h3>
              <p className="font-mukta text-gray-600 text-sm">
                Proven track record with 87+ successful projects across Shahdara and beyond.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-vermillion/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="text-vermillion" size={32} />
              </div>
              <h3 className="font-aleo text-xl font-bold text-dark mb-2">
                Award-Winning Design
              </h3>
              <p className="font-mukta text-gray-600 text-sm">
                Recognized with 2 industry awards for design excellence and innovation.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-vermillion/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="text-vermillion" size={32} />
              </div>
              <h3 className="font-aleo text-xl font-bold text-dark mb-2">
                Expert Team
              </h3>
              <p className="font-mukta text-gray-600 text-sm">
                3 dedicated professionals including 3 licensed architects working on your project.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-vermillion/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Building2 className="text-vermillion" size={32} />
              </div>
              <h3 className="font-aleo text-xl font-bold text-dark mb-2">
                Client-Centric Approach
              </h3>
              <p className="font-mukta text-gray-600 text-sm">
                Sustainable design that respects environment and culture.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-24 bg-dark text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-aleo text-3xl md:text-4xl font-bold mb-8">
            What Our Clients Say
          </h2>
          <blockquote className="font-mukta text-xl md:text-2xl text-gray-300 italic mb-8 leading-relaxed">
            "Working with Karan Verma Building Designers was an exceptional experience.
            Their attention to detail and understanding of our vision resulted in a space that exceeded our expectations."
          </blockquote>
          <div>
            <p className="font-aleo text-lg font-semibold">Satisfied Client</p>
            <p className="font-mukta text-gray-400">Residential Project, Shahdara</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-vermillion to-tomato text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-aleo text-4xl md:text-5xl font-bold mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="font-mukta text-xl mb-10 text-white/90">
            Let's discuss your vision and bring it to life with exceptional architecture.
          </p>
          <Link
            href="/contact/"
            className="inline-flex items-center bg-white text-vermillion hover:bg-gray-100 px-10 py-4 rounded-md font-mukta font-bold text-lg transition-all transform hover:scale-105 shadow-xl"
          >
            Schedule a Consultation
            <ArrowRight className="ml-2" size={24} />
          </Link>
        </div>
      </section>
    </>
  );
}
