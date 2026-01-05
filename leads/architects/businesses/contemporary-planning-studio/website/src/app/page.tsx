import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import BackgroundPaths from '@/components/BackgroundPaths';
import DottedSurface from '@/components/DottedSurface';
import styles from './page.module.css';

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className={styles.hero}>
        <BackgroundPaths />
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>Contemporary Planning Studio</h1>
          <p className={styles.heroSubtitle}>Transforming Spaces with Neo-Classical Design</p>
          <div className={styles.heroButtons}>
            <Link href="/portfolio" className="btn btn-primary btn-lg">
              View Projects
            </Link>
            <Link href="/contact" className="btn btn-secondary btn-lg">
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className={`section ${styles.services}`}>
        <div className="container">
          <h2 className="text-center">Our Services</h2>
          <p className={`text-center text-muted ${styles.sectionDesc}`}>
            Comprehensive architectural solutions tailored to your vision
          </p>

          <div className={styles.servicesGrid}>
            <div className={styles.serviceCard}>
              <div className={styles.serviceIcon}>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3>Healthcare Architecture</h3>
              <p>Expert healthcare architecture solutions for your project with innovative design principles</p>
            </div>

            <div className={styles.serviceCard}>
              <div className={styles.serviceIcon}>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
              </div>
              <h3>Residential Design</h3>
              <p>Expert residential design solutions that create perfect living spaces for modern families</p>
            </div>

            <div className={styles.serviceCard}>
              <div className={styles.serviceIcon}>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3>Commercial Spaces</h3>
              <p>Expert commercial spaces design that enhances business environments and productivity</p>
            </div>
          </div>

          <div className={styles.ctaCenter}>
            <Link href="/services" className="btn btn-secondary">
              All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className={`section ${styles.portfolio}`}>
        <DottedSurface density="low" />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <h2 className="text-center">Featured Projects</h2>
          <p className={`text-center text-muted ${styles.sectionDesc}`}>
            Explore our portfolio of award-winning architectural designs
          </p>

          <div className={styles.projectGrid}>
            <div className={styles.projectCard}>
              <div className={styles.projectImage}>
                <Image
                  src="/images/project-1.png"
                  alt="Modern Family Residence"
                  width={600}
                  height={400}
                />
                <div className={styles.projectOverlay}>
                  <span className={styles.projectBadge}>Residential</span>
                </div>
              </div>
              <div className={styles.projectInfo}>
                <h3>Modern Family Residence</h3>
                <p>Contemporary design blending comfort with elegance</p>
              </div>
            </div>

            <div className={styles.projectCard}>
              <div className={styles.projectImage}>
                <Image
                  src="/images/project-2.png"
                  alt="Corporate Headquarters"
                  width={600}
                  height={400}
                />
                <div className={styles.projectOverlay}>
                  <span className={styles.projectBadge}>Commercial</span>
                </div>
              </div>
              <div className={styles.projectInfo}>
                <h3>Corporate Headquarters</h3>
                <p>Modern commercial space with sustainable design</p>
              </div>
            </div>

            <div className={styles.projectCard}>
              <div className={styles.projectImage}>
                <Image
                  src="/images/project-3.png"
                  alt="Boutique Office"
                  width={600}
                  height={400}
                />
                <div className={styles.projectOverlay}>
                  <span className={styles.projectBadge}>Commercial</span>
                </div>
              </div>
              <div className={styles.projectInfo}>
                <h3>Boutique Office</h3>
                <p>Contemporary urban development with smart integration</p>
              </div>
            </div>
          </div>

          <div className={styles.ctaCenter}>
            <Link href="/portfolio" className="btn btn-primary btn-lg">
              View All Projects
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className={styles.stats}>
        <div className="container">
          <div className={styles.statsGrid}>
            <div className={styles.statItem}>
              <div className={styles.statNumber}>89+</div>
              <div className={styles.statLabel}>Projects Completed</div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statNumber}>24</div>
              <div className={styles.statLabel}>Years Experience</div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statNumber}>7</div>
              <div className={styles.statLabel}>Team Members</div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statNumber}>95%</div>
              <div className={styles.statLabel}>Client Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={`section ${styles.cta}`}>
        <BackgroundPaths />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <h2 className="text-center">Ready to Start Your Project?</h2>
          <p className={`text-center ${styles.ctaDesc}`}>
            Let's collaborate to bring your architectural vision to life. Contact us today for a free consultation.
          </p>
          <div className={styles.ctaButtons}>
            <Link href="/contact" className="btn btn-primary btn-lg">
              Schedule Consultation
            </Link>
            <a href="tel:+911159393749" className="btn btn-secondary btn-lg">
              Call Now
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
