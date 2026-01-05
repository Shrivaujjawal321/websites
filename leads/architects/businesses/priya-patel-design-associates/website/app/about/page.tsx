"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Award, Target, Users, Heart, Building2, Lightbulb } from 'lucide-react';

const AboutPage = () => {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-frenchrose-50 to-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-5xl md:text-6xl font-heading font-bold text-gray-900 mb-6">
              About Us
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 font-body">
              Two decades of architectural excellence, innovation, and commitment to creating spaces that inspire
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-heading font-bold text-gray-900 mb-6">
                Our Story
              </h2>
              <p className="text-lg text-gray-600 font-body mb-4">
                Founded in 2004, Priya Patel Design Associates has been at the forefront of architectural innovation in Defence Colony and beyond. With a passion for creating spaces that seamlessly blend functionality with aesthetic appeal, we have established ourselves as a trusted name in the architectural community.
              </p>
              <p className="text-lg text-gray-600 font-body mb-4">
                Over the past 20 years, we've completed more than 45 projects across various sectors including residential, commercial, and institutional spaces. Our commitment to excellence has earned us 5 industry awards and the trust of countless clients.
              </p>
              <p className="text-lg text-gray-600 font-body">
                Led by Principal Architect Priya Patel, our team of 7 dedicated professionals brings together diverse expertise and a shared vision of creating architectural landmarks that stand the test of time.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative h-96 rounded-2xl overflow-hidden shadow-2xl"
            >
              <img
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop"
                alt="Modern office"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-gray-900 mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto font-body">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ValueCard
              icon={<Award className="w-12 h-12 text-frenchrose-600" />}
              title="Excellence"
              description="We pursue the highest standards in every project, ensuring exceptional quality and attention to detail."
            />
            <ValueCard
              icon={<Lightbulb className="w-12 h-12 text-frenchrose-600" />}
              title="Innovation"
              description="We embrace new technologies and creative solutions to push the boundaries of architectural design."
            />
            <ValueCard
              icon={<Users className="w-12 h-12 text-frenchrose-600" />}
              title="Collaboration"
              description="We work closely with clients, consultants, and contractors to achieve shared goals."
            />
            <ValueCard
              icon={<Heart className="w-12 h-12 text-frenchrose-600" />}
              title="Sustainability"
              description="We design with environmental responsibility, creating spaces that are both beautiful and sustainable."
            />
            <ValueCard
              icon={<Target className="w-12 h-12 text-frenchrose-600" />}
              title="Integrity"
              description="We maintain the highest ethical standards and transparency in all our professional relationships."
            />
            <ValueCard
              icon={<Building2 className="w-12 h-12 text-frenchrose-600" />}
              title="Functionality"
              description="We create designs that not only look beautiful but work perfectly for their intended purpose."
            />
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-gray-900 mb-4">
              Our Leadership
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto font-body">
              Meet the visionaries behind our success
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <TeamMemberCard
              name="Priya Patel"
              role="Principal Architect"
              image="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=500&fit=crop"
              bio="With over 20 years of experience, Priya leads our firm with a vision for innovative and sustainable architecture."
            />
            <TeamMemberCard
              name="Rajesh Kumar"
              role="Senior Architect"
              image="https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=400&h=500&fit=crop"
              bio="Specializing in commercial and institutional projects, Rajesh brings technical excellence to every design."
            />
            <TeamMemberCard
              name="Anita Sharma"
              role="Design Lead"
              image="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=500&fit=crop"
              bio="Anita's creative vision and attention to detail ensure our projects are both beautiful and functional."
            />
          </div>
        </div>
      </section>

      {/* Professional Affiliations */}
      <section className="py-20 bg-frenchrose-600 text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
              Professional Affiliations
            </h2>
            <p className="text-xl opacity-90 font-body">
              Proud members of leading architectural organizations
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="text-center p-6 bg-white/10 rounded-xl backdrop-blur-sm">
              <h3 className="text-2xl font-heading font-bold mb-2">IIID</h3>
              <p className="font-body opacity-90">Institute of Indian Interior Designers</p>
            </div>
            <div className="text-center p-6 bg-white/10 rounded-xl backdrop-blur-sm">
              <h3 className="text-2xl font-heading font-bold mb-2">IIA</h3>
              <p className="font-body opacity-90">Indian Institute of Architects</p>
            </div>
            <div className="text-center p-6 bg-white/10 rounded-xl backdrop-blur-sm">
              <h3 className="text-2xl font-heading font-bold mb-2">IGBC</h3>
              <p className="font-body opacity-90">Indian Green Building Council</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="text-4xl font-heading font-bold text-gray-900 mb-6">
              Let's Create Something Amazing Together
            </h2>
            <p className="text-xl text-gray-600 font-body mb-8">
              Ready to start your architectural journey with us?
            </p>
            <a
              href="/contact"
              className="inline-block px-8 py-4 bg-frenchrose-600 hover:bg-frenchrose-700 text-white rounded-full font-body font-semibold transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              Get in Touch
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

const ValueCard = ({ icon, title, description }: any) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="p-8 bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300"
  >
    <div className="mb-4">{icon}</div>
    <h3 className="text-2xl font-heading font-bold text-gray-900 mb-3">{title}</h3>
    <p className="text-gray-600 font-body">{description}</p>
  </motion.div>
);

const TeamMemberCard = ({ name, role, image, bio }: any) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
  >
    <div className="relative h-80 overflow-hidden">
      <img src={image} alt={name} className="w-full h-full object-cover" />
    </div>
    <div className="p-6">
      <h3 className="text-2xl font-heading font-bold text-gray-900 mb-1">{name}</h3>
      <p className="text-frenchrose-600 font-body font-semibold mb-3">{role}</p>
      <p className="text-gray-600 font-body">{bio}</p>
    </div>
  </motion.div>
);

export default AboutPage;
