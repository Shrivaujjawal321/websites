"use client";

import { IconCloud } from "@/components/ui/interactive-icon-cloud";
import { Leaf, Building2, Home, MapPin, Check } from "lucide-react";
import Link from "next/link";

const architectureIcons = [
  "autocad",
  "sketchup",
  "blender",
  "figma",
  "adobephotoshop",
  "adobeillustrator",
  "revit",
  "rhinoceros",
  "archlinux",
  "googleearth",
  "threedotjs",
  "unity",
  "unrealengine",
  "visualstudiocode",
  "github",
  "git",
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-7xl font-heading text-platinum mb-6">
              Our Services
            </h1>
            <p className="text-xl text-silver max-w-3xl mx-auto">
              Comprehensive architectural services tailored to meet your unique requirements
            </p>
          </div>

          {/* Icon Cloud */}
          <div className="flex justify-center items-center py-12">
            <div className="relative w-full max-w-2xl h-[400px] flex items-center justify-center overflow-hidden rounded-sm border border-platinum/10 bg-dark-700">
              <IconCloud iconSlugs={architectureIcons} />
            </div>
          </div>
        </div>
      </section>

      {/* Services Detail Section */}
      <section className="py-20 bg-dark-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {/* Landscape Architecture */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="w-20 h-20 bg-platinum/10 rounded-sm flex items-center justify-center mb-6">
                  <Leaf className="text-platinum" size={40} />
                </div>
                <h2 className="text-3xl md:text-4xl font-heading text-platinum mb-4">
                  Landscape Architecture
                </h2>
                <p className="text-silver mb-6 leading-relaxed">
                  Professional landscape architecture services delivered with expertise, innovation, and attention to detail that defines Matrix Architects. We create outdoor spaces that harmonize with nature while serving functional needs.
                </p>
                <h3 className="text-xl font-heading text-platinum mb-4">
                  What We Deliver
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <Check className="text-platinum mr-3 mt-1 flex-shrink-0" size={20} />
                    <span className="text-silver">Comprehensive design documentation</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="text-platinum mr-3 mt-1 flex-shrink-0" size={20} />
                    <span className="text-silver">3D visualizations and renderings</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="text-platinum mr-3 mt-1 flex-shrink-0" size={20} />
                    <span className="text-silver">Project coordination and supervision</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="text-platinum mr-3 mt-1 flex-shrink-0" size={20} />
                    <span className="text-silver">Sustainable landscape solutions</span>
                  </li>
                </ul>
              </div>
              <div className="h-96 bg-dark border border-platinum/10 rounded-sm flex items-center justify-center">
                <Leaf className="text-platinum/20" size={120} />
              </div>
            </div>

            {/* Heritage Conservation */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1 h-96 bg-dark border border-platinum/10 rounded-sm flex items-center justify-center">
                <Building2 className="text-platinum/20" size={120} />
              </div>
              <div className="order-1 lg:order-2">
                <div className="w-20 h-20 bg-platinum/10 rounded-sm flex items-center justify-center mb-6">
                  <Building2 className="text-platinum" size={40} />
                </div>
                <h2 className="text-3xl md:text-4xl font-heading text-platinum mb-4">
                  Heritage Conservation
                </h2>
                <p className="text-silver mb-6 leading-relaxed">
                  Expert heritage conservation services preserving architectural legacy while adapting structures for modern use. We combine traditional techniques with contemporary technology to restore and maintain historic buildings.
                </p>
                <h3 className="text-xl font-heading text-platinum mb-4">
                  What We Deliver
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <Check className="text-platinum mr-3 mt-1 flex-shrink-0" size={20} />
                    <span className="text-silver">Historical research and documentation</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="text-platinum mr-3 mt-1 flex-shrink-0" size={20} />
                    <span className="text-silver">Conservation master planning</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="text-platinum mr-3 mt-1 flex-shrink-0" size={20} />
                    <span className="text-silver">Restoration project management</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="text-platinum mr-3 mt-1 flex-shrink-0" size={20} />
                    <span className="text-silver">Adaptive reuse strategies</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Residential Design */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="w-20 h-20 bg-platinum/10 rounded-sm flex items-center justify-center mb-6">
                  <Home className="text-platinum" size={40} />
                </div>
                <h2 className="text-3xl md:text-4xl font-heading text-platinum mb-4">
                  Residential Design
                </h2>
                <p className="text-silver mb-6 leading-relaxed">
                  Creating beautiful, functional living spaces that feel like home. Our residential designs blend aesthetics with practicality, ensuring every space serves its purpose while reflecting your personal style.
                </p>
                <h3 className="text-xl font-heading text-platinum mb-4">
                  What We Deliver
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <Check className="text-platinum mr-3 mt-1 flex-shrink-0" size={20} />
                    <span className="text-silver">Custom home design</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="text-platinum mr-3 mt-1 flex-shrink-0" size={20} />
                    <span className="text-silver">Interior space planning</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="text-platinum mr-3 mt-1 flex-shrink-0" size={20} />
                    <span className="text-silver">Material and finish selection</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="text-platinum mr-3 mt-1 flex-shrink-0" size={20} />
                    <span className="text-silver">Construction documentation</span>
                  </li>
                </ul>
              </div>
              <div className="h-96 bg-dark border border-platinum/10 rounded-sm flex items-center justify-center">
                <Home className="text-platinum/20" size={120} />
              </div>
            </div>

            {/* Urban Planning */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1 h-96 bg-dark border border-platinum/10 rounded-sm flex items-center justify-center">
                <MapPin className="text-platinum/20" size={120} />
              </div>
              <div className="order-1 lg:order-2">
                <div className="w-20 h-20 bg-platinum/10 rounded-sm flex items-center justify-center mb-6">
                  <MapPin className="text-platinum" size={40} />
                </div>
                <h2 className="text-3xl md:text-4xl font-heading text-platinum mb-4">
                  Urban Planning
                </h2>
                <p className="text-silver mb-6 leading-relaxed">
                  Strategic urban planning solutions for sustainable city development. We create comprehensive plans that balance growth with livability, ensuring communities thrive for generations to come.
                </p>
                <h3 className="text-xl font-heading text-platinum mb-4">
                  What We Deliver
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <Check className="text-platinum mr-3 mt-1 flex-shrink-0" size={20} />
                    <span className="text-silver">Master planning services</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="text-platinum mr-3 mt-1 flex-shrink-0" size={20} />
                    <span className="text-silver">Zoning and land use analysis</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="text-platinum mr-3 mt-1 flex-shrink-0" size={20} />
                    <span className="text-silver">Community engagement strategies</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="text-platinum mr-3 mt-1 flex-shrink-0" size={20} />
                    <span className="text-silver">Sustainable development planning</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-dark border-t border-platinum/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-heading text-platinum mb-6">
            Start Your Project Today
          </h2>
          <p className="text-lg text-silver mb-8">
            Contact us to discuss your requirements and get a free consultation.
          </p>
          <Link
            href="/contact"
            className="inline-block px-8 py-4 bg-platinum text-dark font-heading text-lg rounded-sm hover:bg-silver transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </>
  );
}
