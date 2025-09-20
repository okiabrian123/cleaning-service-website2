import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

// Add CSS for infinite scroll animation
const scrollAnimationCSS = `
  @keyframes scroll-up {
    0% {
      transform: translateY(0);
    }
    100% {
      transform: translateY(-50%);
    }
  }

  .animate-scroll-up {
    animation: scroll-up 8s linear infinite;
  }

  .animate-scroll-up:hover {
    animation-play-state: paused;
  }
`;

const Testimonials = () => {
  const containerRef = useRef();
  const titleRef = useRef();
  const cardsRef = useRef([]);
  const avatarsRef = useRef([]);
  const starsRef = useRef([]);

  // Sample testimonial data
  const testimonials = [
    {
      id: 1,
      name: "Ahmad Rahman",
      service: "Home Cleaning Service",
      rating: 5,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face&auto=format&q=80"
    },
    {
      id: 2,
      name: "Budi Santoso",
      service: "Office Cleaning Service",
      rating: 5,
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face&auto=format&q=80"
    },
    {
      id: 3,
      name: "Dimas Putra",
      service: "Carpet Cleaning Service",
      rating: 4.5,
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face&auto=format&q=80"
    },
    {
      id: 4,
      name: "Eko Prasetyo",
      service: "Deep Cleaning Service",
      rating: 5,
      image: "https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?w=150&h=150&fit=crop&crop=face&auto=format&q=80"
    },
    {
      id: 5,
      name: "Fajar Nugroho",
      service: "Post Construction Cleaning",
      rating: 5,
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop&crop=face&auto=format&q=80"
    }
  ];

  // Duplicate testimonials for seamless loop
  const duplicatedTestimonials = [...testimonials, ...testimonials];

  useGSAP(() => {
    const scrollContainer = containerRef.current;

    // Set initial states
    gsap.set(titleRef.current, {
      opacity: 0,
      y: -30
    });

    // Title entrance animation
    gsap.to(titleRef.current, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: "power3.out"
    });

    // Create infinite upward scrolling animation
    const tl = gsap.timeline({ repeat: -1 });

    // Animate testimonials upward continuously
    tl.to(scrollContainer.querySelector('.testimonials-scroll'), {
      y: '-50%',
      duration: 8,
      ease: "none"
    });

    // Scroll-triggered animations for enhanced engagement
    ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top 80%",
      end: "bottom 20%",
      animation: tl,
      toggleActions: "play pause none pause"
    });

  }, { scope: containerRef });

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <span
          key={i}
          ref={el => starsRef.current[i] = el}
          className="material-icons text-yellow-400 transition-transform duration-300 hover:scale-110"
          style={{ transformOrigin: 'center' }}
        >
          star
        </span>
      );
    }

    if (hasHalfStar) {
      stars.push(
        <span
          key="half"
          ref={el => starsRef.current[fullStars] = el}
          className="material-icons text-yellow-400 transition-transform duration-300 hover:scale-110"
          style={{ transformOrigin: 'center' }}
        >
          star_half
        </span>
      );
    }

    return stars;
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: scrollAnimationCSS }} />
      <section ref={containerRef} className="w-full py-8 lg:py-0">
      <div className="flex flex-col md:flex-col items-center justify-between mb-6">
        <h2
          ref={titleRef}
          className="text-3xl font-bold text-center bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
        >
          What Our Customers Say?
        </h2>
      </div>

      {/* Scrolling testimonials container - shows only 2 at a time */}
      <div className="mt-8 relative overflow-hidden h-96">
        <div className="testimonials-scroll flex flex-col gap-6 animate-scroll-up">
          {duplicatedTestimonials.map((testimonial, index) => (
            <div
              key={`${testimonial.id}-${index}`}
              className="testimonial-shadow bg-card-light dark:bg-card-dark p-6 rounded-xl shadow-lg border border-border-light dark:border-border-dark transition-all duration-300 hover:shadow-2xl w-full max-w-md mx-auto"
            >
              <div className="flex items-center mb-4">
                <img
                  alt="Customer portrait"
                  className="w-14 h-14 rounded-full mr-4 object-cover border-2 border-blue-200 dark:border-blue-800"
                  src={testimonial.image}
                />
                <div>
                  <p className="font-semibold text-lg text-gray-800 dark:text-gray-200">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {testimonial.service}
                  </p>
                </div>
              </div>

              <div className="flex text-yellow-400 mb-2 gap-1">
                {renderStars(testimonial.rating)}
              </div>

              <div className="mt-4">
                <p className="text-gray-600 dark:text-gray-300 italic">
                  {testimonial.id === 1 && "\"The home cleaning service was exceptional! They transformed our house completely. Very professional team and attention to detail.\""}
                  {testimonial.id === 2 && "\"Outstanding office cleaning service! Our workspace has never looked better. The team was efficient and very thorough.\""}
                  {testimonial.id === 3 && "\"Excellent carpet cleaning results! They removed all the tough stains and our carpets look brand new. Highly satisfied!\""}
                  {testimonial.id === 4 && "\"Amazing deep cleaning service! They reached every corner and left everything spotless. Worth every penny!\""}
                  {testimonial.id === 5 && "\"Perfect post-construction cleaning! They handled all the dust and debris professionally. Our new space looks amazing now.\""}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
    </>
  );
};

export default Testimonials;