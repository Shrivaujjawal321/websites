import Image from 'next/image'
import BackgroundBoxes from '@/components/BackgroundBoxes'
import AnimatedTooltip from '@/components/AnimatedTooltip'

export const metadata = {
  title: 'Portfolio | Creative Architect & Associates',
  description: 'Explore our collection of 121+ projects spanning residential, commercial, and institutional architecture.',
}

export default function Portfolio() {
  const projects = [
    {
      title: 'Modern Family Residence',
      category: 'Residential',
      location: 'Green Park',
      image: '/images/project-1.png',
      description: 'A contemporary family home that seamlessly blends indoor and outdoor living spaces.',
    },
    {
      title: 'Corporate Headquarters',
      category: 'Commercial',
      location: 'Delhi',
      image: '/images/project-2.png',
      description: 'State-of-the-art office space designed for collaboration and innovation.',
    },
    {
      title: 'Boutique Office',
      category: 'Commercial',
      location: 'Gurgaon',
      image: '/images/project-3.png',
      description: 'Intimate workspace combining elegance with functionality.',
    },
    {
      title: 'Luxury Apartment',
      category: 'Residential',
      location: 'Noida',
      image: '/images/project-4.png',
      description: 'High-end residential design featuring premium finishes and smart home integration.',
    },
  ]

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden pt-20 bg-gradient-to-br from-peacock-teal-50 to-white">
        <BackgroundBoxes />
        <div className="container-custom relative z-10 text-center">
          <h1 className="text-5xl md:text-6xl font-display font-bold mb-6 animate-fade-in">
            Our <span className="text-gradient">Portfolio</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto animate-fade-in-up">
            Explore our collection of 121+ projects spanning residential, commercial, and
            institutional architecture
          </p>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-peacock-teal-500 text-white py-8">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-3xl font-display font-bold">121+</div>
              <div className="text-peacock-teal-100 text-sm">Total Projects</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-display font-bold">85+</div>
              <div className="text-peacock-teal-100 text-sm">Residential</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-display font-bold">30+</div>
              <div className="text-peacock-teal-100 text-sm">Commercial</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-display font-bold">40+</div>
              <div className="text-peacock-teal-100 text-sm">Awards Won</div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="section">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <AnimatedTooltip key={index} text={`View ${project.title}`}>
                <article className="bg-white rounded-2xl shadow-lg overflow-hidden card-hover group cursor-pointer">
                  <div className="relative h-80">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute bottom-4 left-4 right-4 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 opacity-0 group-hover:opacity-100">
                      <p className="text-sm">{project.description}</p>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-2xl font-display font-semibold mb-2 text-gray-800">
                      {project.title}
                    </h3>
                    <div className="flex items-center gap-4 text-gray-600">
                      <span className="flex items-center">
                        <svg
                          className="w-4 h-4 mr-1 text-peacock-teal-500"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
                          />
                        </svg>
                        {project.category}
                      </span>
                      <span className="flex items-center">
                        <svg
                          className="w-4 h-4 mr-1 text-peacock-teal-500"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                          />
                        </svg>
                        {project.location}
                      </span>
                    </div>
                  </div>
                </article>
              </AnimatedTooltip>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Work Section */}
      <section className="section bg-gray-50">
        <div className="container-custom">
          <h2 className="text-4xl font-display font-bold text-center mb-12">
            Award-Winning Projects
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-in-left">
              <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/project-1.png"
                  alt="Award-winning project"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <div className="animate-slide-in-right">
              <div className="inline-block px-4 py-2 bg-peacock-teal-100 text-peacock-teal-700 rounded-full text-sm font-semibold mb-4">
                Featured Project
              </div>
              <h3 className="text-3xl font-display font-bold mb-4">
                Excellence in Design
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Our projects have been recognized with numerous awards for architectural
                excellence, innovative design solutions, and sustainable practices. Each project
                reflects our commitment to creating spaces that inspire and endure.
              </p>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-peacock-teal-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                    <svg
                      className="w-6 h-6 text-peacock-teal-500"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-display font-semibold mb-1">Innovation</h4>
                    <p className="text-gray-600 text-sm">
                      Pushing boundaries with creative design solutions
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-peacock-teal-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                    <svg
                      className="w-6 h-6 text-peacock-teal-500"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-display font-semibold mb-1">Quality</h4>
                    <p className="text-gray-600 text-sm">
                      Uncompromising standards in every detail
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section bg-gradient-to-br from-peacock-teal-50 to-white">
        <div className="container-custom text-center">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
            Let&apos;s Create Something Amazing
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Ready to start your architectural journey with us? Get in touch to discuss your
            project.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact" className="btn-primary">
              Start Your Project
            </a>
            <a href="tel:+911195741628" className="btn-secondary">
              Call Us
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
