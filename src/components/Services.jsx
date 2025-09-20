import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const Services = () => {
  const containerRef = useRef();
  const cardRefs = useRef([]);
  const buttonRefs = useRef([]);

  // Register ScrollTrigger plugin
  gsap.registerPlugin(ScrollTrigger);

  useGSAP(() => {
    const cards = cardRefs.current;
    const buttons = buttonRefs.current;

    // Set initial states
    gsap.set(cards, {
      opacity: 0,
      y: 50,
      scale: 0.9
    });


    gsap.set(buttons, {
      opacity: 0,
      x: -20
    });

    // Create main timeline for entrance animations
    const tl = gsap.timeline();

    // Animate cards with stagger effect
    tl.to(cards, {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.8,
      ease: "back.out(1.7)",
      stagger: 0.2
    })
    .to(buttons, {
      opacity: 1,
      x: 0,
      duration: 0.5,
      ease: "power2.out",
      stagger: 0.1
    }, "-=0.4");

    // Scroll-triggered animations for enhanced entrance
    ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top 80%",
      end: "bottom 20%",
      animation: tl,
      toggleActions: "play none none reverse"
    });

    // Enhanced hover effects for cards
    cards.forEach((card, index) => {
      if (!card) return;

      const cardElement = card;
      const buttonElement = buttons[index];

      // Card hover animation
      const cardHoverTl = gsap.timeline({ paused: true });

      cardHoverTl
        .to(cardElement, {
          y: -10,
          scale: 1.02,
          duration: 0.3,
          ease: "power2.out"
        })
        .to(cardElement.querySelector('.shadow-lg'), {
          boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
          duration: 0.3,
          ease: "power2.out"
        }, 0);


      // Button hover animation
      const buttonHoverTl = gsap.timeline({ paused: true });
      buttonHoverTl.to(buttonElement, {
        scale: 1.05,
        duration: 0.2,
        ease: "power2.out"
      });

      // Mouse enter handler
      const handleMouseEnter = () => {
        cardHoverTl.play();
        buttonHoverTl.play();
      };

      // Mouse leave handler
      const handleMouseLeave = () => {
        cardHoverTl.reverse();
        buttonHoverTl.reverse();
      };

      cardElement.addEventListener('mouseenter', handleMouseEnter);
      cardElement.addEventListener('mouseleave', handleMouseLeave);

      // Cleanup event listeners
      return () => {
        cardElement.removeEventListener('mouseenter', handleMouseEnter);
        cardElement.removeEventListener('mouseleave', handleMouseLeave);
      };
    });


  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="w-full">
      <div className="grid md:grid-cols-3 gap-8">
        <div
          ref={el => cardRefs.current[0] = el}
          className="bg-card-light dark:bg-card-dark rounded-lg shadow-lg overflow-hidden border border-border-light dark:border-border-dark cursor-pointer transition-all duration-300"
        >
          <img
            src="/our-services/patrick-perkins-3wylDrjxH-E-unsplash.jpg"
            alt="Home Cleaning"
            className="w-full h-32 object-cover"
          />
          <div className="text-primary mb-2 flex justify-start pl-6 pt-4">
            <span className="material-icons text-4xl">
              cleaning_services
            </span>
          </div>
          <div className="px-4 pb-4 pt-0 ">
            <h3 className="text-xl font-semibold mb-2">Home Cleaning</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">Comprehensive home cleaning services for all rooms and areas of your house.</p>
            <Link
              ref={el => buttonRefs.current[0] = el}
              className="text-primary font-semibold border border-primary py-2 px-4 rounded-lg hover:bg-primary hover:text-white transition-colors inline-block"
              to="/services/home-cleaning"
            >
              View Details
            </Link>
          </div>
        </div>

        <div
          ref={el => cardRefs.current[1] = el}
          className="bg-card-light dark:bg-card-dark rounded-lg shadow-lg overflow-hidden border border-border-light dark:border-border-dark cursor-pointer transition-all duration-300"
        >
          <img
            src="/our-services/nastuh-abootalebi-eHD8Y1Znfpk-unsplash.jpg"
            alt="Office Cleaning"
            className="w-full h-32 object-cover"
          />
          <div className="text-primary mb-2 flex justify-start pl-6 pt-4">
            <span className="material-icons text-4xl">
              business
            </span>
          </div>
          <div className="px-4 pb-4 pt-0 ">
            <h3 className="text-xl font-semibold mb-2">Office Cleaning</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">Professional cleaning services for offices and commercial spaces.</p>
            <Link
              ref={el => buttonRefs.current[1] = el}
              className="text-primary font-semibold border border-primary py-2 px-4 rounded-lg hover:bg-primary hover:text-white transition-colors inline-block"
              to="/services/office-cleaning"
            >
              View Details
            </Link>
          </div>
        </div>

        <div
          ref={el => cardRefs.current[2] = el}
          className="bg-card-light dark:bg-card-dark rounded-lg shadow-lg overflow-hidden border border-border-light dark:border-border-dark cursor-pointer transition-all duration-300"
        >
          <img
            src="/our-services/j-m-iZr_OQeT6O4-unsplash (1).jpg"
            alt="Carpet Cleaning"
            className="w-full h-32 object-cover"
          />
          <div className="text-primary mb-2 flex justify-start pl-6 pt-4">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
              className="text-4xl text-primary"
            >
              {/* Border */}
              <rect width="24" height="24" fill="transparent" stroke="currentColor" strokeWidth="1.5"/>

              {/* Inner border */}
              <rect x="2" y="2" width="20" height="20" fill="transparent" stroke="currentColor" strokeWidth="1"/>

              {/* Corner motifs */}
              <circle cx="4" cy="4" r="0.8" fill="currentColor"/>
              <circle cx="20" cy="4" r="0.8" fill="currentColor"/>
              <circle cx="4" cy="20" r="0.8" fill="currentColor"/>
              <circle cx="20" cy="20" r="0.8" fill="currentColor"/>

              {/* Center motif */}
              <circle cx="12" cy="12" r="1.5" fill="transparent" stroke="currentColor" strokeWidth="0.5"/>
              <circle cx="12" cy="12" r="0.5" fill="currentColor"/>

              {/* Side motifs */}
              <rect x="11.5" y="6" width="1" height="1" fill="currentColor"/>
              <rect x="11.5" y="17" width="1" height="1" fill="currentColor"/>
              <rect x="6" y="11.5" width="1" height="1" fill="currentColor"/>
              <rect x="17" y="11.5" width="1" height="1" fill="currentColor"/>

              {/* Simple fringe at bottom */}
              <g transform="translate(0,22)">
                <rect x="2.5" y="0" width="0.3" height="1.5" fill="currentColor"/>
                <rect x="3.5" y="0" width="0.3" height="1.5" fill="currentColor"/>
                <rect x="4.5" y="0" width="0.3" height="1.5" fill="currentColor"/>
                <rect x="5.5" y="0" width="0.3" height="1.5" fill="currentColor"/>
                <rect x="6.5" y="0" width="0.3" height="1.5" fill="currentColor"/>
                <rect x="7.5" y="0" width="0.3" height="1.5" fill="currentColor"/>
                <rect x="8.5" y="0" width="0.3" height="1.5" fill="currentColor"/>
                <rect x="9.5" y="0" width="0.3" height="1.5" fill="currentColor"/>
                <rect x="10.5" y="0" width="0.3" height="1.5" fill="currentColor"/>
                <rect x="11.5" y="0" width="0.3" height="1.5" fill="currentColor"/>
                <rect x="12.5" y="0" width="0.3" height="1.5" fill="currentColor"/>
                <rect x="13.5" y="0" width="0.3" height="1.5" fill="currentColor"/>
                <rect x="14.5" y="0" width="0.3" height="1.5" fill="currentColor"/>
                <rect x="15.5" y="0" width="0.3" height="1.5" fill="currentColor"/>
                <rect x="16.5" y="0" width="0.3" height="1.5" fill="currentColor"/>
                <rect x="17.5" y="0" width="0.3" height="1.5" fill="currentColor"/>
                <rect x="18.5" y="0" width="0.3" height="1.5" fill="currentColor"/>
                <rect x="19.5" y="0" width="0.3" height="1.5" fill="currentColor"/>
                <rect x="20.5" y="0" width="0.3" height="1.5" fill="currentColor"/>
              </g>
            </svg>
          </div>
          <div className="p-4 pt-0">
            <h3 className="text-xl font-semibold mb-2">Carpet Cleaning</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">Professional carpet cleaning services to remove dirt, stains, and allergens.</p>
            <Link
              ref={el => buttonRefs.current[2] = el}
              className="text-primary font-semibold border border-primary py-2 px-4 rounded-lg hover:bg-primary hover:text-white transition-colors inline-block"
              to="/services/carpet-cleaning"
            >
              View Details
            </Link>
          </div>
        </div>
      </div>
      <div className="text-center mt-8">
        <Link className="text-primary font-semibold" to="/services">Explore All Our Services</Link>
      </div>
    </section>
  );
};

export default Services;