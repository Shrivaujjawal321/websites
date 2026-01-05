import Link from "next/link";
import { Vortex } from "@/components/ui/vortex";
import { ArrowRight, Award, Users, Briefcase, CheckCircle } from "lucide-react";

export default function Home() {
  const features = [
    {
      icon: Award,
      title: "18+ Years Experience",
      description: "Proven track record with 30+ successful projects across Vasant Kunj and beyond.",
    },
    {
      icon: Users,
      title: "Expert Team",
      description: "5 dedicated professionals including licensed architects working on your project.",
    },
    {
      icon: Briefcase,
      title: "Award-Winning Design",
      description: "Recognized with 5 industry awards for design excellence and innovation.",
    },
    {
      icon: CheckCircle,
      title: "Client-Centric Approach",
      description: "Sustainable design that respects environment and culture.",
    },
  ];

  const services = [
    {
      title: "Healthcare Architecture",
      description: "Professional healthcare architecture services delivered with expertise and attention to detail.",
      image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&q=80",
    },
    {
      title: "Hospitality Design",
      description: "Create memorable hospitality experiences through architecture that delights guests and drives business.",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section with Vortex */}
      <section className="h-screen relative">
        <Vortex
          backgroundColor="#007ba7"
          baseHue={197}
          particleCount={500}
          rangeY={800}
          className="flex items-center flex-col justify-center px-4 md:px-10 py-4 w-full h-full"
          containerClassName="h-full w-full"
        >
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h1 className="font-arvo text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 animate-fade-in">
              Manish Kapoor Planning Consultants
            </h1>
            <p className="font-arvo text-xl md:text-2xl text-cerulean-50 mb-4 animate-fade-in">
              Spaces That Tell Stories
            </p>
            <p className="font-lato text-base md:text-lg text-white/90 max-w-3xl mx-auto mb-8 leading-relaxed animate-fade-in">
              With 18 years of architectural excellence in Vasant Kunj, we transform visions into iconic structures. Specializing in Healthcare Architecture and Hospitality Design, we create spaces that inspire, function flawlessly, and stand the test of time.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in">
              <Link
                href="/contact"
                className="px-8 py-4 bg-white text-cerulean-600 font-lato font-bold rounded-lg hover:bg-cerulean-50 transition-all duration-200 shadow-xl hover:shadow-2xl hover:scale-105 flex items-center gap-2"
              >
                Start Your Project
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href="/portfolio"
                className="px-8 py-4 bg-transparent border-2 border-white text-white font-lato font-bold rounded-lg hover:bg-white/10 transition-all duration-200 backdrop-blur-sm"
              >
                View Portfolio
              </Link>
            </div>
          </div>
        </Vortex>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-4 bg-gradient-to-b from-white to-cerulean-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-arvo text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Why Manish Kapoor Planning Consultants?
            </h2>
            <p className="font-lato text-lg text-gray-600 max-w-2xl mx-auto">
              Trusted by clients for exceptional design and execution
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-cerulean-100"
              >
                <feature.icon className="h-12 w-12 text-cerulean-600 mb-4" />
                <h3 className="font-arvo text-xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="font-lato text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-arvo text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              What We Do
            </h2>
            <p className="font-lato text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive architectural services tailored to your needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {services.map((service, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300"
              >
                <div className="aspect-video relative">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-cerulean-900/90 to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                  <h3 className="font-arvo text-2xl font-bold mb-3">
                    {service.title}
                  </h3>
                  <p className="font-lato text-cerulean-50 mb-4">
                    {service.description}
                  </p>
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-2 font-lato font-semibold text-white hover:text-cerulean-200 transition-colors"
                  >
                    Learn More
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-8 py-4 bg-cerulean-600 text-white font-lato font-bold rounded-lg hover:bg-cerulean-700 transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              Explore All Services
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-20 px-4 bg-cerulean-600">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <svg
              className="mx-auto h-12 w-12 text-white/30"
              fill="currentColor"
              viewBox="0 0 32 32"
            >
              <path d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.552-7.104 6.624-9.024L9.352 4zm16.512 0c-4.8 3.456-8.256 9.12-8.256 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.456-7.104 6.528-9.024L25.864 4z" />
            </svg>
          </div>
          <blockquote className="font-lato text-xl md:text-2xl text-white mb-8 leading-relaxed">
            Working with Manish Kapoor Planning Consultants was an exceptional experience. Their attention to detail and understanding of our vision resulted in a space that exceeded our expectations.
          </blockquote>
          <div className="font-arvo text-cerulean-50">
            <p className="font-bold text-lg">Satisfied Client</p>
            <p className="text-sm">Residential Project, Vasant Kunj</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-cerulean-600 to-cerulean-800 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.2),transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(255,255,255,0.2),transparent_50%)]" />
        </div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="font-arvo text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="font-lato text-xl text-cerulean-50 mb-8">
            Let&apos;s discuss your vision and bring it to life with exceptional architecture.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-10 py-5 bg-white text-cerulean-600 font-lato font-bold text-lg rounded-lg hover:bg-cerulean-50 transition-all duration-200 shadow-2xl hover:shadow-3xl hover:scale-105"
          >
            Schedule a Consultation
            <ArrowRight className="h-6 w-6" />
          </Link>
        </div>
      </section>
    </div>
  );
}
