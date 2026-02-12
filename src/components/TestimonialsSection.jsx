import { useState, useEffect } from "react";
import "./TestimonialsSection.css";
import man from "../assets/profile.png";
import woman from "../assets/woman.png";

const TestimonialsSection = () => {

  const [currentSlide, setCurrentSlide] = useState(0);
  const [cardsPerPage, setCardsPerPage] = useState(3);

  /* -----------------------------
     RESPONSIVE CARDS COUNT
  ------------------------------*/
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 767) {
        setCardsPerPage(1); // mobile
      } else {
        setCardsPerPage(3); // tablet + desktop
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  /* -----------------------------
     TESTIMONIAL DATA
  ------------------------------*/
  const testimonials = [
    { id: 1, name: "Shreya", text: "Teaching and Learning methods are very diversified.", image: woman },
    { id: 2, name: "Aarav", text: "My mentor is approachable and guides me in my future aspirations as well.", image: man },
    { id: 3, name: "Shravan", text: "My son loves the sessions and I can already see the change.", image: man },
    { id: 4, name: "Priya", text: "The personalized attention helps my child excel in academics.", image: woman },
    { id: 5, name: "Rahul", text: "Excellent teaching methodology and very supportive faculty.", image: man },
    { id: 6, name: "Anita", text: "My daughter has improved significantly in her studies.", image: woman },
    { id: 7, name: "Vikram", text: "The school provides excellent holistic development for children.", image: man },
    { id: 8, name: "Meera", text: "Outstanding curriculum and dedicated teachers make all the difference.", image: woman },
    { id: 9, name: "Arjun", text: "My son's confidence has grown tremendously since joining here.", image: man }
  ];

  const totalPages = Math.ceil(testimonials.length / cardsPerPage);

  const getCurrentTestimonials = () => {
    const start = currentSlide * cardsPerPage;
    return testimonials.slice(start, start + cardsPerPage);
  };

  const nextSlide = () => {
    setCurrentSlide(prev => (prev + 1) % totalPages);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  /* Auto Slide */
  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [totalPages]);

  return (
    <section className="testimonials-section">

      {/* HEADER */}
      <div className="testimonials-header-section">
        <h3 className="ekit-heading--title">TESTIMONIALS</h3>
        <p className="testimonials-subtitle">What People Say</p>
      </div>

      {/* SLIDER */}
      <div className="testimonials-slider">
  <div className="testimonials-wrapper">


          {getCurrentTestimonials().map((testimonial) => (
            <div key={testimonial.id} className="swiper-slide">

              <div className="swiper-slide-inner">
                <div className="elementskit-single-testimonial-slider">

                  <div className="elementskit-commentor-header">
                    <ul className="elementskit-stars">
                      {[1,2,3,4,5].map((s)=>(
                        <li key={s}>★</li>
                      ))}
                    </ul>
                    <span className="quote-icon">❝</span>
                  </div>

                  <div className="elementskit-commentor-content">
                    <p>{testimonial.text}</p>
                  </div>

                  <div className="elementkit-commentor-details">
                    <div className="elementskit-commentor-image">
                      <img src={testimonial.image} alt={testimonial.name}/>
                    </div>
                    <strong className="elementskit-author-name">
                      {testimonial.name}
                    </strong>
                  </div>

                </div>
              </div>

            </div>
          ))}

        </div>

        {/* DOTS */}
        <div className="swiper-pagination">
          {Array.from({ length: totalPages }).map((_, i) => (
            <span
              key={i}
              className={`swiper-pagination-bullet ${
                i === currentSlide ? "swiper-pagination-bullet-active" : ""
              }`}
              onClick={() => goToSlide(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
