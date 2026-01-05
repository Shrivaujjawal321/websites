import Image from 'next/image'
import Link from 'next/link'
import BackgroundBoxes from '@/components/BackgroundBoxes'
import AnimatedTooltip from '@/components/AnimatedTooltip'

export default function Home() {
  const services = [
    {
      title: 'Residential Design',
      description: 'Expert residential design solutions for your project',
      icon: (
        <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      ),
    },
    {
      title: 'Educational Spaces',
      description: 'Expert educational spaces solutions for your project',
      icon: (
        <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
    },
    {
      title: 'Heritage Conservation',
      description: 'Expert heritage conservation solutions for your project',
      icon: (
        <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
    },
    {
      title: 'Healthcare Architecture',
      description: 'Expert healthcare architecture solutions for your project',
      icon: (
        <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
    },
  ]

  const projects = [
    {
      title: 'Commercial Excellence',
      description: 'Modern commercial space with sustainable design principles',
      category: 'Commercial',
      year: '2024',
      image: '/images/project-1.png',
    },
    {
      title: 'Residential Harmony',
      description: 'Luxurious family home blending comfort with elegance',
      category: 'Residential',
      year: '2024',
      image: '/images/project-2.png',
    },
    {
      title: 'Urban Innovation',
      description: 'Contemporary urban development with smart integration',
      category: 'Mixed Use',
      year: '2023',
      image: '/images/project-3.png',
    },
  ]

  const stats = [
    { value: '150', label: 'Projects Completed' },
    { value: '13', label: 'Years Experience' },
    { value: '40', label: 'Awards Won' },
    { value: '95%', label: 'Client Satisfaction' },
  ]

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <BackgroundBoxes />
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero-bg.png"
            alt="Creative Architect & Associates"
            fill
            className="object-cover opacity-20"
            priority
          />
        </div>
        <div className="container-custom relative z-10 text-center">
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 animate-fade-in">
            <span className="text-gradient">Creative Architect</span>
            <br />
            <span className="text-gray-800">& Associates</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto animate-fade-in-up">
            Transforming Spaces with Traditional with Modern Elements Design
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-scale-in">
            <Link href="/portfolio" className="btn-primary">
              View Projects
            </Link>
            <Link href="/contact" className="btn-secondary">
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section bg-gray-50">
        <div className="container-custom">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-center mb-4">
            Our Services
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Comprehensive architectural solutions tailored to your vision
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <AnimatedTooltip key={index} text={`Learn more about ${service.title}`}>
                <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 card-hover group cursor-pointer">
                  <div className="w-16 h-16 bg-peacock-teal-100 rounded-full flex items-center justify-center mb-4 text-peacock-teal-500 group-hover:bg-peacock-teal-500 group-hover:text-white transition-colors">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-display font-semibold mb-2 text-gray-800">
                    {service.title}
                  </h3>
                  <p className="text-gray-600">{service.description}</p>
                </div>
              </AnimatedTooltip>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/services" className="btn-secondary">
              All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="section">
        <div className="container-custom">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-center mb-4">
            Featured Projects
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Explore our portfolio of award-winning architectural designs
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg overflow-hidden card-hover"
              >
                <div className="relative h-64">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-display font-semibold mb-2 text-gray-800">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 mb-4">{project.description}</p>
                  <div className="flex gap-2">
                    <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full">
                      {project.category}
                    </span>
                    <span className="px-3 py-1 bg-peacock-teal-100 text-peacock-teal-700 text-sm rounded-full">
                      {project.year}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/portfolio" className="btn-primary">
              View All Projects
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section bg-peacock-teal-500 text-white">
        <div className="container-custom">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-5xl font-display font-bold mb-2">
                  {stat.value}
                </div>
                <div className="text-peacock-teal-100">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section bg-gradient-to-br from-peacock-teal-50 to-white">
        <div className="container-custom text-center">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Let&apos;s collaborate to bring your architectural vision to life. Contact us today for a free consultation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="btn-primary">
              Schedule Consultation
            </Link>
            <a href="tel:+911195741628" className="btn-secondary">
              Call Now
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
