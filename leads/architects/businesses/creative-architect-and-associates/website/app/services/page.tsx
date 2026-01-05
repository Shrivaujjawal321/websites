import Link from 'next/link'
import BackgroundBoxes from '@/components/BackgroundBoxes'
import AnimatedTooltip from '@/components/AnimatedTooltip'

export const metadata = {
  title: 'Services | Creative Architect & Associates',
  description: 'Comprehensive architectural services including Residential Design, Educational Spaces, Heritage Conservation, and Healthcare Architecture.',
}

export default function Services() {
  const services = [
    {
      title: 'Residential Design',
      description:
        'Professional residential design services delivered with expertise, innovation, and attention to detail that defines Creative Architect & Associates.',
      deliverables: [
        'Comprehensive design documentation',
        '3D visualizations and renderings',
        'Project coordination and supervision',
        'Interior design consultation',
        'Sustainable design solutions',
      ],
      icon: (
        <svg className="w-16 h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
          />
        </svg>
      ),
    },
    {
      title: 'Educational Spaces',
      description:
        'Professional educational spaces services delivered with expertise, innovation, and attention to detail that defines Creative Architect & Associates.',
      deliverables: [
        'Comprehensive design documentation',
        '3D visualizations and renderings',
        'Project coordination and supervision',
        'Learning environment optimization',
        'Flexible space planning',
      ],
      icon: (
        <svg className="w-16 h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
          />
        </svg>
      ),
    },
    {
      title: 'Heritage Conservation',
      description:
        'Professional heritage conservation services delivered with expertise, innovation, and attention to detail that defines Creative Architect & Associates.',
      deliverables: [
        'Comprehensive design documentation',
        '3D visualizations and renderings',
        'Project coordination and supervision',
        'Historical research and documentation',
        'Restoration and preservation planning',
      ],
      icon: (
        <svg className="w-16 h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
          />
        </svg>
      ),
    },
    {
      title: 'Healthcare Architecture',
      description:
        'Professional healthcare architecture services delivered with expertise, innovation, and attention to detail that defines Creative Architect & Associates.',
      deliverables: [
        'Comprehensive design documentation',
        '3D visualizations and renderings',
        'Project coordination and supervision',
        'Medical facility planning',
        'Patient-centered design approach',
      ],
      icon: (
        <svg className="w-16 h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          />
        </svg>
      ),
    },
  ]

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden pt-20 bg-gradient-to-br from-peacock-teal-50 to-white">
        <BackgroundBoxes />
        <div className="container-custom relative z-10 text-center">
          <h1 className="text-5xl md:text-6xl font-display font-bold mb-6 animate-fade-in">
            Our <span className="text-gradient">Services</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto animate-fade-in-up">
            Comprehensive architectural services tailored to meet your unique requirements
          </p>
        </div>
      </section>

      {/* Services Section */}
      <section className="section">
        <div className="container-custom">
          <div className="grid grid-cols-1 gap-12">
            {services.map((service, index) => (
              <div
                key={index}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-8 items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div
                  className={`${
                    index % 2 === 1 ? 'lg:order-2' : ''
                  } animate-slide-in-left`}
                >
                  <AnimatedTooltip text={`Explore ${service.title}`}>
                    <div className="bg-gradient-to-br from-peacock-teal-500 to-peacock-teal-600 rounded-2xl p-12 text-white shadow-2xl card-hover">
                      <div className="flex items-center justify-center mb-6">
                        {service.icon}
                      </div>
                      <h2 className="text-3xl font-display font-bold text-center">
                        {service.title}
                      </h2>
                    </div>
                  </AnimatedTooltip>
                </div>

                <div
                  className={`${
                    index % 2 === 1 ? 'lg:order-1' : ''
                  } animate-slide-in-right`}
                >
                  <div className="bg-white rounded-2xl p-8 shadow-lg">
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {service.description}
                    </p>
                    <h3 className="text-xl font-display font-semibold mb-4 text-peacock-teal-600">
                      What We Deliver
                    </h3>
                    <ul className="space-y-3">
                      {service.deliverables.map((item, idx) => (
                        <li key={idx} className="flex items-start">
                          <svg
                            className="w-6 h-6 text-peacock-teal-500 mr-3 flex-shrink-0 mt-0.5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                          <span className="text-gray-700">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section bg-gray-50">
        <div className="container-custom">
          <h2 className="text-4xl font-display font-bold text-center mb-12">Our Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: '01', title: 'Consultation', desc: 'Understanding your vision and requirements' },
              { step: '02', title: 'Design', desc: 'Creating innovative solutions tailored to you' },
              { step: '03', title: 'Development', desc: 'Detailed planning and documentation' },
              { step: '04', title: 'Execution', desc: 'Bringing your vision to life' },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 text-center shadow-lg card-hover"
              >
                <div className="text-5xl font-display font-bold text-peacock-teal-200 mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-display font-semibold mb-2 text-gray-800">
                  {item.title}
                </h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section bg-gradient-to-br from-peacock-teal-500 to-peacock-teal-600 text-white">
        <div className="container-custom text-center">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
            Start Your Project Today
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-peacock-teal-100">
            Contact us to discuss your requirements and get a free consultation.
          </p>
          <Link href="/contact" className="btn-secondary bg-white text-peacock-teal-500 border-white hover:bg-peacock-teal-50">
            Contact Us
          </Link>
        </div>
      </section>
    </>
  )
}
