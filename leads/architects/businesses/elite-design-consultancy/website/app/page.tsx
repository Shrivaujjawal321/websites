"use client";

import Link from "next/link";
import { Vortex } from "@/components/ui/vortex";
import { IconCloud } from "@/components/ui/interactive-icon-cloud";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { Building2, Users, Award, TrendingUp, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const architectureIcons = [
  "autocad",
  "sketch",
  "figma",
  "adobephotoshop",
  "adobeillustrator",
  "blender",
  "unity",
  "unrealengine",
  "threedotjs",
  "revit",
  "archlinux",
  "sketchup",
];

export default function Home() {
  return (
    <div className="pt-20">
      {/* Hero Section with Vortex */}
      <section className="relative h-[90vh] w-full overflow-hidden">
        <Vortex
          backgroundColor="#0a0a0a"
          rangeY={800}
          particleCount={500}
          baseHue={158}
          className="flex items-center flex-col justify-center px-4 md:px-10 py-4 w-full h-full"
        >
          <h1 className="text-white text-4xl md:text-6xl lg:text-7xl font-bold text-center mb-6 font-quicksand">
            Elite Design Consultancy
          </h1>
          <p className="text-white/90 text-lg md:text-2xl max-w-3xl text-center mb-8 font-hind">
            Excellence In Every Blueprint - Transforming visions into iconic structures for over 23 years
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <Link
              href="/contact"
              className="px-8 py-3 bg-jade-600 hover:bg-jade-700 transition duration-200 rounded-lg text-white shadow-lg font-hind font-medium text-lg"
            >
              Start Your Project
            </Link>
            <Link
              href="/portfolio"
              className="px-8 py-3 text-white border-2 border-white/30 hover:border-white/60 rounded-lg transition duration-200 font-hind font-medium text-lg"
            >
              View Portfolio
            </Link>
          </div>
        </Vortex>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-br from-jade-600 to-jade-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <TrendingUp size={48} className="text-jade-200" />
              </div>
              <h3 className="text-5xl font-bold mb-2 font-quicksand">23+</h3>
              <p className="text-jade-100 font-hind">Years Experience</p>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <Building2 size={48} className="text-jade-200" />
              </div>
              <h3 className="text-5xl font-bold mb-2 font-quicksand">46+</h3>
              <p className="text-jade-100 font-hind">Projects Completed</p>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <Users size={48} className="text-jade-200" />
              </div>
              <h3 className="text-5xl font-bold mb-2 font-quicksand">10</h3>
              <p className="text-jade-100 font-hind">Expert Professionals</p>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <Award size={48} className="text-jade-200" />
              </div>
              <h3 className="text-5xl font-bold mb-2 font-quicksand">478k</h3>
              <p className="text-jade-100 font-hind">Sq.ft Designed</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section with Icon Cloud */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 font-quicksand">
              What We Do
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto font-hind">
              Comprehensive architectural services tailored to your needs
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="bg-seafoam-light p-8 rounded-2xl border-2 border-jade-200 hover:border-jade-400 transition-colors duration-300">
                <h3 className="text-2xl font-bold text-gray-900 mb-3 font-quicksand">
                  Heritage Conservation
                </h3>
                <p className="text-gray-700 mb-4 font-hind leading-relaxed">
                  Preserve architectural heritage while adapting historic structures for contemporary use and relevance.
                </p>
                <ul className="space-y-2 font-hind text-gray-600">
                  <li className="flex items-start">
                    <ArrowRight className="mr-2 mt-1 text-jade-600 flex-shrink-0" size={18} />
                    <span>Comprehensive design documentation</span>
                  </li>
                  <li className="flex items-start">
                    <ArrowRight className="mr-2 mt-1 text-jade-600 flex-shrink-0" size={18} />
                    <span>3D visualizations and renderings</span>
                  </li>
                  <li className="flex items-start">
                    <ArrowRight className="mr-2 mt-1 text-jade-600 flex-shrink-0" size={18} />
                    <span>Project coordination and supervision</span>
                  </li>
                </ul>
              </div>

              <div className="bg-seafoam-light p-8 rounded-2xl border-2 border-jade-200 hover:border-jade-400 transition-colors duration-300">
                <h3 className="text-2xl font-bold text-gray-900 mb-3 font-quicksand">
                  Hospitality Design
                </h3>
                <p className="text-gray-700 mb-4 font-hind leading-relaxed">
                  Create memorable hospitality experiences through architecture that delights guests and drives business.
                </p>
                <ul className="space-y-2 font-hind text-gray-600">
                  <li className="flex items-start">
                    <ArrowRight className="mr-2 mt-1 text-jade-600 flex-shrink-0" size={18} />
                    <span>Guest-centric spatial planning</span>
                  </li>
                  <li className="flex items-start">
                    <ArrowRight className="mr-2 mt-1 text-jade-600 flex-shrink-0" size={18} />
                    <span>Brand integration and identity</span>
                  </li>
                  <li className="flex items-start">
                    <ArrowRight className="mr-2 mt-1 text-jade-600 flex-shrink-0" size={18} />
                    <span>Operational efficiency design</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="relative flex items-center justify-center h-[500px]">
              <IconCloud iconSlugs={architectureIcons} />
            </div>
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center px-8 py-3 bg-jade-600 text-white rounded-lg hover:bg-jade-700 transition-colors duration-200 font-hind font-medium text-lg shadow-lg"
            >
              Explore All Services
              <ArrowRight className="ml-2" size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Portfolio Section with Animated Grid Pattern */}
      <section className="relative py-24 bg-gray-50 overflow-hidden">
        <AnimatedGridPattern
          numSquares={30}
          maxOpacity={0.1}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(500px_circle_at_center,white,transparent)]",
            "inset-x-0 inset-y-[-30%] h-[200%] skew-y-12 fill-jade-400/30 stroke-jade-400/30"
          )}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 font-quicksand">
              Our Latest Work
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto font-hind">
              Explore our recent projects showcasing innovation and excellence
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {/* Project Card 1 */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
              <div className="h-64 bg-gradient-to-br from-jade-400 to-jade-600 flex items-center justify-center">
                <Building2 size={80} className="text-white/40" />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2 font-quicksand">
                  Heritage Restoration
                </h3>
                <p className="text-gray-600 mb-4 font-hind">
                  Bringing historical architecture back to life with modern amenities
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-jade-100 text-jade-700 rounded-full text-sm font-hind">
                    Heritage
                  </span>
                  <span className="px-3 py-1 bg-jade-100 text-jade-700 rounded-full text-sm font-hind">
                    2024
                  </span>
                </div>
              </div>
            </div>

            {/* Project Card 2 */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
              <div className="h-64 bg-gradient-to-br from-seafoam to-jade-500 flex items-center justify-center">
                <Building2 size={80} className="text-white/40" />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2 font-quicksand">
                  Luxury Resort
                </h3>
                <p className="text-gray-600 mb-4 font-hind">
                  Creating unforgettable hospitality experiences through design
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-jade-100 text-jade-700 rounded-full text-sm font-hind">
                    Hospitality
                  </span>
                  <span className="px-3 py-1 bg-jade-100 text-jade-700 rounded-full text-sm font-hind">
                    2023
                  </span>
                </div>
              </div>
            </div>

            {/* Project Card 3 */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
              <div className="h-64 bg-gradient-to-br from-jade-500 to-jade-700 flex items-center justify-center">
                <Building2 size={80} className="text-white/40" />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2 font-quicksand">
                  Commercial Complex
                </h3>
                <p className="text-gray-600 mb-4 font-hind">
                  Modern commercial spaces designed for business success
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-jade-100 text-jade-700 rounded-full text-sm font-hind">
                    Commercial
                  </span>
                  <span className="px-3 py-1 bg-jade-100 text-jade-700 rounded-full text-sm font-hind">
                    2024
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center">
            <Link
              href="/portfolio"
              className="inline-flex items-center px-8 py-3 bg-jade-600 text-white rounded-lg hover:bg-jade-700 transition-colors duration-200 font-hind font-medium text-lg shadow-lg"
            >
              View All Projects
              <ArrowRight className="ml-2" size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 font-quicksand">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl mb-8 text-gray-300 font-hind">
            Let's discuss your vision and bring it to life with exceptional architecture.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="px-8 py-3 bg-jade-600 text-white rounded-lg hover:bg-jade-700 transition-colors duration-200 font-hind font-medium text-lg shadow-lg"
            >
              Schedule a Consultation
            </Link>
            <a
              href="tel:+919827602156"
              className="px-8 py-3 border-2 border-white/30 text-white rounded-lg hover:border-white/60 transition-colors duration-200 font-hind font-medium text-lg"
            >
              Call Now
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
