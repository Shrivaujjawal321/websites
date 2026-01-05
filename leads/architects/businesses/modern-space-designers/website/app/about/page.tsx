import Image from "next/image";
import { Award, Users, Target, Lightbulb } from "lucide-react";

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-32 bg-gradient-to-b from-sage/5 to-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-unna text-5xl md:text-6xl lg:text-7xl font-bold text-forest mb-6">
              About Modern Space Designers
            </h1>
            <p className="font-poppins text-xl md:text-2xl text-forest/80 leading-relaxed">
              Timeless architecture rooted in contextual sensitivity
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="relative h-[400px] lg:h-[600px] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80"
                alt="Modern Space Designers office"
                fill
                className="object-cover"
              />
            </div>
            <div className="space-y-6">
              <h2 className="font-unna text-4xl md:text-5xl font-bold text-forest">
                Our Story
              </h2>
              <div className="space-y-4 font-poppins text-lg text-forest/80 leading-relaxed">
                <p>
                  With 23 years of architectural excellence in Defence Colony, Modern Space Designers has been at the forefront of creating spaces that inspire and endure. Our journey began with a simple vision: to transform architectural concepts into living realities that resonate with the people who inhabit them.
                </p>
                <p>
                  Specializing in Residential Design and Educational Spaces, we have built a reputation for contextual sensitivity and timeless design. Each project is a unique collaboration between our team's expertise and our clients' vision, resulting in structures that are both functional and aesthetically compelling.
                </p>
                <p>
                  Our approach combines traditional architectural principles with contemporary innovation, ensuring that every space we create stands the test of time while meeting the evolving needs of modern living and learning.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-sage to-eucalyptus text-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            <div className="text-center">
              <div className="font-unna text-5xl md:text-6xl font-bold mb-2">23</div>
              <div className="font-poppins text-lg text-white/90">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="font-unna text-5xl md:text-6xl font-bold mb-2">50+</div>
              <div className="font-poppins text-lg text-white/90">Projects Completed</div>
            </div>
            <div className="text-center">
              <div className="font-unna text-5xl md:text-6xl font-bold mb-2">2</div>
              <div className="font-poppins text-lg text-white/90">Specializations</div>
            </div>
            <div className="text-center">
              <div className="font-unna text-5xl md:text-6xl font-bold mb-2">100%</div>
              <div className="font-poppins text-lg text-white/90">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-unna text-4xl md:text-5xl lg:text-6xl font-bold text-forest mb-4">
              Our Values
            </h2>
            <p className="font-poppins text-lg text-forest/70 max-w-2xl mx-auto">
              The principles that guide every project we undertake
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="group text-center p-8 rounded-2xl bg-gradient-to-b from-sage/5 to-transparent hover:from-sage/10 transition-all duration-300">
              <div className="w-16 h-16 bg-sage/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-sage group-hover:scale-110 transition-all duration-300">
                <Award className="w-8 h-8 text-sage group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-unna text-2xl font-bold text-forest mb-4">
                Excellence
              </h3>
              <p className="font-poppins text-forest/70 leading-relaxed">
                We pursue the highest standards in every aspect of our work, from initial concept to final execution.
              </p>
            </div>

            <div className="group text-center p-8 rounded-2xl bg-gradient-to-b from-sage/5 to-transparent hover:from-sage/10 transition-all duration-300">
              <div className="w-16 h-16 bg-sage/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-sage group-hover:scale-110 transition-all duration-300">
                <Lightbulb className="w-8 h-8 text-sage group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-unna text-2xl font-bold text-forest mb-4">
                Innovation
              </h3>
              <p className="font-poppins text-forest/70 leading-relaxed">
                We embrace new technologies and methodologies while respecting timeless design principles.
              </p>
            </div>

            <div className="group text-center p-8 rounded-2xl bg-gradient-to-b from-sage/5 to-transparent hover:from-sage/10 transition-all duration-300">
              <div className="w-16 h-16 bg-sage/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-sage group-hover:scale-110 transition-all duration-300">
                <Users className="w-8 h-8 text-sage group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-unna text-2xl font-bold text-forest mb-4">
                Collaboration
              </h3>
              <p className="font-poppins text-forest/70 leading-relaxed">
                We believe the best results come from close partnership with our clients and stakeholders.
              </p>
            </div>

            <div className="group text-center p-8 rounded-2xl bg-gradient-to-b from-sage/5 to-transparent hover:from-sage/10 transition-all duration-300">
              <div className="w-16 h-16 bg-sage/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-sage group-hover:scale-110 transition-all duration-300">
                <Target className="w-8 h-8 text-sage group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-unna text-2xl font-bold text-forest mb-4">
                Purpose
              </h3>
              <p className="font-poppins text-forest/70 leading-relaxed">
                Every design decision is made with clear intention and contextual awareness.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Design Philosophy */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-white to-sage/5">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-unna text-4xl md:text-5xl lg:text-6xl font-bold text-forest mb-6">
                Design Philosophy
              </h2>
              <p className="font-poppins text-xl text-forest/80 leading-relaxed">
                Industrial Chic meets timeless elegance
              </p>
            </div>

            <div className="space-y-8">
              <div className="p-8 bg-white rounded-2xl shadow-lg border border-sage/10">
                <h3 className="font-unna text-2xl font-bold text-forest mb-4">
                  Contextual Sensitivity
                </h3>
                <p className="font-poppins text-lg text-forest/70 leading-relaxed">
                  We believe that great architecture responds to its environment, culture, and the people it serves. Our designs are deeply rooted in understanding the context in which they exist.
                </p>
              </div>

              <div className="p-8 bg-white rounded-2xl shadow-lg border border-sage/10">
                <h3 className="font-unna text-2xl font-bold text-forest mb-4">
                  Functional Beauty
                </h3>
                <p className="font-poppins text-lg text-forest/70 leading-relaxed">
                  Form follows function, but both must work in harmony. We create spaces that are not only visually striking but also serve their intended purpose flawlessly.
                </p>
              </div>

              <div className="p-8 bg-white rounded-2xl shadow-lg border border-sage/10">
                <h3 className="font-unna text-2xl font-bold text-forest mb-4">
                  Sustainable Design
                </h3>
                <p className="font-poppins text-lg text-forest/70 leading-relaxed">
                  We integrate sustainable practices into our design process, creating buildings that are environmentally responsible and resource-efficient throughout their lifecycle.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-unna text-4xl md:text-5xl lg:text-6xl font-bold text-forest mb-6">
              Our Location
            </h2>
            <p className="font-poppins text-xl text-forest/70">
              Based in Defence Colony, Delhi NCR
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-sage/5 to-eucalyptus/5 p-8 md:p-12 rounded-2xl border border-sage/10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-unna text-2xl font-bold text-forest mb-4">
                    Visit Our Office
                  </h3>
                  <div className="space-y-3 font-poppins text-forest/80">
                    <p>Defence Colony</p>
                    <p>Delhi NCR</p>
                    <p className="pt-4">
                      <span className="font-semibold text-forest">Phone:</span><br />
                      +91-11-44275103
                    </p>
                    <p>
                      <span className="font-semibold text-forest">Email:</span><br />
                      info@modernspacedesi.com
                    </p>
                  </div>
                </div>
                <div className="relative h-64 md:h-auto min-h-[300px] rounded-xl overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80"
                    alt="Defence Colony location"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
