import Link from "next/link";
import { Building2, FileText, Layers, Settings, CheckCircle, ArrowRight } from "lucide-react";

export default function Services() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-jade-600 to-jade-700 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 font-quicksand">
              Our Services
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto text-jade-100 font-hind">
              From concept to completion, we deliver excellence at every stage
            </p>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xl text-gray-700 leading-relaxed text-center font-hind">
            At Elite Design Consultancy, we offer a complete range of architectural services tailored to meet
            diverse project requirements. With 23 years of experience and 46+ successful projects, our team
            delivers solutions that balance creativity, functionality, and sustainability.
          </p>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-20 bg-seafoam-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {/* Heritage Conservation */}
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="p-12">
                  <div className="w-16 h-16 bg-jade-100 rounded-full flex items-center justify-center mb-6">
                    <Building2 className="text-jade-600" size={32} />
                  </div>
                  <h2 className="text-4xl font-bold text-gray-900 mb-4 font-quicksand">
                    Heritage Conservation
                  </h2>
                  <p className="text-lg text-gray-700 mb-6 font-hind leading-relaxed">
                    Preserve architectural heritage while adapting historic structures for contemporary use and relevance.
                  </p>

                  <h3 className="text-xl font-bold text-gray-900 mb-4 font-quicksand">
                    What We Deliver
                  </h3>
                  <ul className="space-y-3 mb-8">
                    <li className="flex items-start font-hind text-gray-700">
                      <CheckCircle className="mr-3 mt-1 text-jade-600 flex-shrink-0" size={20} />
                      <span>Comprehensive design documentation</span>
                    </li>
                    <li className="flex items-start font-hind text-gray-700">
                      <CheckCircle className="mr-3 mt-1 text-jade-600 flex-shrink-0" size={20} />
                      <span>3D visualizations and renderings</span>
                    </li>
                    <li className="flex items-start font-hind text-gray-700">
                      <CheckCircle className="mr-3 mt-1 text-jade-600 flex-shrink-0" size={20} />
                      <span>Technical drawings and specifications</span>
                    </li>
                    <li className="flex items-start font-hind text-gray-700">
                      <CheckCircle className="mr-3 mt-1 text-jade-600 flex-shrink-0" size={20} />
                      <span>Project coordination and supervision</span>
                    </li>
                    <li className="flex items-start font-hind text-gray-700">
                      <CheckCircle className="mr-3 mt-1 text-jade-600 flex-shrink-0" size={20} />
                      <span>Post-completion support</span>
                    </li>
                  </ul>

                  <Link
                    href="/contact"
                    className="inline-flex items-center px-6 py-3 bg-jade-600 text-white rounded-lg hover:bg-jade-700 transition-colors duration-200 font-hind font-medium"
                  >
                    Discuss Your Heritage Conservation Project
                    <ArrowRight className="ml-2" size={18} />
                  </Link>
                </div>

                <div className="bg-gradient-to-br from-jade-500 to-jade-700 p-12 flex items-center justify-center">
                  <div className="text-white">
                    <h3 className="text-2xl font-bold mb-6 font-quicksand">Our Process</h3>
                    <ol className="space-y-4 font-hind">
                      <li className="flex items-start">
                        <span className="flex-shrink-0 w-8 h-8 bg-white/20 rounded-full flex items-center justify-center mr-3 font-bold">1</span>
                        <div>
                          <strong>Consultation:</strong> Understand your requirements, budget, and timeline
                        </div>
                      </li>
                      <li className="flex items-start">
                        <span className="flex-shrink-0 w-8 h-8 bg-white/20 rounded-full flex items-center justify-center mr-3 font-bold">2</span>
                        <div>
                          <strong>Concept Development:</strong> Create initial designs and options
                        </div>
                      </li>
                      <li className="flex items-start">
                        <span className="flex-shrink-0 w-8 h-8 bg-white/20 rounded-full flex items-center justify-center mr-3 font-bold">3</span>
                        <div>
                          <strong>Design Development:</strong> Refine selected concept with details
                        </div>
                      </li>
                      <li className="flex items-start">
                        <span className="flex-shrink-0 w-8 h-8 bg-white/20 rounded-full flex items-center justify-center mr-3 font-bold">4</span>
                        <div>
                          <strong>Documentation:</strong> Prepare construction drawings and specs
                        </div>
                      </li>
                      <li className="flex items-start">
                        <span className="flex-shrink-0 w-8 h-8 bg-white/20 rounded-full flex items-center justify-center mr-3 font-bold">5</span>
                        <div>
                          <strong>Execution Support:</strong> Coordinate with contractors and supervise
                        </div>
                      </li>
                    </ol>
                  </div>
                </div>
              </div>
            </div>

            {/* Hospitality Design */}
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="bg-gradient-to-br from-seafoam to-jade-500 p-12 flex items-center justify-center order-2 lg:order-1">
                  <div className="text-white">
                    <h3 className="text-2xl font-bold mb-6 font-quicksand">Our Process</h3>
                    <ol className="space-y-4 font-hind">
                      <li className="flex items-start">
                        <span className="flex-shrink-0 w-8 h-8 bg-white/20 rounded-full flex items-center justify-center mr-3 font-bold">1</span>
                        <div>
                          <strong>Consultation:</strong> Understand your requirements, budget, and timeline
                        </div>
                      </li>
                      <li className="flex items-start">
                        <span className="flex-shrink-0 w-8 h-8 bg-white/20 rounded-full flex items-center justify-center mr-3 font-bold">2</span>
                        <div>
                          <strong>Concept Development:</strong> Create initial designs and options
                        </div>
                      </li>
                      <li className="flex items-start">
                        <span className="flex-shrink-0 w-8 h-8 bg-white/20 rounded-full flex items-center justify-center mr-3 font-bold">3</span>
                        <div>
                          <strong>Design Development:</strong> Refine selected concept with details
                        </div>
                      </li>
                      <li className="flex items-start">
                        <span className="flex-shrink-0 w-8 h-8 bg-white/20 rounded-full flex items-center justify-center mr-3 font-bold">4</span>
                        <div>
                          <strong>Documentation:</strong> Prepare construction drawings and specs
                        </div>
                      </li>
                      <li className="flex items-start">
                        <span className="flex-shrink-0 w-8 h-8 bg-white/20 rounded-full flex items-center justify-center mr-3 font-bold">5</span>
                        <div>
                          <strong>Execution Support:</strong> Coordinate with contractors and supervise
                        </div>
                      </li>
                    </ol>
                  </div>
                </div>

                <div className="p-12 order-1 lg:order-2">
                  <div className="w-16 h-16 bg-jade-100 rounded-full flex items-center justify-center mb-6">
                    <Building2 className="text-jade-600" size={32} />
                  </div>
                  <h2 className="text-4xl font-bold text-gray-900 mb-4 font-quicksand">
                    Hospitality Design
                  </h2>
                  <p className="text-lg text-gray-700 mb-6 font-hind leading-relaxed">
                    Create memorable hospitality experiences through architecture that delights guests and drives business.
                  </p>

                  <h3 className="text-xl font-bold text-gray-900 mb-4 font-quicksand">
                    What We Deliver
                  </h3>
                  <ul className="space-y-3 mb-8">
                    <li className="flex items-start font-hind text-gray-700">
                      <CheckCircle className="mr-3 mt-1 text-jade-600 flex-shrink-0" size={20} />
                      <span>Comprehensive design documentation</span>
                    </li>
                    <li className="flex items-start font-hind text-gray-700">
                      <CheckCircle className="mr-3 mt-1 text-jade-600 flex-shrink-0" size={20} />
                      <span>3D visualizations and renderings</span>
                    </li>
                    <li className="flex items-start font-hind text-gray-700">
                      <CheckCircle className="mr-3 mt-1 text-jade-600 flex-shrink-0" size={20} />
                      <span>Technical drawings and specifications</span>
                    </li>
                    <li className="flex items-start font-hind text-gray-700">
                      <CheckCircle className="mr-3 mt-1 text-jade-600 flex-shrink-0" size={20} />
                      <span>Project coordination and supervision</span>
                    </li>
                    <li className="flex items-start font-hind text-gray-700">
                      <CheckCircle className="mr-3 mt-1 text-jade-600 flex-shrink-0" size={20} />
                      <span>Post-completion support</span>
                    </li>
                  </ul>

                  <Link
                    href="/contact"
                    className="inline-flex items-center px-6 py-3 bg-jade-600 text-white rounded-lg hover:bg-jade-700 transition-colors duration-200 font-hind font-medium"
                  >
                    Discuss Your Hospitality Design Project
                    <ArrowRight className="ml-2" size={18} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 font-quicksand">
              Our Approach
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-seafoam-light p-8 rounded-xl border-2 border-jade-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-4 font-quicksand">
                Client-Centric Design
              </h3>
              <p className="text-gray-700 font-hind leading-relaxed">
                Every project begins with listening. We invest time understanding your needs, preferences, and
                constraints to deliver solutions that truly work for you.
              </p>
            </div>

            <div className="bg-seafoam-light p-8 rounded-xl border-2 border-jade-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-4 font-quicksand">
                Technical Excellence
              </h3>
              <p className="text-gray-700 font-hind leading-relaxed">
                Our team combines creative vision with technical rigor, ensuring designs that are both inspiring
                and buildable within budget and timeline.
              </p>
            </div>

            <div className="bg-seafoam-light p-8 rounded-xl border-2 border-jade-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-4 font-quicksand">
                Collaborative Process
              </h3>
              <p className="text-gray-700 font-hind leading-relaxed">
                We believe in transparent communication and collaborative decision-making throughout the project
                lifecycle.
              </p>
            </div>

            <div className="bg-seafoam-light p-8 rounded-xl border-2 border-jade-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-4 font-quicksand">
                Quality Assurance
              </h3>
              <p className="text-gray-700 font-hind leading-relaxed">
                Rigorous quality checks at every stage ensure the final outcome matches our exacting standards
                and your expectations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Project Statistics */}
      <section className="py-20 bg-gradient-to-br from-jade-600 to-jade-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 font-quicksand">
              Project Statistics
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
            <div className="text-center">
              <div className="text-5xl font-bold mb-2 font-quicksand">46+</div>
              <div className="text-jade-100 font-hind">Total Projects</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold mb-2 font-quicksand">18</div>
              <div className="text-jade-100 font-hind">Residential</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold mb-2 font-quicksand">13</div>
              <div className="text-jade-100 font-hind">Commercial</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold mb-2 font-quicksand">9</div>
              <div className="text-jade-100 font-hind">Institutional</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold mb-2 font-quicksand">478k</div>
              <div className="text-jade-100 font-hind">Total Sq.ft</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 font-quicksand">
            Ready to Begin?
          </h2>
          <p className="text-xl text-gray-700 mb-8 font-hind">
            Tell us about your project and let's explore how we can help bring your vision to life.
          </p>
          <Link
            href="/contact"
            className="inline-block px-8 py-3 bg-jade-600 text-white rounded-lg hover:bg-jade-700 transition-colors duration-200 font-hind font-medium text-lg shadow-lg"
          >
            Get a Free Consultation
          </Link>
        </div>
      </section>
    </div>
  );
}
