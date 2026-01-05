import { Building2, Home, School } from "lucide-react";
import Image from "next/image";

export const metadata = {
  title: "Portfolio | Modern Architectural Services - Our Projects",
  description: "Explore Modern Architectural Services's portfolio of 106+ completed projects including commercial, residential, and institutional architecture in Model Town and beyond.",
};

export default function Portfolio() {
  const projects = [
    {
      title: "Modern Office Complex",
      category: "Commercial",
      location: "Model Town, Delhi",
      area: "15,000 sq.ft",
      year: "2023",
      description: "A contemporary office space designed for productivity and collaboration.",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
      icon: Building2,
    },
    {
      title: "Healthcare Center",
      category: "Healthcare",
      location: "Delhi NCR",
      area: "12,000 sq.ft",
      year: "2023",
      description: "State-of-the-art medical facility with patient-centric design.",
      image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&q=80",
      icon: Building2,
    },
    {
      title: "Luxury Residence",
      category: "Residential",
      location: "Model Town, Delhi",
      area: "8,500 sq.ft",
      year: "2022",
      description: "Contemporary home blending comfort with sophisticated design.",
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
      icon: Home,
    },
    {
      title: "Sustainable Office Building",
      category: "Commercial",
      location: "Gurgaon",
      area: "20,000 sq.ft",
      year: "2022",
      description: "LEED-certified green building with innovative sustainable features.",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
      icon: Building2,
    },
    {
      title: "Educational Institute",
      category: "Institutional",
      location: "Delhi NCR",
      area: "18,000 sq.ft",
      year: "2021",
      description: "Modern learning environment fostering creativity and growth.",
      image: "https://images.unsplash.com/photo-1562774053-701939374585?w=800&q=80",
      icon: School,
    },
    {
      title: "Wellness Center",
      category: "Healthcare",
      location: "Model Town, Delhi",
      area: "10,000 sq.ft",
      year: "2021",
      description: "Holistic wellness facility promoting health and well-being.",
      image: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=800&q=80",
      icon: Building2,
    },
  ];

  const categories = ["All", "Commercial", "Residential", "Healthcare", "Institutional"];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-onyx text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <h1 className="text-5xl md:text-7xl font-heading font-bold mb-6">
              Our Portfolio
            </h1>
            <p className="text-xl md:text-2xl text-white/80 font-body">
              Explore our recent projects showcasing innovation and excellence
            </p>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 bg-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-heading font-bold text-onyx mb-2">
                106+
              </div>
              <p className="text-charcoal/70 font-body">Total Projects</p>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-heading font-bold text-onyx mb-2">
                42
              </div>
              <p className="text-charcoal/70 font-body">Residential</p>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-heading font-bold text-onyx mb-2">
                31
              </div>
              <p className="text-charcoal/70 font-body">Commercial</p>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-heading font-bold text-onyx mb-2">
                21
              </div>
              <p className="text-charcoal/70 font-body">Institutional</p>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-white border-b border-onyx/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-4 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                className="px-6 py-2 rounded-full font-body font-medium transition-all duration-300 bg-light text-charcoal hover:bg-onyx hover:text-white"
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 border border-onyx/10"
              >
                <div className="relative h-64 overflow-hidden bg-light">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 px-4 py-2 bg-onyx text-white rounded-full text-sm font-body font-medium">
                    {project.category}
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-start gap-3 mb-3">
                    <project.icon className="text-onyx flex-shrink-0 mt-1" size={24} />
                    <h3 className="text-2xl font-heading font-bold text-onyx">
                      {project.title}
                    </h3>
                  </div>
                  <p className="text-charcoal/80 font-body mb-4">
                    {project.description}
                  </p>
                  <div className="space-y-2 text-sm font-body text-charcoal/60">
                    <p><strong>Location:</strong> {project.location}</p>
                    <p><strong>Area:</strong> {project.area}</p>
                    <p><strong>Year:</strong> {project.year}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Load More Button */}
          <div className="text-center mt-16">
            <button className="px-8 py-4 bg-onyx text-white rounded-lg font-body font-semibold hover:bg-onyx-light transition-all duration-300">
              Load More Projects
            </button>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-24 bg-light">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-6xl text-onyx mb-6">"</div>
          <p className="text-2xl md:text-3xl font-body text-charcoal mb-8 leading-relaxed">
            Working with Modern Architectural Services was an exceptional experience. Their attention to detail and understanding of our vision resulted in a space that exceeded our expectations.
          </p>
          <div className="border-t border-onyx/20 pt-6">
            <p className="font-heading font-bold text-xl text-onyx mb-1">
              Satisfied Client
            </p>
            <p className="text-charcoal/60 font-body">
              Residential Project, Model Town
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-charcoal text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
            Start Your Project
          </h2>
          <p className="text-xl text-white/80 font-body mb-8">
            Let's create something exceptional together
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-4 bg-white text-onyx rounded-lg font-body font-semibold hover:bg-light-gray transition-all duration-300"
          >
            Get in Touch
          </a>
        </div>
      </section>
    </div>
  );
}
