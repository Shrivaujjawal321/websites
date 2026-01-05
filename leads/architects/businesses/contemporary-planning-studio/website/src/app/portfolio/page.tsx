import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import DottedSurface from '@/components/DottedSurface';
import styles from './page.module.css';

export const metadata = {
  title: 'Portfolio | Contemporary Planning Studio',
  description: 'Explore our collection of 89+ projects spanning residential, commercial, and institutional architecture.',
};

export default function Portfolio() {
  const projects = [
    {
      title: 'Modern Family Residence',
      category: 'Residential',
      location: 'Okhla',
      image: '/images/project-1.png',
      description: 'A contemporary family home designed with focus on natural light and open spaces.',
    },
    {
      title: 'Corporate Headquarters',
      category: 'Commercial',
      location: 'Delhi',
      image: '/images/project-2.png',
      description: 'State-of-the-art office building featuring sustainable design principles.',
    },
    {
      title: 'Boutique Office',
      category: 'Commercial',
      location: 'Gurgaon',
      image: '/images/project-3.png',
      description: 'Modern commercial space optimized for collaborative work environments.',
    },
    {
      title: 'Luxury Apartment',
      category: 'Residential',
      location: 'Noida',
      image: '/images/project-4.png',
      description: 'High-end residential project blending luxury with functionality.',
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className={styles.hero}>
        <DottedSurface density="low" />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <h1 className="text-center">Our Portfolio</h1>
          <p className={`text-center ${styles.heroDesc}`}>
            Explore our collection of 89+ projects spanning residential, commercial, and institutional architecture
          </p>
        </div>
      </section>

      {/* Stats Banner */}
      <section className={styles.statsBanner}>
        <div className="container">
          <div className={styles.statsGrid}>
            <div className={styles.statItem}>
              <div className={styles.statNumber}>89+</div>
              <div className={styles.statLabel}>Completed Projects</div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statNumber}>24</div>
              <div className={styles.statLabel}>Years of Experience</div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statNumber}>3</div>
              <div className={styles.statLabel}>Service Categories</div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="section">
        <div className="container">
          <div className={styles.projectsGrid}>
            {projects.map((project, index) => (
              <article key={index} className={styles.projectCard}>
                <div className={styles.projectImage}>
                  <Image
                    src={project.image}
                    alt={project.title}
                    width={600}
                    height={450}
                  />
                  <div className={styles.projectOverlay}>
                    <span className={styles.projectCategory}>{project.category}</span>
                  </div>
                </div>
                <div className={styles.projectInfo}>
                  <h3>{project.title}</h3>
                  <p className={styles.projectLocation}>{project.location}</p>
                  <p className={styles.projectDesc}>{project.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className={`section ${styles.categories}`}>
        <div className="container">
          <h2 className="text-center">Project Categories</h2>
          <p className={`text-center text-muted ${styles.sectionDesc}`}>
            We specialize in diverse architectural sectors
          </p>
          <div className={styles.categoriesGrid}>
            <div className={styles.categoryCard}>
              <div className={styles.categoryIcon}>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
              </div>
              <h3>Residential</h3>
              <p>Modern homes and apartments designed for comfortable living</p>
            </div>
            <div className={styles.categoryCard}>
              <div className={styles.categoryIcon}>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3>Commercial</h3>
              <p>Offices and retail spaces optimized for business success</p>
            </div>
            <div className={styles.categoryCard}>
              <div className={styles.categoryIcon}>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3>Healthcare</h3>
              <p>Medical facilities designed for optimal patient care</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={`section ${styles.cta}`}>
        <div className="container">
          <h2 className="text-center">Interested in Our Work?</h2>
          <p className={`text-center ${styles.ctaDesc}`}>
            Let's discuss how we can bring your architectural vision to life
          </p>
          <div className={styles.ctaButtons}>
            <Link href="/contact" className="btn btn-primary btn-lg">
              Start Your Project
            </Link>
            <Link href="/services" className="btn btn-secondary btn-lg">
              Our Services
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
