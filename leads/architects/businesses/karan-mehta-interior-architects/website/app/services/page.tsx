"use client";

import { Button } from "@/components/ui/button";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";
import {
  Building2,
  Palette,
  Leaf,
  Landmark,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

export default function ServicesPage() {
  const services = [
    {
      icon: Building2,
      title: "Interior Architecture",
      description:
        "Professional interior architecture services delivered with expertise, innovation, and attention to detail that defines Karan Mehta Interior Architects.",
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
        "Material selection and procurement",
        "Space planning and optimization",
      ],
      features: [
        "Custom design solutions",
        "Sustainable practices",
        "Budget management",
        "Timeline adherence",
      ],
    },
    {
      icon: Leaf,
      title: "Landscape Architecture",
      description:
        "Creating harmonious outdoor spaces that blend natural beauty with functional design, enhancing both aesthetics and environmental sustainability.",
      deliverables: [
        "Site analysis and planning",
        "Landscape design and layout",
        "Plant selection and placement",
        "Hardscape design integration",
        "Irrigation and lighting systems",
      ],
      features: [
        "Ecological design",
        "Climate-responsive solutions",
        "Native plant integration",
        "Water conservation",
      ],
    },
    {
      icon: Landmark,
      title: "Heritage Conservation",
      description:
        "Preserving architectural heritage while adapting historic structures for contemporary use, maintaining cultural integrity and historical significance.",
      deliverables: [
        "Heritage assessment reports",
        "Conservation strategies",
        "Restoration documentation",
        "Adaptive reuse planning",
        "Historic material matching",
      ],
      features: [
        "Historical research",
        "Traditional techniques",
        "Modern integration",
        "Compliance management",
      ],
    },
    {
      icon: Palette,
      title: "Commercial Spaces",
      description:
        "Innovative commercial design solutions that enhance brand identity, optimize workflow, and create engaging experiences for both employees and customers.",
      deliverables: [
        "Brand-aligned design concepts",
        "Space efficiency analysis",
        "Customer journey mapping",
        "Furniture and fixture design",
        "Technical specifications",
      ],
      features: [
        "Brand storytelling",
        "Flexible layouts",
        "Technology integration",
        "Employee wellbeing focus",
      ],
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-white dark:bg-dark-950 overflow-hidden">
        <AnimatedGridPattern
          numSquares={30}
          maxOpacity={0.08}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(500px_circle_at_center,white,transparent)]",
            "inset-x-0 inset-y-[-30%] h-[200%]",
          )}
        />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-bold text-dark-900 dark:text-sky-50 mb-6">
              Our <span className="text-gradient-azure">Services</span>
            </h1>
            <p className="text-xl text-dark-600 dark:text-sky-200">
              Comprehensive architectural services tailored to meet your unique
              requirements
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-sky-50 dark:bg-dark-900">
        <div className="container mx-auto px-4">
          <div className="space-y-20">
            {services.map((service, index) => (
              <div
                key={index}
                className={cn(
                  "grid grid-cols-1 lg:grid-cols-2 gap-12 items-center",
                  index % 2 === 1 && "lg:grid-flow-dense",
                )}
              >
                <div className={cn(index % 2 === 1 && "lg:col-start-2")}>
                  <div className="w-16 h-16 bg-azure rounded-lg flex items-center justify-center mb-6">
                    <service.icon className="w-8 h-8 text-white" />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-dark-900 dark:text-sky-50 mb-4">
                    {service.title}
                  </h2>
                  <p className="text-lg text-dark-600 dark:text-sky-200 mb-6">
                    {service.description}
                  </p>

                  <div className="mb-6">
                    <h3 className="text-xl font-bold text-dark-900 dark:text-sky-50 mb-4">
                      What We Deliver
                    </h3>
                    <ul className="space-y-2">
                      {service.deliverables.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-azure flex-shrink-0 mt-1" />
                          <span className="text-dark-600 dark:text-sky-200">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {service.features.map((feature, idx) => (
                      <span
                        key={idx}
                        className="px-4 py-2 bg-azure/10 text-azure dark:bg-azure/20 rounded-full text-sm font-medium"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                <div className={cn(index % 2 === 1 && "lg:col-start-1 lg:row-start-1")}>
                  <div className="relative">
                    <div className="aspect-[4/3] rounded-xl overflow-hidden shadow-2xl">
                      <img
                        src={`https://images.unsplash.com/photo-${
                          index === 0
                            ? "1497366216548-37526070297c"
                            : index === 1
                            ? "1558618666-fcd25c85cd64"
                            : index === 2
                            ? "1582407947304-fd86f028f716"
                            : "1497366811353-6870744d04b2"
                        }?w=800&q=80`}
                        alt={service.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div
                      className={cn(
                        "absolute -bottom-6 w-64 h-64 bg-azure/10 rounded-xl -z-10",
                        index % 2 === 0 ? "-right-6" : "-left-6",
                      )}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-white dark:bg-dark-950">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-dark-900 dark:text-sky-50 mb-4">
              Our Process
            </h2>
            <p className="text-lg text-dark-600 dark:text-sky-200 max-w-2xl mx-auto">
              A streamlined approach to bringing your vision to life
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Consultation",
                description: "Understanding your vision, needs, and objectives",
              },
              {
                step: "02",
                title: "Design",
                description: "Creating innovative solutions tailored to your space",
              },
              {
                step: "03",
                title: "Development",
                description: "Refining details and preparing comprehensive documentation",
              },
              {
                step: "04",
                title: "Execution",
                description: "Bringing the design to life with expert coordination",
              },
            ].map((phase, index) => (
              <div key={index} className="relative">
                <div className="text-6xl font-bold text-azure/20 mb-4">
                  {phase.step}
                </div>
                <h3 className="text-xl font-bold text-dark-900 dark:text-sky-50 mb-2">
                  {phase.title}
                </h3>
                <p className="text-dark-600 dark:text-sky-200">
                  {phase.description}
                </p>
                {index < 3 && (
                  <ArrowRight className="hidden md:block absolute top-8 -right-4 w-8 h-8 text-azure/30" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-azure text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Start Your Project Today</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-sky-100">
            Contact us to discuss your requirements and get a free consultation
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              variant="secondary"
              className="bg-white text-azure hover:bg-sky-50"
            >
              <Link href="/contact">Contact Us</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-azure"
            >
              <a href="tel:+911137235692">Call +91-11-37235692</a>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
