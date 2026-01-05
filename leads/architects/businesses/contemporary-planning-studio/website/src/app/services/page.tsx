import React from 'react';
import Link from 'next/link';
import BackgroundPaths from '@/components/BackgroundPaths';
import DottedSurface from '@/components/DottedSurface';
import styles from './page.module.css';

export const metadata = {
  title: 'Services | Contemporary Planning Studio',
  description: 'Comprehensive architectural services including Healthcare Architecture, Residential Design, and Commercial Spaces.',
};

export default function Services() {
  const services = [
    {
      title: 'Healthcare Architecture',
      description: 'Professional healthcare architecture services delivered with expertise, innovation, and attention to detail that defines Contemporary Planning Studio.',
      features: [
        'Comprehensive design documentation',
        '3D visualizations and renderings',
        'Project coordination and supervision',
        'Regulatory compliance and approvals',
        'Sustainable and efficient design solutions',
      ],
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      ),
    },
    {
      title: 'Residential Design',
      description: 'Professional residential design services delivered with expertise, innovation, and attention to detail that defines Contemporary Planning Studio.',
      features: [
        'Comprehensive design documentation',
        '3D visualizations and renderings',
        'Project coordination and supervision',
        'Interior design consultation',
        'Landscape integration',
      ],
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      ),
    },
    {
      title: 'Commercial Spaces',
      description: 'Professional commercial spaces services delivered with expertise, innovation, and attention to detail that defines Contemporary Planning Studio.',
      features: [
        'Comprehensive design documentation',
        '3D visualizations and renderings',
        'Project coordination and supervision',
        'Brand identity integration',
        'Space optimization strategies',
      ],
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className={styles.hero}>
        <BackgroundPaths />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <h1 className="text-center">Our Services</h1>
          <p className={`text-center ${styles.heroDesc}`}>
            Comprehensive architectural services tailored to meet your unique requirements
          </p>
        </div>
      </section>

      {/* Services Section */}
      <section className="section">
        <div className="container">
          <div className={styles.servicesWrapper}>
            {services.map((service, index) => (
              <div key={index} className={styles.serviceCard}>
                <div className={styles.serviceIcon}>{service.icon}</div>
                <div className={styles.serviceContent}>
                  <h2>{service.title}</h2>
                  <p className={styles.serviceDesc}>{service.description}</p>
                  <h3>What We Deliver</h3>
                  <ul className={styles.featureList}>
                    {service.features.map((feature, idx) => (
                      <li key={idx}>{feature}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className={`section ${styles.process}`}>
        <DottedSurface density="medium" />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <h2 className="text-center">Our Process</h2>
          <p className={`text-center text-muted ${styles.sectionDesc}`}>
            A systematic approach to delivering exceptional results
          </p>
          <div className={styles.processGrid}>
            <div className={styles.processStep}>
              <div className={styles.stepNumber}>01</div>
              <h3>Consultation</h3>
              <p>We begin by understanding your vision, requirements, and constraints through detailed discussions.</p>
            </div>
            <div className={styles.processStep}>
              <div className={styles.stepNumber}>02</div>
              <h3>Design Development</h3>
              <p>Our team creates comprehensive design solutions with detailed drawings and 3D visualizations.</p>
            </div>
            <div className={styles.processStep}>
              <div className={styles.stepNumber}>03</div>
              <h3>Documentation</h3>
              <p>We prepare complete construction documents and assist with regulatory approvals.</p>
            </div>
            <div className={styles.processStep}>
              <div className={styles.stepNumber}>04</div>
              <h3>Execution</h3>
              <p>We provide ongoing support and supervision to ensure faithful implementation of the design.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={`section ${styles.cta}`}>
        <div className="container">
          <h2 className="text-center">Start Your Project Today</h2>
          <p className={`text-center ${styles.ctaDesc}`}>
            Contact us to discuss your requirements and get a free consultation
          </p>
          <div className={styles.ctaButtons}>
            <Link href="/contact" className="btn btn-primary btn-lg">
              Contact Us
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
