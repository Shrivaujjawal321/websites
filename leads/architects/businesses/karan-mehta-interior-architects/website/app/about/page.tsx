"use client";

import { Button } from "@/components/ui/button";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";
import { Award, Users, Calendar, Target } from "lucide-react";
import Link from "next/link";

export default function AboutPage() {
  const values = [
    {
      icon: Target,
      title: "Our Vision",
      description:
        "To create architecture that transcends the ordinary and enriches lives through thoughtful design and meticulous execution.",
    },
    {
      icon: Award,
      title: "Excellence",
      description:
        "Committed to delivering exceptional quality in every project, from concept to completion.",
    },
    {
      icon: Users,
      title: "Collaboration",
      description:
        "Working closely with clients to understand their unique needs and bring their vision to life.",
    },
    {
      icon: Calendar,
      title: "Experience",
      description:
        "11 years of transforming architectural visions into reality with contextual sensitivity.",
    },
  ];

  const credentials = [
    { label: "Completed Projects", value: "56+" },
    { label: "Team Members", value: "9" },
    { label: "Years of Experience", value: "11" },
    { label: "Client Satisfaction", value: "100%" },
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
              About{" "}
              <span className="text-gradient-azure">
                Karan Mehta Interior Architects
              </span>
            </h1>
            <p className="text-xl text-dark-600 dark:text-sky-200 mb-8">
              Timeless architecture rooted in contextual sensitivity
            </p>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20 bg-sky-50 dark:bg-dark-900">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-dark-900 dark:text-sky-50 mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-dark-600 dark:text-sky-200">
                <p>
                  Karan Mehta Interior Architects was founded with a singular vision:
                  to create architecture that transcends the ordinary and enriches
                  lives. Based in Defence Colony, we have spent 11 years transforming
                  this vision into reality through thoughtful design and meticulous
                  execution.
                </p>
                <p>
                  Our approach is rooted in contextual sensitivity, understanding that
                  great architecture must respond to its environment, culture, and the
                  people who inhabit it. We believe in creating spaces that are not
                  just aesthetically pleasing but also functional, sustainable, and
                  timeless.
                </p>
                <p>
                  With a dedicated team of 9 professionals and over 56 completed
                  projects, we continue to push the boundaries of architectural design
                  while maintaining our commitment to excellence and client
                  satisfaction.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] rounded-xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80"
                  alt="About Karan Mehta Interior Architects"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-64 h-64 bg-azure/10 rounded-xl -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white dark:bg-dark-950">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-dark-900 dark:text-sky-50 mb-4">
              Our Values
            </h2>
            <p className="text-lg text-dark-600 dark:text-sky-200 max-w-2xl mx-auto">
              The principles that guide our work and relationships
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-sky-50 dark:bg-dark-900 rounded-xl p-6 border border-azure/10 hover:border-azure/30 transition-colors"
              >
                <div className="w-14 h-14 bg-azure rounded-lg flex items-center justify-center mb-4">
                  <value.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-dark-900 dark:text-sky-50 mb-3">
                  {value.title}
                </h3>
                <p className="text-dark-600 dark:text-sky-200">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials Section */}
      <section className="py-20 bg-azure text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Our Credentials</h2>
            <p className="text-xl text-sky-100">
              A testament to our commitment and expertise
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {credentials.map((credential, index) => (
              <div key={index} className="text-center">
                <div className="text-5xl md:text-6xl font-bold mb-2">
                  {credential.value}
                </div>
                <div className="text-lg text-sky-100">{credential.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-dark-950 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Work With Us</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-sky-200">
            Ready to transform your space? Let's discuss your project and create
            something extraordinary together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg">
              <Link href="/contact">Get in Touch</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-dark-950"
            >
              <Link href="/portfolio">View Our Work</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
