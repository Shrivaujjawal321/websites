"use client";

import Link from "next/link";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";
import {
  Building2,
  GraduationCap,
  CheckCircle,
  ArrowRight,
} from "lucide-react";

export default function ServicesPage() {
  return (
    <>
      {/* Hero Section with Animated Grid Pattern */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden bg-white">
        <AnimatedGridPattern
          numSquares={40}
          maxOpacity={0.15}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(600px_circle_at_center,white,transparent)]",
            "inset-x-0 inset-y-[-30%] h-[200%] skew-y-12 text-sage",
          )}
        />

        <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-unna text-5xl md:text-6xl lg:text-7xl font-bold text-forest mb-6">
              Our Services
            </h1>
            <p className="font-poppins text-xl md:text-2xl text-forest/80 leading-relaxed">
              Comprehensive architectural services tailored to meet your unique requirements
            </p>
          </div>
        </div>
      </section>

      {/* Services Detail Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="space-y-20">
            {/* Residential Design */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div className="space-y-6">
                <div className="w-16 h-16 bg-sage/10 rounded-2xl flex items-center justify-center">
                  <Building2 className="w-8 h-8 text-sage" />
                </div>
                <h2 className="font-unna text-4xl md:text-5xl font-bold text-forest">
                  Residential Design
                </h2>
                <p className="font-poppins text-lg text-forest/80 leading-relaxed">
                  Professional residential design services delivered with expertise, innovation, and attention to detail that defines Modern Space Designers. We create living spaces that reflect your lifestyle while incorporating timeless design principles.
                </p>

                <div className="space-y-4 pt-4">
                  <h3 className="font-unna text-2xl font-bold text-forest">
                    What We Deliver
                  </h3>
                  <ul className="space-y-3">
                    {[
                      "Comprehensive design documentation",
                      "3D visualizations and renderings",
                      "Project coordination and supervision",
                      "Material selection and specification",
                      "Interior design integration",
                      "Sustainable design solutions",
                    ].map((item, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-3 font-poppins text-forest/80"
                      >
                        <CheckCircle className="w-5 h-5 text-sage mt-1 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-sage text-white font-poppins font-medium rounded-lg hover:bg-eucalyptus transition-all duration-300 group"
                  >
                    Start Your Project
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="bg-gradient-to-br from-sage/10 to-eucalyptus/10 p-6 rounded-2xl border border-sage/10">
                    <div className="font-unna text-4xl font-bold text-sage mb-2">
                      50+
                    </div>
                    <div className="font-poppins text-sm text-forest/70">
                      Residential Projects
                    </div>
                  </div>
                  <div className="bg-gradient-to-br from-sage/10 to-eucalyptus/10 p-6 rounded-2xl border border-sage/10 h-48" />
                </div>
                <div className="space-y-4 pt-8">
                  <div className="bg-gradient-to-br from-sage/10 to-eucalyptus/10 p-6 rounded-2xl border border-sage/10 h-48" />
                  <div className="bg-gradient-to-br from-sage/10 to-eucalyptus/10 p-6 rounded-2xl border border-sage/10">
                    <div className="font-unna text-4xl font-bold text-sage mb-2">
                      100%
                    </div>
                    <div className="font-poppins text-sm text-forest/70">
                      Client Satisfaction
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Educational Spaces */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div className="grid grid-cols-2 gap-4 lg:order-1 order-2">
                <div className="space-y-4">
                  <div className="bg-gradient-to-br from-sage/10 to-eucalyptus/10 p-6 rounded-2xl border border-sage/10">
                    <div className="font-unna text-4xl font-bold text-sage mb-2">
                      23
                    </div>
                    <div className="font-poppins text-sm text-forest/70">
                      Years Experience
                    </div>
                  </div>
                  <div className="bg-gradient-to-br from-sage/10 to-eucalyptus/10 p-6 rounded-2xl border border-sage/10 h-48" />
                </div>
                <div className="space-y-4 pt-8">
                  <div className="bg-gradient-to-br from-sage/10 to-eucalyptus/10 p-6 rounded-2xl border border-sage/10 h-48" />
                  <div className="bg-gradient-to-br from-sage/10 to-eucalyptus/10 p-6 rounded-2xl border border-sage/10">
                    <div className="font-unna text-4xl font-bold text-sage mb-2">
                      15+
                    </div>
                    <div className="font-poppins text-sm text-forest/70">
                      Educational Projects
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-6 lg:order-2 order-1">
                <div className="w-16 h-16 bg-sage/10 rounded-2xl flex items-center justify-center">
                  <GraduationCap className="w-8 h-8 text-sage" />
                </div>
                <h2 className="font-unna text-4xl md:text-5xl font-bold text-forest">
                  Educational Spaces
                </h2>
                <p className="font-poppins text-lg text-forest/80 leading-relaxed">
                  Professional educational spaces services delivered with expertise, innovation, and attention to detail that defines Modern Space Designers. We design learning environments that inspire creativity and facilitate effective education.
                </p>

                <div className="space-y-4 pt-4">
                  <h3 className="font-unna text-2xl font-bold text-forest">
                    What We Deliver
                  </h3>
                  <ul className="space-y-3">
                    {[
                      "Comprehensive design documentation",
                      "3D visualizations and renderings",
                      "Project coordination and supervision",
                      "Acoustic and lighting design",
                      "Flexible space planning",
                      "Safety and accessibility compliance",
                    ].map((item, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-3 font-poppins text-forest/80"
                      >
                        <CheckCircle className="w-5 h-5 text-sage mt-1 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-sage text-white font-poppins font-medium rounded-lg hover:bg-eucalyptus transition-all duration-300 group"
                  >
                    Start Your Project
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-white to-sage/5">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-unna text-4xl md:text-5xl lg:text-6xl font-bold text-forest mb-4">
              Our Process
            </h2>
            <p className="font-poppins text-lg text-forest/70 max-w-2xl mx-auto">
              A systematic approach to bringing your vision to life
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Discovery",
                description:
                  "Understanding your needs, vision, and project requirements through detailed consultation.",
              },
              {
                step: "02",
                title: "Concept Design",
                description:
                  "Developing initial design concepts with sketches, mood boards, and preliminary plans.",
              },
              {
                step: "03",
                title: "Development",
                description:
                  "Refining designs with detailed drawings, 3D visualizations, and material specifications.",
              },
              {
                step: "04",
                title: "Execution",
                description:
                  "Managing construction with regular site visits and coordination to ensure quality.",
              },
            ].map((item, index) => (
              <div key={index} className="relative">
                <div className="bg-white p-8 rounded-2xl shadow-lg border border-sage/10 h-full">
                  <div className="font-unna text-5xl font-bold text-sage/20 mb-4">
                    {item.step}
                  </div>
                  <h3 className="font-unna text-2xl font-bold text-forest mb-4">
                    {item.title}
                  </h3>
                  <p className="font-poppins text-forest/70 leading-relaxed">
                    {item.description}
                  </p>
                </div>
                {index < 3 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-sage/30" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-sage to-eucalyptus text-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 text-center">
          <h2 className="font-unna text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Start Your Project Today
          </h2>
          <p className="font-poppins text-xl md:text-2xl mb-12 max-w-3xl mx-auto text-white/90">
            Contact us to discuss your requirements and get a free consultation.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-sage font-poppins font-semibold rounded-lg hover:bg-forest hover:text-white transition-all duration-300 hover:shadow-2xl hover:scale-105"
          >
            Contact Us
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </>
  );
}
