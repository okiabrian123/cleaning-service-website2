import React, { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import { useGSAP } from '@gsap/react';

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

const Hero = ({ onOrderClick }) => {
  const heroRef = useRef();
  const headingRef = useRef();
  const subheadingRef = useRef();
  const buttonRef = useRef();
  const buttonTextRef = useRef();
  const bottomTextRef = useRef();
  const containerRef = useRef();
  const [isLoaded, setIsLoaded] = useState(false);

  // Simple text animation without complex splitting
  const createTextSpans = (element, className = '') => {
    if (!element) return [];
    const text = element.textContent;
    element.textContent = '';

    return text.split('').map((char, index) => {
      const span = document.createElement('span');
      span.textContent = char === ' ' ? '\u00A0' : char;
      span.className = className;
      span.style.display = 'inline-block';
      span.style.transformOrigin = 'center bottom';
      element.appendChild(span);
      return span;
    });
  };

  // Typewriter effect for button text
  const createTypewriterEffect = (element, text) => {
    if (!element) return [];

    element.textContent = '';
    const chars = text.split('');
    const spans = [];

    chars.forEach((char, index) => {
      const span = document.createElement('span');
      span.textContent = char === ' ' ? '\u00A0' : char;
      span.style.display = 'inline-block';
      span.style.opacity = '0';
      element.appendChild(span);
      spans.push(span);
    });

    return spans;
  };

  useGSAP(() => {
    if (!heroRef.current || !isLoaded) return;

    // Create optimized floating particles
    const createParticles = () => {
      const particles = [];
      for (let i = 0; i < 12; i++) { // Reduced from 20 to 12 for better performance
        const particle = document.createElement('div');
        particle.className = 'absolute w-1.5 h-1.5 bg-white rounded-full opacity-30 pointer-events-none';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        heroRef.current.appendChild(particle);
        particles.push(particle);
      }
      return particles;
    };

    const particles = createParticles();

    // Store particles reference for cleanup
    heroRef.current._particles = particles;

    // Simple approach - animate the whole heading as one unit
    const headingElement = headingRef.current;
    const subheadingElement = subheadingRef.current;

    // Set initial states
    gsap.set([headingElement, subheadingElement, buttonRef.current, bottomTextRef.current], {
      opacity: 0,
      y: 50
    });

    gsap.set(particles, {
      opacity: 0,
      scale: 0,
      y: 100
    });

    // Create main timeline
    const tl = gsap.timeline();

    // Simplified bubble animations
    const backgroundBubbles = ['bubble-1', 'bubble-2', 'bubble-3'];
    const foregroundBubbles = ['bubble-6', 'bubble-7'];

    // Simplified bubble animations - all bubbles together
    const allBubbles = [...backgroundBubbles, ...foregroundBubbles];
    allBubbles.forEach((bubbleId, index) => {
      const bubble = document.getElementById(bubbleId);
      if (bubble) {
        gsap.fromTo(bubble,
          {
            opacity: 0,
            scale: 0.3,
            y: 20
          },
          {
            opacity: bubbleId.includes('bubble-6') || bubbleId.includes('bubble-7') ||
                    bubbleId.includes('bubble-8') || bubbleId.includes('bubble-9') ? 1 : 0.6,
            scale: 1,
            y: 0,
            duration: 0.6,
            ease: "back.out(1.7)",
            delay: index * 0.05
          }
        );

        gsap.to(bubble, {
          scale: 1.03,
          duration: 3 + Math.random() * 2,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
          delay: index * 0.1
        });
      }
    });

    // Simplified entrance animations
    tl.to(particles, {
      opacity: 0.6,
      scale: 1.2,
      y: 0,
      duration: 0.8,
      stagger: 0.02,
      ease: "power2.out"
    });

    // Animate heading
    if (headingElement) {
      tl.fromTo(headingElement,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power2.out" },
        "-=0.4");
    }

    // Animate subheading
    if (subheadingElement) {
      tl.fromTo(subheadingElement,
        { y: 15, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" },
        "-=0.3");
    }

    // Animate button
    if (buttonRef.current) {
      tl.fromTo(buttonRef.current,
        { scale: 0.95, opacity: 0, y: 10 },
        { scale: 1, opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
        "-=0.2");
    }

    // Animate bottom text
    if (bottomTextRef.current) {
      tl.fromTo(bottomTextRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" });
    }

    // Typewriter effect for button text with loop
    if (buttonTextRef.current) {
      const buttonText = "Start Booking Now";
      const textSpans = createTypewriterEffect(buttonTextRef.current, buttonText);

      // Create looping typewriter animation
      const typewriterTimeline = gsap.timeline({ repeat: -1, delay: 1.5 });

      // Typewriter effect - characters appear one by one
      typewriterTimeline.fromTo(textSpans,
        {
          opacity: 0,
          scale: 0.8
        },
        {
          opacity: 1,
          scale: 1,
          duration: 0.1,
          stagger: 0.05,
          ease: "back.out(1.7)"
        }
      )
      // Pause at the end for 3 seconds before repeating
      .to({}, { duration: 3 })
      // Fade out all characters
      .to(textSpans, {
        opacity: 0,
        scale: 0.9,
        duration: 0.3,
        stagger: 0.02,
        ease: "power2.in"
      }, "-=0.5");

      // Store reference for cleanup
      buttonTextRef.current._typewriterTimeline = typewriterTimeline;
    }

    // Floating animation removed - title stays static

    // Optimized floating animation for particles
    gsap.to(particles, {
      y: "+=20",
      x: "+=10",
      rotation: 180,
      duration: 4 + Math.random() * 3,
      stagger: 0.05,
      ease: "sine.inOut",
      repeat: -1,
      yoyo: true
    });

    // Simplified button interactions
    let buttonHover, glowPulse;
    if (buttonRef.current) {
      // Simple hover effect
      buttonHover = gsap.to(buttonRef.current, {
        scale: 1.05,
        duration: 0.3,
        ease: "power2.out",
        paused: true
      });

      // Simple glow effect
      glowPulse = gsap.to(buttonRef.current, {
        boxShadow: "0 0 20px rgba(59, 130, 246, 0.3)",
        duration: 2,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        delay: 1
      });

      const handleButtonHover = () => {
        buttonHover.play();
        glowPulse.pause();
      };
      const handleButtonLeave = () => {
        buttonHover.reverse();
        glowPulse.resume();
      };

      buttonRef.current.addEventListener('mouseenter', handleButtonHover);
      buttonRef.current.addEventListener('mouseleave', handleButtonLeave);

      // Store handlers for cleanup
      buttonRef.current._hoverHandler = handleButtonHover;
      buttonRef.current._leaveHandler = handleButtonLeave;
    }

    // No parallax effect to prevent empty background
    if (heroRef.current) {
      const background = heroRef.current.querySelector('.absolute.inset-0.bg-cover');
      if (background) {
        gsap.to(background, {
          yPercent: 0,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.5
          }
        });
      }
    }

    // Simplified scroll-triggered button animation
    if (buttonRef.current && heroRef.current) {
      gsap.to(buttonRef.current, {
        y: -5,
        ease: "power2.inOut",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top center",
          end: "bottom center",
          scrub: 0.5
        }
      });
    }

    // Cleanup function
    return () => {
      // Kill all ScrollTrigger instances
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());

      // Kill main timeline
      if (tl) tl.kill();

      // Remove particles and clean up
      if (heroRef.current?._particles) {
        heroRef.current._particles.forEach(particle => particle.remove());
        delete heroRef.current._particles;
      }

      // Kill floating animation
      if (floatAnimation) floatAnimation.kill();

      // Kill button animations and remove event listeners
      if (buttonRef.current) {
        if (buttonRef.current._hoverHandler) {
          buttonRef.current.removeEventListener('mouseenter', buttonRef.current._hoverHandler);
          delete buttonRef.current._hoverHandler;
        }
        if (buttonRef.current._leaveHandler) {
          buttonRef.current.removeEventListener('mouseleave', buttonRef.current._leaveHandler);
          delete buttonRef.current._leaveHandler;
        }
      }
      if (buttonHover) buttonHover.kill();
      if (glowPulse) glowPulse.kill();

      // Kill typewriter animation
      if (buttonTextRef.current?._typewriterTimeline) {
        buttonTextRef.current._typewriterTimeline.kill();
      }
    };
  }, { scope: heroRef, dependencies: [isLoaded] });

  useEffect(() => {
    // Delay to ensure DOM is ready
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative w-full text-center text-white py-24 rounded-lg overflow-hidden min-h-[80vh] flex items-center justify-center"
    >
      {/* Animated Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{backgroundImage: "url('https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')"}}
      ></div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/50 to-black/70"></div>

      {/* Optimized White Bubbles */}
      <div className="absolute inset-0">
        {/* Background layer - smaller bubbles */}
        <div className="absolute top-16 left-8 w-6 h-6 rounded-full blur-xl opacity-0" style={{background: '#e5e5e5', zIndex: 1}} id="bubble-1"></div>
        <div className="absolute bottom-40 right-12 w-4 h-4 rounded-full blur-lg opacity-0" style={{background: '#d4d4d4', zIndex: 1}} id="bubble-2"></div>
        <div className="absolute top-2/3 left-1/5 w-8 h-8 rounded-full blur-md opacity-0" style={{background: '#e5e5e5', zIndex: 1}} id="bubble-3"></div>

        {/* Foreground layer - larger bubbles */}
        <div className="absolute top-24 left-16 w-16 h-16 rounded-full blur-xl opacity-0" style={{background: '#ffffff', zIndex: 3}} id="bubble-6"></div>
        <div className="absolute bottom-28 right-20 w-14 h-14 rounded-full blur-lg opacity-0" style={{background: '#ffffff', zIndex: 3}} id="bubble-7"></div>
      </div>

      {/* Main Content */}
      <div ref={containerRef} className="relative z-10 max-w-4xl mx-auto px-4">
        <h1
          ref={headingRef}
          className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight"
        >
          Cleaner Living, Easier Life
        </h1>

        <p
          ref={subheadingRef}
          className="text-lg md:text-xl lg:text-2xl mb-10 max-w-3xl mx-auto leading-relaxed font-light"
        >
          Professional Regular Cleaning Services for Your Home & Business. Book in Minutes.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
          <button
            ref={buttonRef}
            className="group relative bg-primary text-white font-semibold py-4 px-10 rounded-2xl shadow-2xl overflow-hidden transform"
            onClick={onOrderClick}
          >
            <span ref={buttonTextRef} className="relative z-10 block"></span>
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-primary opacity-0 group-hover:opacity-100"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-blue-600 opacity-100 group-hover:opacity-0"></div>
            <div className="absolute inset-0 bg-white/20 opacity-0 group-active:opacity-100"></div>
            <div className="absolute inset-0 border-2 border-white/20 rounded-2xl opacity-0 group-hover:opacity-100"></div>
          </button>

          <div className="flex items-center text-sm opacity-80">
            <span className="w-2 h-2 bg-green-400 rounded-full mr-2"></span>
            Available 24/7
          </div>
        </div>

        <div
          ref={bottomTextRef}
          className="flex flex-wrap justify-center gap-6 text-sm opacity-75"
        >
          <div className="flex items-center">
            <span className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></span>
            Trusted by 10,000+ customers
          </div>
          <div className="flex items-center">
            <span className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></span>
            100% Satisfaction Guarantee
          </div>
          <div className="flex items-center">
            <span className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></span>
            Licensed & Insured
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/50 rounded-full mt-2"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;