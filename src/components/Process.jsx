import React, { useRef, useState, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

const Process = ({ onOrderClick }) => {
  const containerRef = useRef();
  const titleRef = useRef();
  const stepsRef = useRef([]);
  const iconsRef = useRef([]);
  const numbersRef = useRef([]);
  const progressBarsRef = useRef([]);
  const buttonRef = useRef();
  const backgroundRef = useRef();
  const [hoveredStep, setHoveredStep] = useState(null);
  const [isLoaded, setIsLoaded] = useState(false);

  const processSteps = [
    {
      number: 1,
      icon: 'event_available',
      title: 'Choose Service & Time',
      description: 'Press the service button, fill in details, select a suitable schedule. Connects with Google Calendar.',
      progress: 33,
      gradient: 'from-blue-100 to-blue-200'
    },
    {
      number: 2,
      icon: 'receipt_long',
      title: 'Match & Confirm',
      description: 'Our assistant will contact you for confirmation. Make sure all details are correct. Then confirm your booking is complete.',
      progress: 66,
      gradient: 'from-blue-200 to-blue-300'
    },
    {
      number: 3,
      icon: 'cottage',
      title: 'Enjoy Your Clean Space',
      description: 'Our professional team will come and make your space clean again. Done!',
      progress: 100,
      gradient: 'from-blue-300 to-blue-400'
    }
  ];

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  useGSAP(() => {
    // Set initial states
    gsap.set(stepsRef.current, {
      opacity: 0,
      y: 80,
      scale: 0.7,
      rotationX: -15
    });

    gsap.set(iconsRef.current, {
      rotation: -180,
      scale: 0,
      y: 30
    });

    gsap.set(numbersRef.current, {
      opacity: 0,
      x: -50,
      scale: 0.5
    });

    gsap.set(progressBarsRef.current, {
      width: 0,
      opacity: 0
    });

    gsap.set(titleRef.current, {
      opacity: 0,
      y: -50,
      scale: 0.9
    });

    gsap.set(buttonRef.current, {
      opacity: 0,
      y: 30,
      scale: 0.8
    });

    // Background floating elements
    gsap.set(".floating-element", {
      opacity: 0,
      scale: 0,
      y: 100
    });

    // Create main timeline
    const tl = gsap.timeline();

    // Title animation with enhanced effects
    tl.to(titleRef.current, {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 1,
      ease: "power3.out"
    })
    // Staggered entrance animations for steps with 3D effects
    .to(stepsRef.current, {
      opacity: 1,
      y: 0,
      scale: 1,
      rotationX: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: "back.out(1.7)"
    }, "-=0.6")
    // Icon animations with bounce effect
    .to(iconsRef.current, {
      rotation: 0,
      scale: 1,
      y: 0,
      duration: 1,
      stagger: 0.2,
      ease: "elastic.out(1, 0.6)"
    }, "-=1")
    // Number animations with enhanced scaling
    .to(numbersRef.current, {
      opacity: 1,
      x: 0,
      scale: 1,
      duration: 0.7,
      stagger: 0.1,
      ease: "back.out(2)"
    }, "-=0.8")
    // Progress bar animations with glow effect
    .to(progressBarsRef.current, {
      width: (index) => `${processSteps[index].progress}%`,
      opacity: 1,
      duration: 1.5,
      stagger: 0.2,
      ease: "power2.inOut"
    }, "-=0.6")
    // Button animation with enhanced effects
    .to(buttonRef.current, {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.8,
      ease: "back.out(1.7)"
    }, "-=0.4")
    // Floating elements animation
    .to(".floating-element", {
      opacity: 0.1,
      scale: 1,
      y: 0,
      duration: 2,
      stagger: 0.3,
      ease: "power2.out"
    }, "-=1");

    // Scroll-triggered animations for enhanced experience
    ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top 85%",
      end: "bottom 15%",
      animation: tl,
      toggleActions: "play none none reverse"
    });

    // Continuous floating animation for background elements
    gsap.to(".floating-element", {
      y: "+=20",
      duration: 3,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
      stagger: 0.5
    });

  }, { scope: containerRef });

  // Enhanced hover animations for steps
  const handleStepHover = (index, isEntering) => {
    setHoveredStep(isEntering ? index : null);

    const step = stepsRef.current[index];
    const icon = iconsRef.current[index];
    const number = numbersRef.current[index];
    const progressBar = progressBarsRef.current[index];

    if (isEntering) {
      // Card lift and glow effect
      gsap.to(step, {
        y: -15,
        scale: 1.02,
        rotationY: 2,
        duration: 0.4,
        ease: "power2.out"
      });

      // Icon scale and glow effect
      gsap.to(icon, {
        scale: 1.2,
        duration: 0.4,
        ease: "back.out(1.7)"
      });

      // Number glow effect
      gsap.to(number, {
        scale: 1.1,
        textShadow: "0 0 20px rgba(147, 197, 253, 0.5)",
        duration: 0.3,
        ease: "power2.out"
      });

      // Progress bar pulse
      gsap.to(progressBar, {
        boxShadow: "0 0 20px rgba(147, 197, 253, 0.6)",
        duration: 0.3,
        ease: "power2.out",
        yoyo: true,
        repeat: 1
      });
    } else {
      // Reset card
      gsap.to(step, {
        y: 0,
        scale: 1,
        rotationY: 0,
        duration: 0.4,
        ease: "power2.out"
      });

      // Reset icon
      gsap.to(icon, {
        scale: 1,
        duration: 0.4,
        ease: "power2.out"
      });

      // Reset number
      gsap.to(number, {
        scale: 1,
        textShadow: "none",
        duration: 0.3,
        ease: "power2.out"
      });

      // Reset progress bar
      gsap.to(progressBar, {
        boxShadow: "none",
        duration: 0.3,
        ease: "power2.out"
      });
    }
  };

  // Enhanced button hover animation
  const handleButtonHover = (isEntering) => {
    if (isEntering) {
      gsap.to(buttonRef.current, {
        scale: 1.05,
        y: -3,
        duration: 0.3,
        ease: "power2.out",
        boxShadow: "0 10px 25px rgba(0,0,0,0.2)"
      });
    } else {
      gsap.to(buttonRef.current, {
        scale: 1,
        y: 0,
        duration: 0.3,
        ease: "power2.out",
        boxShadow: "0 4px 6px rgba(0,0,0,0.1)"
      });
    }
  };

  return (
    <section ref={containerRef} className="relative py-24 text-center overflow-hidden bg-gradient-to-br from-blue-50 to-blue-100 dark:from-gray-900 dark:to-gray-800">
      {/* Background floating elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="floating-element absolute top-20 left-10 w-4 h-4 bg-blue-200 rounded-full opacity-20"></div>
        <div className="floating-element absolute top-40 right-20 w-6 h-6 bg-blue-300 rounded-full opacity-15"></div>
        <div className="floating-element absolute bottom-40 left-20 w-3 h-3 bg-blue-200 rounded-full opacity-20"></div>
        <div className="floating-element absolute bottom-20 right-10 w-5 h-5 bg-blue-300 rounded-full opacity-15"></div>
      </div>

      <div className="relative z-10">
        <h2 ref={titleRef} className="text-4xl md:text-5xl lg:text-6xl font-bold mb-16 text-gray-800 dark:text-gray-200 tracking-tight">
          Book Your Cleaning in
          <span className="block bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
            3 Easy Steps
          </span>
        </h2>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12 max-w-7xl mx-auto px-4 lg:px-8">
          {processSteps.map((step, index) => (
            <div
              key={step.number}
              ref={(el) => (stepsRef.current[index] = el)}
              className={`group relative bg-white dark:bg-gray-800 px-8 py-12 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 text-start cursor-pointer transition-all duration-500 hover:shadow-2xl backdrop-blur-sm ${
                hoveredStep === index ? 'transform -translate-y-2' : ''
              }`}
              onMouseEnter={() => handleStepHover(index, true)}
              onMouseLeave={() => handleStepHover(index, false)}
            >
              {/* Gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-blue-200 opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-500"></div>

              {/* Progress bar with enhanced styling */}
              <div className="mb-8">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Step {step.number}</span>
                  <span className="text-sm font-medium text-gray-600 dark:text-gray-400">{step.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden shadow-inner">
                  <div
                    ref={(el) => (progressBarsRef.current[index] = el)}
                    className={`h-full bg-gradient-to-r from-blue-400 to-blue-500 rounded-full transition-all duration-1000 relative`}
                  >
                    <div className="absolute inset-0 bg-white opacity-30 animate-pulse"></div>
                  </div>
                </div>
              </div>

              <div className="flex relative justify-center items-center mb-8">
                <span
                  ref={(el) => (numbersRef.current[index] = el)}
                  className="text-7xl md:text-9xl font-bold text-gray-200 dark:text-gray-700 mr-6 absolute left-0 transition-all duration-300 group-hover:text-blue-300"
                >
                  {step.number}
                </span>
                <div className="relative">
                  <span
                    ref={(el) => (iconsRef.current[index] = el)}
                    className="material-icons text-6xl transition-all duration-300 group-hover:scale-110 text-blue-500 group-hover:text-blue-600"
                    style={{fontSize: '5rem'}}
                  >
                    {step.icon}
                  </span>
                  {/* Icon glow effect */}
                  <div className="absolute inset-0 bg-blue-400 opacity-0 group-hover:opacity-20 blur-xl rounded-full transition-opacity duration-500"></div>
                </div>
              </div>

              <h3 className="text-2xl font-bold mb-4 text-gray-800 dark:text-gray-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
                {step.title}
              </h3>

              <p className="mb-8 text-gray-600 dark:text-gray-400 leading-relaxed text-lg group-hover:text-gray-700 dark:group-hover:text-gray-300 transition-colors duration-300">
                {step.description}
              </p>

              {step.number === 1 && (
                <a
                  className="inline-flex items-center text-blue-500 font-semibold border-2 border-blue-500 py-3 px-8 rounded-xl hover:bg-blue-500 hover:text-white transition-all duration-300 hover:shadow-lg group-hover:border-blue-600 group-hover:text-blue-600"
                  href="#"
                >
                  View Details
                  <span className="material-icons ml-2 text-sm">arrow_forward</span>
                </a>
              )}
            </div>
          ))}
        </div>

        <div className="mt-20">
          <button
            ref={buttonRef}
            className="inline-flex items-center bg-gradient-to-r from-blue-400 to-blue-600 text-white font-bold py-5 px-12 rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-300 text-lg hover:from-blue-500 hover:to-blue-700"
            onClick={onOrderClick}
            onMouseEnter={() => handleButtonHover(true)}
            onMouseLeave={() => handleButtonHover(false)}
          >
            Order Now
          </button>
        </div>
      </div>
    </section>
  );
};

export default Process;