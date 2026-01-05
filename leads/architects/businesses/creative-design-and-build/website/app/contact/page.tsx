'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CanvasReveal from '@/components/CanvasReveal';
import DottedSurface from '@/components/DottedSurface';
import AnimatedSection from '@/components/AnimatedSection';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: '',
    location: '',
    budget: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <main>
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
        <DottedSurface className="absolute inset-0" variant="light" overlay />
        <div className="absolute inset-0 bg-gradient-to-br from-sage-100 via-cream-100 to-sage-50 opacity-80" />

        <div className="container-custom relative z-10 pt-32 pb-16 text-center">
          <CanvasReveal revealFrom="top" delay={0.2}>
            <h1 className="font-heading text-sage-800 mb-6">Let's Start a Conversation</h1>
          </CanvasReveal>
          <AnimatedSection delay={0.4}>
            <p className="text-xl md:text-2xl text-sage-700 max-w-3xl mx-auto font-body">
              We'd love to hear about your project
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Information */}
            <AnimatedSection direction="left">
              <div className="space-y-8">
                <div>
                  <h2 className="font-heading text-sage-800 mb-6">Get in Touch</h2>
                  <p className="text-lg text-sage-700 font-body leading-relaxed">
                    Whether you're planning a new project or have questions about our services, we're here to help. Reach out to us through any of the channels below.
                  </p>
                </div>

                {/* Office Address */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-sage-700 flex items-center justify-center text-cream-50">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-heading text-xl text-sage-800 mb-2">Office Address</h3>
                    <p className="text-sage-700 font-body">
                      Creative Design & Build<br />
                      Defence Colony<br />
                      Delhi NCR, India
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-sage-700 flex items-center justify-center text-cream-50">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-heading text-xl text-sage-800 mb-2">Phone</h3>
                    <p className="text-sage-700 font-body">
                      <a href="tel:+918788756958" className="hover:text-sage-900 transition-colors">+91-8788756958</a><br />
                      <a href="tel:+911197185644" className="hover:text-sage-900 transition-colors">+91-11-97185644</a>
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-sage-700 flex items-center justify-center text-cream-50">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-heading text-xl text-sage-800 mb-2">Email</h3>
                    <p className="text-sage-700 font-body break-all">
                      <a href="mailto:contact@creativedesigna@yahoo.com" className="hover:text-sage-900 transition-colors">
                        contact@creativedesigna@yahoo.com
                      </a>
                    </p>
                  </div>
                </div>

                {/* Business Hours */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-sage-700 flex items-center justify-center text-cream-50">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-heading text-xl text-sage-800 mb-2">Business Hours</h3>
                    <p className="text-sage-700 font-body">
                      Monday - Friday: 10:00 AM - 6:00 PM<br />
                      Saturday: 10:00 AM - 2:00 PM<br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            {/* Contact Form */}
            <AnimatedSection direction="right">
              <div className="bg-cream-100 p-8 lg:p-12">
                <h2 className="font-heading text-sage-800 mb-6">Send us a Message</h2>

                {submitted && (
                  <div className="mb-6 p-4 bg-sage-700 text-cream-50 font-body">
                    Thank you for reaching out! We've received your message and will contact you within 24 hours.
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sage-800 font-body mb-2">
                      Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-cream-50 border-2 border-sage-200 focus:border-sage-600 outline-none transition-colors font-body"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sage-800 font-body mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-cream-50 border-2 border-sage-200 focus:border-sage-600 outline-none transition-colors font-body"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sage-800 font-body mb-2">
                      Phone *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-cream-50 border-2 border-sage-200 focus:border-sage-600 outline-none transition-colors font-body"
                    />
                  </div>

                  <div>
                    <label htmlFor="projectType" className="block text-sage-800 font-body mb-2">
                      Project Type *
                    </label>
                    <select
                      id="projectType"
                      name="projectType"
                      required
                      value={formData.projectType}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-cream-50 border-2 border-sage-200 focus:border-sage-600 outline-none transition-colors font-body"
                    >
                      <option value="">Select project type</option>
                      <option value="residential">Residential</option>
                      <option value="commercial">Commercial</option>
                      <option value="institutional">Institutional</option>
                      <option value="hospitality">Hospitality</option>
                      <option value="landscape">Landscape Architecture</option>
                      <option value="urban">Urban Planning</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="location" className="block text-sage-800 font-body mb-2">
                      Project Location
                    </label>
                    <input
                      type="text"
                      id="location"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-cream-50 border-2 border-sage-200 focus:border-sage-600 outline-none transition-colors font-body"
                    />
                  </div>

                  <div>
                    <label htmlFor="budget" className="block text-sage-800 font-body mb-2">
                      Budget Range
                    </label>
                    <select
                      id="budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-cream-50 border-2 border-sage-200 focus:border-sage-600 outline-none transition-colors font-body"
                    >
                      <option value="">Select budget range</option>
                      <option value="under-25">Under ₹25 Lakhs</option>
                      <option value="25-50">₹25 - 50 Lakhs</option>
                      <option value="50-100">₹50 Lakhs - 1 Crore</option>
                      <option value="100-500">₹1 - 5 Crores</option>
                      <option value="above-500">Above ₹5 Crores</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sage-800 font-body mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-cream-50 border-2 border-sage-200 focus:border-sage-600 outline-none transition-colors font-body resize-none"
                    />
                  </div>

                  <button type="submit" className="w-full btn-primary">
                    Send Message
                  </button>
                </form>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-cream-100">
        <DottedSurface className="relative" variant="light" overlay>
          <div className="container-custom">
            <AnimatedSection className="text-center mb-16">
              <h2 className="font-heading text-sage-800 mb-4">Frequently Asked Questions</h2>
            </AnimatedSection>

            <div className="max-w-4xl mx-auto space-y-6">
              {[
                {
                  question: 'How do I start a project with Creative Design & Build?',
                  answer: 'Simply fill out the contact form or call us to schedule an initial consultation. We\'ll discuss your requirements, timeline, and budget to understand how we can help.'
                },
                {
                  question: 'Do you offer free consultations?',
                  answer: 'Yes, we offer a complimentary initial consultation to understand your project needs and explain our process and approach.'
                },
                {
                  question: 'What areas do you serve?',
                  answer: 'We primarily serve Delhi NCR including Defence Colony, but also take on projects across India based on scope and requirements.'
                },
                {
                  question: 'How long does a typical project take?',
                  answer: 'Project timelines vary based on scope and complexity. A residential project typically takes 8-12 months from design to completion, while larger commercial projects may take 18-24 months.'
                },
                {
                  question: 'What information should I prepare for the first meeting?',
                  answer: 'It\'s helpful to have your site details, approximate budget, timeline expectations, and any reference images or ideas you\'d like to share.'
                }
              ].map((faq, index) => (
                <AnimatedSection key={index} delay={index * 0.1}>
                  <div className="p-6 bg-cream-50 border-l-4 border-sage-700">
                    <h3 className="text-lg font-heading text-sage-800 mb-3">{faq.question}</h3>
                    <p className="text-sage-700 font-body leading-relaxed">{faq.answer}</p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </DottedSurface>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-sage-700 text-cream-50">
        <div className="container-custom text-center">
          <AnimatedSection>
            <h2 className="font-heading text-cream-50 mb-4">Prefer to Talk?</h2>
            <p className="text-xl text-sage-100 mb-8 max-w-2xl mx-auto font-body">
              Call us directly for immediate assistance
            </p>
            <a
              href="tel:+918788756958"
              className="inline-block px-12 py-4 bg-cream-50 text-sage-800 font-medium rounded-none hover:bg-cream-100 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 font-body uppercase tracking-wider text-sm"
            >
              +91-8788756958
            </a>
          </AnimatedSection>
        </div>
      </section>

      <Footer />
    </main>
  );
}
