"use client";

import { motion } from "framer-motion";
import { Award, Users, Target, Heart } from "lucide-react";

export default function About() {
  return (
    <main className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-copper-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-7xl font-heading font-bold text-copper-900 mb-6">
              About Us
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto">
              25 Years of Excellence in Sustainable Urban Design
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-heading font-bold text-copper-900 mb-6">
                Our Story
              </h2>
              <p className="text-lg text-gray-700 mb-4">
                Founded in 2000, Shweta Reddy Urban Designers has been at the forefront of sustainable architectural design for over two decades. Our journey began with a simple vision: to create spaces that harmonize with their environment while serving the communities they house.
              </p>
              <p className="text-lg text-gray-700 mb-4">
                Based in Rajouri Garden, we have grown from a small studio to a renowned architectural firm, completing over 150 projects across diverse sectors including landscape architecture, urban planning, commercial spaces, and educational facilities.
              </p>
              <p className="text-lg text-gray-700">
                Our commitment to traditional values blended with modern innovation has earned us 40+ prestigious awards and the trust of clients nationwide.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative h-96 rounded-2xl overflow-hidden shadow-2xl"
            >
              <img
                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&auto=format&fit=crop"
                alt="About Us"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-copper-900 mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The principles that guide every project we undertake
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <ValueCard
              icon={<Target className="w-12 h-12" />}
              title="Sustainability"
              description="We prioritize eco-friendly designs that minimize environmental impact and promote long-term sustainability."
            />
            <ValueCard
              icon={<Heart className="w-12 h-12" />}
              title="Cultural Respect"
              description="Our designs honor local traditions and cultural heritage while embracing contemporary aesthetics."
            />
            <ValueCard
              icon={<Users className="w-12 h-12" />}
              title="Community Focus"
              description="We create spaces that foster community engagement and enhance the quality of life for all users."
            />
            <ValueCard
              icon={<Award className="w-12 h-12" />}
              title="Excellence"
              description="We maintain the highest standards of quality and innovation in every aspect of our work."
            />
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-heading font-bold text-copper-900 mb-6">
              Our Design Philosophy
            </h2>
            <p className="text-xl text-gray-700 mb-8 leading-relaxed">
              "Sustainable design that respects environment and culture"
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              This philosophy drives everything we do. We believe that great architecture should not only be aesthetically pleasing but also environmentally responsible and culturally sensitive. Our approach combines traditional design wisdom with modern technology to create spaces that stand the test of time while meeting contemporary needs.
            </p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-copper-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
              Our Leadership
            </h2>
            <p className="text-xl text-copper-100 max-w-2xl mx-auto">
              Meet the visionaries behind our award-winning designs
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <TeamMember
              name="Shweta Reddy"
              role="Principal Architect"
              image="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop"
            />
            <TeamMember
              name="Rajesh Kumar"
              role="Lead Urban Planner"
              image="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&auto=format&fit=crop"
            />
            <TeamMember
              name="Priya Sharma"
              role="Design Director"
              image="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&auto=format&fit=crop"
            />
          </div>
        </div>
      </section>
    </main>
  );
}

function ValueCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all"
    >
      <div className="text-copper-600 mb-4">{icon}</div>
      <h3 className="text-xl font-heading font-bold text-copper-900 mb-3">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </motion.div>
  );
}

function TeamMember({ name, role, image }: { name: string; role: string; image: string }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="text-center"
    >
      <div className="relative w-48 h-48 mx-auto mb-4 rounded-full overflow-hidden border-4 border-white shadow-xl">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover"
        />
      </div>
      <h3 className="text-2xl font-heading font-bold mb-2">{name}</h3>
      <p className="text-copper-100">{role}</p>
    </motion.div>
  );
}
