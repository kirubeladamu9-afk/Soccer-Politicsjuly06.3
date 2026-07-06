import Slider from "react-slick";
import data from '../../Data/testimonial2.json';
import SectionTitle from "../Common/SectionTitle";
import { useEffect, useRef } from "react";
import loadBackgroudImages from "../Common/loadBackgroudImages";

const Testimonial3 = () => {

  const sliderRef = useRef(null);

  const next = () => {
    sliderRef.current.slickNext();
  };

  const previous = () => {
    sliderRef.current.slickPrev();
  };

  const settings = {
    dots: false,
    infinite: true,
    speed: 800,          // reduced from 2000 — snappier feels more editorial
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    swipeToSlide: true,
    responsive: [
      { breakpoint: 1399, settings: { slidesToShow: 1 } },
      { breakpoint: 1199, settings: { slidesToShow: 1 } },
      { breakpoint: 575,  settings: { slidesToShow: 1 } }
    ]
  };

  useEffect(() => {
    loadBackgroudImages();
  }, []);

  return (
    <section
      className="testimonial-section-3 section-padding fix bg-cover"
      data-background="/assets/images/testimoial/bg.jpg"
      aria-label="Expert voices"
    >
      <div className="container">

        {/* ── Section header ──────────────────────────────────────── */}
        <div className="section-title-area">
          <div className="section-title">
            <SectionTitle
              SubTitle="Expert Voices"
              Title="What scholars, lawyers & policymakers say."
            />
          </div>

          {/* Prev / Next controls */}
          <div className="array-button" aria-label="Slide controls">
            <button
              onClick={previous}
              className="array-prev"
              aria-label="Previous quote"
            >
              <i className="bi bi-chevron-left" aria-hidden="true"></i>
            </button>
            <button
              onClick={next}
              className="array-next"
              aria-label="Next quote"
            >
              <i className="bi bi-chevron-right" aria-hidden="true"></i>
            </button>
          </div>
        </div>

        {/* ── Slider ──────────────────────────────────────────────── */}
        <div className="swiper testimonial-slider-3">
          <div className="swiper-wrapper">

            <Slider ref={sliderRef} {...settings}>
              {data.map((item) => (
                <div key={item.id} className="swiper-slide">
                  <div className="testimonial-wrapper-3">

                    {/* Quote content */}
                    <div className="tesimonial-content">

                      {/* Opening quote mark */}
                      <div className="icon" aria-hidden="true">
                        <svg
                          width="42"
                          height="30"
                          viewBox="0 0 42 30"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M0 30V18.75C0 13.75 1.375 9.5 4.125 6C6.875 2.5 10.875 0.5 16.125 0L17.625 3C14.875 3.5 12.625 4.875 10.875 7.125C9.125 9.375 8.25 11.875 8.25 14.625H16.5V30H0ZM25.5 30V18.75C25.5 13.75 26.875 9.5 29.625 6C32.375 2.5 36.375 0.5 41.625 0L43.125 3C40.375 3.5 38.125 4.875 36.375 7.125C34.625 9.375 33.75 11.875 33.75 14.625H42V30H25.5Z"
                            fill="currentColor"
                            opacity="0.15"
                          />
                        </svg>
                      </div>

                      {/* The quote */}
                      <p>{item.desc}</p>

                      {/* Attribution + logo row */}
                      <div className="client-info-area">
                        <div className="client-content">
                          <h3>{item.title}</h3>
                          <span>{item.subTitle}</span>
                        </div>
                        {item.logo && (
                          <div className="testi-logo">
                            <img
                              src={item.logo}
                              alt={`${item.title} institution logo`}
                              loading="lazy"
                            />
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Expert portrait */}
                    <div className="thumb">
                      <img
                        src={item.img}
                        alt={`Portrait of ${item.title}`}
                        loading="lazy"
                      />
                    </div>

                  </div>
                </div>
              ))}
            </Slider>

          </div>
        </div>
        {/* ── /Slider ─────────────────────────────────────────────── */}

      </div>
    </section>
  );
};

export default Testimonial3;