import Image from "next/image";
import { Building2, MapPin, Calendar } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Modern Healthcare Center",
    category: "Healthcare",
    location: "Shahdara, Delhi",
    year: "2024",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&h=600&fit=crop",
    description: "A state-of-the-art healthcare facility designed for optimal patient care and operational efficiency.",
  },
  {
    id: 2,
    title: "Urban Development Project",
    category: "Urban Planning",
    location: "Delhi NCR",
    year: "2023",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop",
    description: "Comprehensive urban planning project focusing on sustainable community development.",
  },
  {
    id: 3,
    title: "Premium Residential Complex",
    category: "Residential",
    location: "Shahdara, Delhi",
    year: "2023",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop",
    description: "Luxury residential development with modern amenities and sustainable design principles.",
  },
  {
    id: 4,
    title: "Commercial Plaza",
    category: "Commercial",
    location: "Delhi NCR",
    year: "2022",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop",
    description: "Multi-use commercial space designed to enhance business operations and customer experience.",
  },
  {
    id: 5,
    title: "Community Health Center",
    category: "Healthcare",
    location: "Shahdara, Delhi",
    year: "2022",
    image: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=800&h=600&fit=crop",
    description: "Accessible healthcare facility serving the local community with modern medical infrastructure.",
  },
  {
    id: 6,
    title: "Educational Institution",
    category: "Institutional",
    location: "Delhi NCR",
    year: "2021",
    image: "https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=600&fit=crop",
    description: "Modern educational campus designed to foster learning and collaboration.",
  },
];

export default function PortfolioPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-dark via-dark-900 to-dark-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-aleo text-5xl md:text-6xl font-bold mb-6">
            Our Portfolio
          </h1>
          <p className="font-mukta text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
            Explore our recent projects showcasing innovation and excellence
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-vermillion">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="font-aleo text-4xl font-bold text-white mb-2">87+</div>
              <div className="font-mukta text-white/90">Total Projects</div>
            </div>
            <div>
              <div className="font-aleo text-4xl font-bold text-white mb-2">34</div>
              <div className="font-mukta text-white/90">Residential</div>
            </div>
            <div>
              <div className="font-aleo text-4xl font-bold text-white mb-2">26</div>
              <div className="font-mukta text-white/90">Commercial</div>
            </div>
            <div>
              <div className="font-aleo text-4xl font-bold text-white mb-2">17</div>
              <div className="font-mukta text-white/90">Institutional</div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <div
                key={project.id}
                className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow group"
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-vermillion text-white px-4 py-1 rounded-full font-mukta text-sm font-semibold">
                    {project.category}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="font-aleo text-2xl font-bold text-dark mb-3">
                    {project.title}
                  </h3>
                  <p className="font-mukta text-gray-600 mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-gray-500">
                      <MapPin size={16} className="text-vermillion" />
                      <span className="font-mukta">{project.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-500">
                      <Calendar size={16} className="text-vermillion" />
                      <span className="font-mukta">{project.year}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Categories */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-aleo text-4xl md:text-5xl font-bold text-dark mb-4">
              Our Expertise
            </h2>
            <p className="font-mukta text-xl text-gray-600">
              Delivering excellence across diverse project types
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Healthcare",
                count: "Multiple Projects",
                icon: Building2,
                color: "vermillion",
              },
              {
                title: "Urban Planning",
                count: "Regional Impact",
                icon: Building2,
                color: "tomato",
              },
              {
                title: "Residential",
                count: "34 Projects",
                icon: Building2,
                color: "vermillion",
              },
              {
                title: "Commercial",
                count: "26 Projects",
                icon: Building2,
                color: "tomato",
              },
            ].map((category, index) => (
              <div
                key={index}
                className={`bg-${category.color}/5 p-6 rounded-lg border-t-4 border-${category.color} text-center hover:shadow-lg transition-shadow`}
              >
                <category.icon
                  className={`text-${category.color} mx-auto mb-4`}
                  size={40}
                />
                <h3 className="font-aleo text-xl font-bold text-dark mb-2">
                  {category.title}
                </h3>
                <p className="font-mukta text-gray-600">{category.count}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Overview */}
      <section className="py-24 bg-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-aleo text-4xl md:text-5xl font-bold mb-4">
              Our Design Process
            </h2>
            <p className="font-mukta text-xl text-gray-300">
              From concept to completion, we follow a proven methodology
            </p>
          </div>

          <div className="grid md:grid-cols-5 gap-6">
            {[
              { step: "01", title: "Consultation", desc: "Understanding your vision" },
              { step: "02", title: "Concept", desc: "Initial design ideas" },
              { step: "03", title: "Development", desc: "Detailed planning" },
              { step: "04", title: "Documentation", desc: "Technical drawings" },
              { step: "05", title: "Execution", desc: "Project supervision" },
            ].map((phase, index) => (
              <div key={index} className="text-center">
                <div className="bg-vermillion text-white w-16 h-16 rounded-full flex items-center justify-center font-aleo font-bold text-xl mx-auto mb-4">
                  {phase.step}
                </div>
                <h3 className="font-aleo text-lg font-bold mb-2">{phase.title}</h3>
                <p className="font-mukta text-gray-400 text-sm">{phase.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-vermillion to-tomato text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-aleo text-4xl md:text-5xl font-bold mb-6">
            Let's Create Something Amazing Together
          </h2>
          <p className="font-mukta text-xl mb-10 text-white/90">
            Ready to start your project? Get in touch with us today.
          </p>
          <a
            href="/contact/"
            className="inline-flex items-center bg-white text-vermillion hover:bg-gray-100 px-10 py-4 rounded-md font-mukta font-bold text-lg transition-all transform hover:scale-105 shadow-xl"
          >
            Start Your Project
          </a>
        </div>
      </section>
    </>
  );
}
