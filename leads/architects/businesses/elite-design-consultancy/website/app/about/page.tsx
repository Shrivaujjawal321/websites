import { Building2, Users, Award, Target, Eye, CheckCircle } from "lucide-react";

export default function About() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-jade-600 to-jade-700 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 font-quicksand">
              Our Story
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto text-jade-100 font-hind">
              23 years of architectural excellence in Okhla
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            <p className="text-xl text-gray-700 leading-relaxed mb-6 font-hind">
              Elite Design Consultancy was founded with a singular vision: to create architecture that transcends
              the ordinary and enriches lives. Based in Okhla, we have spent 23 years transforming this vision
              into reality through thoughtful design and meticulous execution.
            </p>
            <p className="text-xl text-gray-700 leading-relaxed mb-6 font-hind">
              What began as a passion for creating meaningful spaces has evolved into a comprehensive architectural
              practice serving clients across Delhi NCR and beyond. Today, with 46+ completed projects spanning
              478,045 sq.ft, we continue to push boundaries while honoring the fundamental principles of good design.
            </p>
            <p className="text-xl text-gray-700 leading-relaxed font-hind">
              Our journey has been marked by continuous learning, innovation, and an unwavering commitment to
              excellence. Each project we undertake is an opportunity to create something unique—a space that
              tells a story, serves a purpose, and stands the test of time.
            </p>
          </div>
        </div>
      </section>

      {/* Design Philosophy */}
      <section className="py-20 bg-seafoam-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 font-quicksand">
              Design Philosophy
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto font-hind">
              Creating spaces that blend functionality with aesthetic appeal
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-md">
              <div className="w-16 h-16 bg-jade-100 rounded-full flex items-center justify-center mb-6">
                <CheckCircle className="text-jade-600" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3 font-quicksand">
                Contextually Responsive
              </h3>
              <p className="text-gray-700 font-hind leading-relaxed">
                Designed to harmonize with its surroundings and respect the local context
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md">
              <div className="w-16 h-16 bg-jade-100 rounded-full flex items-center justify-center mb-6">
                <CheckCircle className="text-jade-600" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3 font-quicksand">
                Functionally Excellent
              </h3>
              <p className="text-gray-700 font-hind leading-relaxed">
                Optimized for how spaces are actually used, ensuring practical efficiency
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md">
              <div className="w-16 h-16 bg-jade-100 rounded-full flex items-center justify-center mb-6">
                <CheckCircle className="text-jade-600" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3 font-quicksand">
                Aesthetically Refined
              </h3>
              <p className="text-gray-700 font-hind leading-relaxed">
                Beautiful in its simplicity and detail, creating visually striking spaces
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md">
              <div className="w-16 h-16 bg-jade-100 rounded-full flex items-center justify-center mb-6">
                <CheckCircle className="text-jade-600" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3 font-quicksand">
                Sustainably Conscious
              </h3>
              <p className="text-gray-700 font-hind leading-relaxed">
                Mindful of environmental impact and committed to green building practices
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md">
              <div className="w-16 h-16 bg-jade-100 rounded-full flex items-center justify-center mb-6">
                <CheckCircle className="text-jade-600" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3 font-quicksand">
                Technologically Current
              </h3>
              <p className="text-gray-700 font-hind leading-relaxed">
                Leveraging latest tools and methods for superior design outcomes
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md">
              <div className="w-16 h-16 bg-jade-100 rounded-full flex items-center justify-center mb-6">
                <CheckCircle className="text-jade-600" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3 font-quicksand">
                Client-Centric
              </h3>
              <p className="text-gray-700 font-hind leading-relaxed">
                Focused on understanding and exceeding client expectations
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="bg-gradient-to-br from-jade-600 to-jade-700 p-12 rounded-2xl text-white">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-6">
                <Target size={32} />
              </div>
              <h2 className="text-3xl font-bold mb-6 font-quicksand">Our Mission</h2>
              <p className="text-lg leading-relaxed font-hind">
                To deliver architectural solutions that exceed expectations, enhance lives, and contribute
                positively to the built environment through innovative design, technical expertise, and
                unwavering commitment to quality.
              </p>
            </div>

            <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-12 rounded-2xl text-white">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-6">
                <Eye size={32} />
              </div>
              <h2 className="text-3xl font-bold mb-6 font-quicksand">Our Vision</h2>
              <p className="text-lg leading-relaxed font-hind">
                To be the most trusted architecture firm in Okhla, known for design excellence, client
                satisfaction, and meaningful contribution to urban development.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-20 bg-seafoam-light">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 font-quicksand">
              Our Journey
            </h2>
          </div>

          <div className="space-y-8">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-24 text-right">
                <span className="text-2xl font-bold text-jade-600 font-quicksand">2001</span>
              </div>
              <div className="flex-grow border-l-4 border-jade-600 pl-8 pb-8">
                <p className="text-lg text-gray-700 font-hind">Firm established in Okhla</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-24 text-right">
                <span className="text-2xl font-bold text-jade-600 font-quicksand">2006</span>
              </div>
              <div className="flex-grow border-l-4 border-jade-600 pl-8 pb-8">
                <p className="text-lg text-gray-700 font-hind">Completed 25th project milestone</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-24 text-right">
                <span className="text-2xl font-bold text-jade-600 font-quicksand">2011</span>
              </div>
              <div className="flex-grow border-l-4 border-jade-600 pl-8 pb-8">
                <p className="text-lg text-gray-700 font-hind">Expanded team to 10 professionals</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-24 text-right">
                <span className="text-2xl font-bold text-jade-600 font-quicksand">2024</span>
              </div>
              <div className="flex-grow border-l-4 border-jade-600 pl-8">
                <p className="text-lg text-gray-700 font-hind">46+ projects completed across 478,045 sq.ft</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 font-quicksand">
              Credentials & Affiliations
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-seafoam-light p-8 rounded-xl border-2 border-jade-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-4 font-quicksand">
                Council of Architecture
              </h3>
              <p className="text-lg text-gray-700 font-hind">
                Registration Number: <span className="font-semibold">CA/90996/1998</span>
              </p>
            </div>

            <div className="bg-seafoam-light p-8 rounded-xl border-2 border-jade-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-4 font-quicksand">
                Professional Memberships
              </h3>
              <ul className="space-y-2 font-hind text-gray-700">
                <li><span className="font-semibold">IIA:</span> Associate Member since 2014</li>
                <li><span className="font-semibold">IGBC:</span> Certified Professional Member since 2021</li>
                <li><span className="font-semibold">IIID:</span> Member since 2016</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-jade-600 to-jade-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 font-quicksand">
            Let's Create Something Remarkable
          </h2>
          <p className="text-xl mb-8 text-jade-100 font-hind">
            Ready to transform your vision into reality? We'd love to hear about your project.
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-3 bg-white text-jade-600 rounded-lg hover:bg-gray-100 transition-colors duration-200 font-hind font-medium text-lg shadow-lg"
          >
            Contact Us
          </a>
        </div>
      </section>
    </div>
  );
}
