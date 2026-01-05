import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Calendar, Ruler } from "lucide-react";

export default function Portfolio() {
  const projects = [
    {
      id: 1,
      title: "Modern Corporate Headquarters",
      category: "Commercial",
      location: "Model Town, Delhi",
      year: "2023",
      area: "15,000 sq.ft",
      description:
        "A contemporary office space designed to foster collaboration and innovation. Features include open-plan workspaces, breakout zones, and sustainable building practices.",
      image: "/images/project-1.jpg",
    },
    {
      id: 2,
      title: "Luxury Residential Villa",
      category: "Residential",
      location: "Defence Colony, Delhi",
      year: "2023",
      area: "8,500 sq.ft",
      description:
        "An elegant residential design combining modern aesthetics with traditional Indian elements. Includes spacious living areas, private courtyard, and green terraces.",
      image: "/images/project-2.jpg",
    },
    {
      id: 3,
      title: "Educational Institution Renovation",
      category: "Institutional",
      location: "Civil Lines, Delhi",
      year: "2022",
      area: "25,000 sq.ft",
      description:
        "Complete renovation of a heritage school building, preserving architectural character while introducing modern learning facilities and sustainable infrastructure.",
      image: "/images/project-3.jpg",
    },
    {
      id: 4,
      title: "Boutique Retail Space",
      category: "Commercial",
      location: "Connaught Place, Delhi",
      year: "2022",
      area: "3,200 sq.ft",
      description:
        "A high-end retail interior featuring minimalist design, custom display systems, and carefully curated lighting to enhance the shopping experience.",
      image: "/images/project-4.jpg",
    },
    {
      id: 5,
      title: "Urban Mixed-Use Development",
      category: "Urban Planning",
      location: "Dwarka, Delhi",
      year: "2021",
      area: "50,000 sq.ft",
      description:
        "Master planning for a mixed-use development integrating residential, commercial, and recreational spaces with focus on walkability and community interaction.",
      image: "/images/project-1.jpg",
    },
    {
      id: 6,
      title: "Contemporary Apartment Interior",
      category: "Interior Architecture",
      location: "Rohini, Delhi",
      year: "2021",
      area: "2,800 sq.ft",
      description:
        "Modern apartment interior design featuring space optimization, smart storage solutions, and a neutral color palette with textured accents.",
      image: "/images/project-2.jpg",
    },
  ];

  const categories = ["All", "Commercial", "Residential", "Institutional", "Interior Architecture", "Urban Planning"];

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-graphite to-graphite-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-ash-light mb-6">
              Our Portfolio
            </h1>
            <p className="font-body text-xl text-ash-medium max-w-3xl mx-auto">
              Explore our recent projects showcasing innovation and excellence
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-ash-light border-b border-graphite-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                className="px-6 py-2 font-body text-sm font-medium text-graphite border border-graphite-300 hover:bg-graphite hover:text-ash-light transition-all duration-200"
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {projects.map((project) => (
              <div
                key={project.id}
                className="group bg-graphite-50 overflow-hidden hover:shadow-2xl transition-shadow duration-300"
              >
                <div className="relative h-80 bg-graphite-200 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-graphite-600 to-graphite-800 flex items-center justify-center">
                    <div className="text-center">
                      <div className="font-heading text-6xl font-bold text-ash-light/20 mb-2">
                        {project.id}
                      </div>
                      <div className="font-heading text-ash-light text-lg">Project Image</div>
                    </div>
                  </div>
                  <div className="absolute top-4 right-4">
                    <span className="px-4 py-1 bg-ash-light text-graphite font-body text-sm font-semibold">
                      {project.category}
                    </span>
                  </div>
                </div>

                <div className="p-8">
                  <h3 className="font-heading text-2xl font-bold text-graphite mb-4 group-hover:text-graphite-700 transition-colors">
                    {project.title}
                  </h3>

                  <div className="flex flex-wrap gap-4 mb-4 text-sm font-body text-ash-dark">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      {project.location}
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      {project.year}
                    </div>
                    <div className="flex items-center gap-2">
                      <Ruler className="w-4 h-4" />
                      {project.area}
                    </div>
                  </div>

                  <p className="font-body text-ash-dark leading-relaxed mb-6">{project.description}</p>

                  <button className="inline-flex items-center gap-2 font-heading font-semibold text-graphite hover:text-graphite-700 transition-colors group">
                    View Details
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-graphite text-ash-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">Our Impact</h2>
            <p className="font-body text-ash-medium">Numbers that tell our story</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="font-heading text-5xl font-bold mb-2">70+</div>
              <div className="font-body text-ash-medium">Total Projects</div>
            </div>
            <div className="text-center">
              <div className="font-heading text-5xl font-bold mb-2">28</div>
              <div className="font-body text-ash-medium">Residential</div>
            </div>
            <div className="text-center">
              <div className="font-heading text-5xl font-bold mb-2">21</div>
              <div className="font-body text-ash-medium">Commercial</div>
            </div>
            <div className="text-center">
              <div className="font-heading text-5xl font-bold mb-2">14</div>
              <div className="font-body text-ash-medium">Institutional</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-ash-light">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-graphite mb-6">
            Let's Create Your Next Project
          </h2>
          <p className="font-body text-lg text-ash-dark mb-10 max-w-2xl mx-auto">
            Inspired by what you see? Let's discuss how we can bring your vision to life.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-10 py-5 bg-graphite text-ash-light font-heading font-semibold text-lg rounded-none hover:bg-graphite-700 transition-all duration-300 group"
          >
            Start Your Project
            <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </>
  );
}
