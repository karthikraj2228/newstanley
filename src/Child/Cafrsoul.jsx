import React, { useRef } from "react";
import Slider from "react-slick";
import "./slider.css";

const Cafrsoul = () => {
  const sliderRef = useRef(null);

  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4500,
    arrows: false,
    fade: false,
    adaptiveHeight: true,
    pauseOnHover: true,
  };

  const slides = [
    {
      image: "assets/images/slider/02.jpg",
      text: "Welcome to Our Church",
      title: "The Bible Teaching Ministry of R. Stanley",
      link: "/letter",
    },
    {
      image: "assets/images/slider/03.jpg",
      text: "Our Mission",
      title: "Stanley talks heart to heart with the Visitors of this Website",
      link: "/whatisstand",
    },
    // {
    //   image: "assets/images/slider/01.jpg",
    //   title: "Upcoming Events",
    //   text: "Don’t miss our Sunday gatherings and special community outreach programs. Learn more and join us.",
    //   link: "/read/events",
    // },
  ];

  return (
    <section className="carousel-wrap">
      <div className="carousel-container">
        <Slider ref={sliderRef} {...settings}>
          {slides.map((slide, idx) => (
            <div key={idx} className="carousel-slide">
              <img src={slide.image} alt={slide.title} className="carousel-image" />
              <div className="carousel-overlay">
                <div className="overlay-inner">
                  <h2 className="overlay-title">{slide.title}</h2>
                  {/* <p className="overlay-text">{slide.text}</p> */}
                  <a href={slide.link} className="read-btn text-center" aria-label={`Read more about ${slide.title}`}>
                    Read
                  </a>
                </div>
              </div>
            </div>
          ))}
        </Slider>

        {/* Prev / Next (custom) */}
        <button className="carousel-btn prev" onClick={() => sliderRef.current?.slickPrev()} aria-label="Previous slide">
          ❮
        </button>
        <button className="carousel-btn next" onClick={() => sliderRef.current?.slickNext()} aria-label="Next slide">
          ❯
        </button>
      </div>
    </section>
  );
};

export default Cafrsoul;
