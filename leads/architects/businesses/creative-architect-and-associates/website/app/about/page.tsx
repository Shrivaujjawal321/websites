import Image from 'next/image'
import BackgroundBoxes from '@/components/BackgroundBoxes'

export const metadata = {
  title: 'About | Creative Architect & Associates',
  description: 'Learn about Creative Architect & Associates - 13 years of architectural excellence in Green Park, Delhi NCR.',
}

export default function About() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden pt-20 bg-gradient-to-br from-peacock-teal-50 to-white">
        <BackgroundBoxes />
        <div className="container-custom relative z-10 text-center">
          <h1 className="text-5xl md:text-6xl font-display font-bold mb-6 animate-fade-in">
            About <span className="text-gradient">Us</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto animate-fade-in-up">
            Timeless architecture rooted in contextual sensitivity
          </p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="section">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-in-left">
              <h2 className="text-4xl font-display font-bold mb-6">Our Story</h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Creative Architect & Associates was founded with a singular vision: to create
                architecture that transcends the ordinary and enriches lives. Based in Green Park,
                we have spent 13 years transforming this vision into reality through thoughtful
                design and meticulous execution.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Timeless architecture rooted in contextual sensitivity - this principle guides
                every project we undertake, ensuring that our designs not only meet functional
                requirements but also create meaningful spaces that stand the test of time.
              </p>

              <h3 className="text-2xl font-display font-semibold mb-4 text-peacock-teal-500">
                Our Credentials
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="bg-peacock-teal-50 rounded-lg p-4 text-center">
                  <div className="text-3xl font-bold text-peacock-teal-600 mb-2">121+</div>
                  <div className="text-sm text-gray-600">Completed Projects</div>
                </div>
                <div className="bg-peacock-teal-50 rounded-lg p-4 text-center">
                  <div className="text-3xl font-bold text-peacock-teal-600 mb-2">9</div>
                  <div className="text-sm text-gray-600">Team Members</div>
                </div>
                <div className="bg-peacock-teal-50 rounded-lg p-4 text-center">
                  <div className="text-3xl font-bold text-peacock-teal-600 mb-2">13</div>
                  <div className="text-sm text-gray-600">Years Experience</div>
                </div>
              </div>
            </div>

            <div className="animate-slide-in-right">
              <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/about-hero.png"
                  alt="About Creative Architect & Associates"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section bg-gray-50">
        <div className="container-custom">
          <h2 className="text-4xl font-display font-bold text-center mb-12">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-lg text-center card-hover">
              <div className="w-16 h-16 bg-peacock-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8 text-peacock-teal-500"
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
              <h3 className="text-xl font-display font-semibold mb-3">Excellence</h3>
              <p className="text-gray-600">
                We strive for excellence in every project, ensuring the highest standards of
                design and execution.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg text-center card-hover">
              <div className="w-16 h-16 bg-peacock-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8 text-peacock-teal-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-display font-semibold mb-3">Innovation</h3>
              <p className="text-gray-600">
                We embrace innovative solutions and cutting-edge design approaches to create unique
                spaces.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg text-center card-hover">
              <div className="w-16 h-16 bg-peacock-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8 text-peacock-teal-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-display font-semibold mb-3">Collaboration</h3>
              <p className="text-gray-600">
                We work closely with our clients to understand their vision and bring it to life
                through collaborative design.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section">
        <div className="container-custom text-center">
          <h2 className="text-4xl font-display font-bold mb-6">Our Team</h2>
          <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
            A dedicated team of 9 professionals committed to delivering exceptional architectural
            solutions. Our diverse expertise spans across various architectural disciplines,
            ensuring comprehensive service for every project.
          </p>
          <div className="bg-gradient-to-br from-peacock-teal-50 to-white rounded-2xl p-12">
            <p className="text-2xl font-display font-semibold text-peacock-teal-600 mb-4">
              Working Together to Create Excellence
            </p>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our team combines traditional architectural values with modern design thinking,
              creating spaces that are both functional and inspiring.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
