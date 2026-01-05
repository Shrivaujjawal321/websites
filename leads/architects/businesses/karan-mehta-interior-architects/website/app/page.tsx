"use client";

import { BackgroundPaths } from "@/components/ui/background-paths";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { Button } from "@/components/ui/button";
import { Building2, Palette, Leaf, Landmark } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function Home() {
  const services = [
    {
      icon: Building2,
      title: "Interior Architecture",
      description:
        "Professional interior architecture services delivered with expertise, innovation, and attention to detail.",
    },
    {
      icon: Leaf,
      title: "Landscape Architecture",
      description:
        "Creating harmonious outdoor spaces that blend natural beauty with functional design principles.",
    },
    {
      icon: Landmark,
      title: "Heritage Conservation",
      description:
        "Preserving architectural heritage while adapting historic structures for contemporary use.",
    },
    {
      icon: Palette,
      title: "Commercial Spaces",
      description:
        "Innovative commercial design solutions that enhance brand identity and user experience.",
    },
  ];

  const stats = [
    { value: "56+", label: "Completed Projects" },
    { value: "11", label: "Years Experience" },
    { value: "9", label: "Team Members" },
    { value: "100%", label: "Client Satisfaction" },
  ];

  const projects = [
    {
      title: "Modern Commercial Hub",
      category: "Commercial",
      year: "2024",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
    },
    {
      title: "Luxury Residential Villa",
      category: "Residential",
      year: "2024",
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    },
    {
      title: "Heritage Restoration",
      category: "Conservation",
      year: "2023",
      image: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=800&q=80",
    },
  ];

  return (
    <>
      {/* Hero Section with Background Paths */}
      <BackgroundPaths
        title="Karan Mehta Interior Architects"
        subtitle="Transforming Spaces with Industrial Chic Design"
        ctaText="View Our Portfolio"
        ctaLink="/portfolio"
      />

      {/* Services Section with Animated Grid Pattern */}
      <section className="relative py-20 bg-sky-50 dark:bg-dark-900 overflow-hidden">
        <AnimatedGridPattern
          numSquares={30}
          maxOpacity={0.1}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(500px_circle_at_center,white,transparent)]",
            "inset-x-0 inset-y-[-30%] h-[200%] skew-y-12",
          )}
        />
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-dark-900 dark:text-sky-50 mb-4">
              Our Services
            </h2>
            <p className="text-lg text-dark-600 dark:text-sky-200 max-w-2xl mx-auto">
              Comprehensive architectural solutions tailored to your vision
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white dark:bg-dark-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-azure/10"
              >
                <div className="w-16 h-16 bg-azure rounded-lg flex items-center justify-center mb-4">
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-dark-900 dark:text-sky-50 mb-3">
                  {service.title}
                </h3>
                <p className="text-dark-600 dark:text-sky-200">
                  {service.description}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg">
              <Link href="/services">View All Services</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="py-20 bg-white dark:bg-dark-950">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-dark-900 dark:text-sky-50 mb-4">
              Featured Projects
            </h2>
            <p className="text-lg text-dark-600 dark:text-sky-200 max-w-2xl mx-auto">
              Explore our portfolio of award-winning architectural designs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-dark-950/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                    <div className="flex items-center gap-3">
                      <span className="px-3 py-1 bg-azure rounded-full text-sm">
                        {project.category}
                      </span>
                      <span className="text-sm">{project.year}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg" variant="outline">
              <Link href="/portfolio">View All Projects</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-azure text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-5xl font-bold mb-2">{stat.value}</div>
                <div className="text-sky-100 font-body">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-dark-950 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-sky-200">
            Let's collaborate to bring your architectural vision to life. Contact us
            today for a free consultation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg">
              <Link href="/contact">Schedule Consultation</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-dark-950">
              <a href="tel:+911137235692">Call Now</a>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
