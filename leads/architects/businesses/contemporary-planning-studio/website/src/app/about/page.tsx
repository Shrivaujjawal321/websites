import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import DottedSurface from '@/components/DottedSurface';
import styles from './page.module.css';

export const metadata = {
  title: 'About | Contemporary Planning Studio',
  description: 'Learn about Contemporary Planning Studio - 24 years of architectural excellence in Okhla, Delhi NCR.',
};

export default function About() {
  return (
    <>
      {/* Hero Section */}
      <section className={styles.hero}>
        <DottedSurface density="low" />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <h1 className="text-center">About Contemporary Planning Studio</h1>
          <p className={`text-center ${styles.heroDesc}`}>
            Crafting architectural excellence for over two decades
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="section">
        <div className="container">
          <div className={styles.contentGrid}>
            <div className={styles.content}>
              <h2>Our Story</h2>
              <p>
                Contemporary Planning Studio was founded with a singular vision: to create architecture that transcends
                the ordinary and enriches lives. Based in Okhla, we have spent 24 years transforming this vision into
                reality through thoughtful design and meticulous execution.
              </p>
              <p>
                Our approach is rooted in human-centric design focused on user experience. We believe that great
                architecture should not only be visually stunning but also functional, sustainable, and responsive to
                the needs of its users.
              </p>
              <p>
                Over the years, we have built a reputation for delivering innovative solutions across residential,
                commercial, and healthcare sectors. Each project is an opportunity to push boundaries and explore new
                possibilities in architectural design.
              </p>
            </div>
            <div className={styles.imageWrapper}>
              <Image
                src="/images/about-hero.png"
                alt="About Contemporary Planning Studio"
                width={600}
                height={700}
                className={styles.image}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Credentials Section */}
      <section className={`section ${styles.credentials}`}>
        <div className="container">
          <h2 className="text-center">Our Credentials</h2>
          <div className={styles.credentialsGrid}>
            <div className={styles.credentialCard}>
              <div className={styles.credentialIcon}>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
              </div>
              <h3>89+ Projects</h3>
              <p>Successfully completed projects across diverse sectors</p>
            </div>

            <div className={styles.credentialCard}>
              <div className={styles.credentialIcon}>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3>24 Years</h3>
              <p>Of architectural excellence and innovation</p>
            </div>

            <div className={styles.credentialCard}>
              <div className={styles.credentialIcon}>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3>7 Team Members</h3>
              <p>Dedicated professionals committed to excellence</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section">
        <div className="container">
          <h2 className="text-center">Our Values</h2>
          <p className={`text-center text-muted ${styles.sectionDesc}`}>
            The principles that guide our work
          </p>
          <div className={styles.valuesGrid}>
            <div className={styles.valueCard}>
              <h3>Innovation</h3>
              <p>We constantly explore new ideas and technologies to deliver cutting-edge architectural solutions.</p>
            </div>
            <div className={styles.valueCard}>
              <h3>Quality</h3>
              <p>Excellence in every detail, from initial concept to final execution, is our unwavering commitment.</p>
            </div>
            <div className={styles.valueCard}>
              <h3>Sustainability</h3>
              <p>We design with the future in mind, creating spaces that are environmentally responsible and efficient.</p>
            </div>
            <div className={styles.valueCard}>
              <h3>Collaboration</h3>
              <p>We work closely with clients to understand their vision and bring it to life through partnership.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={`section ${styles.cta}`}>
        <div className="container">
          <h2 className="text-center">Let's Work Together</h2>
          <p className={`text-center ${styles.ctaDesc}`}>
            Ready to start your next project? Contact us to discuss how we can help.
          </p>
          <div className={styles.ctaButtons}>
            <Link href="/contact" className="btn btn-primary btn-lg">
              Get In Touch
            </Link>
            <Link href="/portfolio" className="btn btn-secondary btn-lg">
              View Portfolio
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
