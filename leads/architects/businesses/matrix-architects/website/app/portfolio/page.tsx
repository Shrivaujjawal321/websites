import { Building2, Home, MapPin, Leaf, Calendar } from "lucide-react";

export default function PortfolioPage() {
  const projects = [
    {
      title: "Commercial Excellence",
      description: "Modern commercial space with sustainable design principles and energy-efficient systems",
      category: "Commercial",
      year: "2024",
      icon: Building2,
    },
    {
      title: "Residential Harmony",
      description: "Luxurious family home blending comfort with elegance and contemporary aesthetics",
      category: "Residential",
      year: "2024",
      icon: Home,
    },
    {
      title: "Urban Innovation",
      description: "Contemporary urban development with smart integration and mixed-use functionality",
      category: "Mixed Use",
      year: "2023",
      icon: MapPin,
    },
    {
      title: "Garden Retreat",
      description: "Landscape architecture project creating serene outdoor spaces with native plantings",
      category: "Landscape",
      year: "2024",
      icon: Leaf,
    },
    {
      title: "Heritage Revival",
      description: "Conservation project preserving historical architecture while adding modern amenities",
      category: "Conservation",
      year: "2023",
      icon: Building2,
    },
    {
      title: "Lakeside Residence",
      description: "Waterfront home designed to maximize views and natural light throughout the day",
      category: "Residential",
      year: "2024",
      icon: Home,
    },
    {
      title: "City Center Plaza",
      description: "Urban planning project creating vibrant public spaces for community gathering",
      category: "Urban Planning",
      year: "2023",
      icon: MapPin,
    },
    {
      title: "Eco Villa",
      description: "Sustainable residential design featuring green roof, solar panels, and rainwater harvesting",
      category: "Residential",
      year: "2024",
      icon: Leaf,
    },
    {
      title: "Corporate Tower",
      description: "High-rise commercial building with cutting-edge design and sustainable features",
      category: "Commercial",
      year: "2023",
      icon: Building2,
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-7xl font-heading text-platinum mb-6">
              Our Portfolio
            </h1>
            <p className="text-xl text-silver max-w-3xl mx-auto">
              Explore our collection of award-winning architectural designs and successful project completions
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
            <div className="text-center">
              <div className="text-4xl font-heading text-platinum mb-2">131+</div>
              <div className="text-silver text-sm">Total Projects</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-heading text-platinum mb-2">95%</div>
              <div className="text-silver text-sm">Client Satisfaction</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-heading text-platinum mb-2">14</div>
              <div className="text-silver text-sm">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-heading text-platinum mb-2">40+</div>
              <div className="text-silver text-sm">Awards Won</div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-dark-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => {
              const Icon = project.icon;
              return (
                <div
                  key={index}
                  className="group bg-dark border border-platinum/10 rounded-sm overflow-hidden hover:border-platinum/30 transition-all duration-300"
                >
                  <div className="h-64 bg-platinum/5 flex items-center justify-center border-b border-platinum/10 group-hover:bg-platinum/10 transition-colors">
                    <Icon className="text-platinum/20 group-hover:text-platinum/30 transition-colors" size={80} />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-heading text-platinum mb-2">
                      {project.title}
                    </h3>
                    <p className="text-silver text-sm mb-4 leading-relaxed">
                      {project.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="px-3 py-1 bg-platinum/10 text-platinum text-xs rounded-sm">
                        {project.category}
                      </span>
                      <div className="flex items-center text-silver text-xs">
                        <Calendar size={14} className="mr-1" />
                        {project.year}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Project Categories */}
      <section className="py-20 bg-dark border-t border-platinum/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading text-platinum mb-4">
              Project Categories
            </h2>
            <p className="text-lg text-silver max-w-2xl mx-auto">
              Our diverse portfolio spans multiple architectural disciplines
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-dark-700 border border-platinum/10 p-6 rounded-sm text-center hover:border-platinum/30 transition-colors">
              <div className="text-3xl font-heading text-platinum mb-2">35+</div>
              <div className="text-silver text-sm">Residential</div>
            </div>
            <div className="bg-dark-700 border border-platinum/10 p-6 rounded-sm text-center hover:border-platinum/30 transition-colors">
              <div className="text-3xl font-heading text-platinum mb-2">28+</div>
              <div className="text-silver text-sm">Commercial</div>
            </div>
            <div className="bg-dark-700 border border-platinum/10 p-6 rounded-sm text-center hover:border-platinum/30 transition-colors">
              <div className="text-3xl font-heading text-platinum mb-2">40+</div>
              <div className="text-silver text-sm">Landscape</div>
            </div>
            <div className="bg-dark-700 border border-platinum/10 p-6 rounded-sm text-center hover:border-platinum/30 transition-colors">
              <div className="text-3xl font-heading text-platinum mb-2">28+</div>
              <div className="text-silver text-sm">Urban Planning</div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
