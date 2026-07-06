import { useState } from "react";

const VideoTestimonial = ({ title, subtitle, videoUrl, testimonials }) => {
    const [showVideoModal, setShowVideoModal] = useState(false);
    const [currentTestimonialIndex, setCurrentTestimonialIndex] = useState(0);

    const handlePrevTestimonial = () => {
        setCurrentTestimonialIndex((prev) =>
            prev === 0 ? testimonials.length - 1 : prev - 1
        );
    };

    const handleNextTestimonial = () => {
        setCurrentTestimonialIndex((prev) =>
            prev === testimonials.length - 1 ? 0 : prev + 1
        );
    };

    const currentTestimonial = testimonials[currentTestimonialIndex];

    return (
        <section className="video-testimonial-section">
            <div className="video-testimonial-wrapper style1">
                <div className="container">
                    <div className="section-title wow fadeInUp" data-wow-delay=".2s" style={{ textAlign: 'center', marginBottom: '50px' }}>
                        <div className="subtitle">
                            {subtitle} <img src="/assets/images/icon/fireIcon.svg" alt="icon" />
                        </div>
                        <h2 className="title">{title}</h2>
                    </div>
                    <div className="row align-items-center gy-5">
                        <div className="col-lg-6">
                            <div className="video-player-wrapper wow fadeInUp" data-wow-delay=".2s" style={{ position: 'relative' }}>
                                <div style={{
                                    position: 'relative',
                                    width: '100%',
                                    paddingBottom: '56.25%',
                                    height: 0,
                                    overflow: 'hidden',
                                    borderRadius: '12px',
                                    backgroundColor: '#000'
                                }}>
                                    <img
                                        src={videoUrl?.thumbnail || '/assets/images/cta/ctaThumb1_1.png'}
                                        alt="Video thumbnail"
                                        style={{
                                            position: 'absolute',
                                            top: 0,
                                            left: 0,
                                            width: '100%',
                                            height: '100%',
                                            objectFit: 'cover'
                                        }}
                                    />
                                    <button
                                        onClick={() => setShowVideoModal(true)}
                                        style={{
                                            position: 'absolute',
                                            top: '50%',
                                            left: '50%',
                                            transform: 'translate(-50%, -50%)',
                                            background: 'rgba(255, 255, 255, 0.9)',
                                            border: 'none',
                                            borderRadius: '50%',
                                            width: '80px',
                                            height: '80px',
                                            cursor: 'pointer',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            zIndex: 10,
                                            transition: 'background 0.3s ease'
                                        }}
                                        onMouseEnter={(e) => e.target.style.background = 'rgba(255, 255, 255, 1)'}
                                        onMouseLeave={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.9)'}
                                    >
                                        <svg width="32" height="32" viewBox="0 0 24 24" fill="#333">
                                            <path d="M8 5v14l11-7z" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div className="testimonial-content wow fadeInUp" data-wow-delay=".4s">
                                <div style={{
                                    background: '#f5f5f5',
                                    borderRadius: '12px',
                                    padding: '40px',
                                    minHeight: '300px',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    justifyContent: 'space-between'
                                }}>
                                    <div>
                                        <div style={{ marginBottom: '20px' }}>
                                            {[...Array(5)].map((_, i) => (
                                                <i key={i} className="bi bi-star-fill" style={{ color: '#ffc107', marginRight: '5px' }}></i>
                                            ))}
                                        </div>
                                        <p style={{
                                            fontSize: '16px',
                                            lineHeight: '1.6',
                                            color: '#333',
                                            marginBottom: '30px',
                                            fontStyle: 'italic'
                                        }}>
                                            "{currentTestimonial.quote}"
                                        </p>
                                    </div>
                                    <div>
                                        <h4 style={{ marginBottom: '5px', fontWeight: '600' }}>
                                            {currentTestimonial.author}
                                        </h4>
                                        <p style={{ color: '#666', fontSize: '14px' }}>
                                            {currentTestimonial.role}
                                        </p>
                                    </div>
                                </div>

                                <div className="array-button" aria-label="Testimonial navigation" style={{ marginTop: '20px', display: 'flex', gap: '12px', justifyContent: 'center' }}>
                                    <button 
                                        className="array-prev" 
                                        aria-label="Previous testimonial"
                                        onClick={handlePrevTestimonial}
                                        style={{
                                            background: '#e0e0e0',
                                            border: 'none',
                                            borderRadius: '50%',
                                            width: '44px',
                                            height: '44px',
                                            cursor: 'pointer',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            transition: 'background 0.3s ease'
                                        }}
                                        onMouseEnter={(e) => e.target.style.background = '#d0d0d0'}
                                        onMouseLeave={(e) => e.target.style.background = '#e0e0e0'}
                                    >
                                        <i className="bi bi-chevron-left" aria-hidden="true"></i>
                                    </button>
                                    <button 
                                        className="array-next" 
                                        aria-label="Next testimonial"
                                        onClick={handleNextTestimonial}
                                        style={{
                                            background: '#e0e0e0',
                                            border: 'none',
                                            borderRadius: '50%',
                                            width: '44px',
                                            height: '44px',
                                            cursor: 'pointer',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            transition: 'background 0.3s ease'
                                        }}
                                        onMouseEnter={(e) => e.target.style.background = '#d0d0d0'}
                                        onMouseLeave={(e) => e.target.style.background = '#e0e0e0'}
                                    >
                                        <i className="bi bi-chevron-right" aria-hidden="true"></i>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {showVideoModal && (
                <div style={{
                    position: 'fixed',
                    inset: 0,
                    backgroundColor: 'rgba(0, 0, 0, 0.9)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 1000
                }}>
                    <div style={{
                        position: 'relative',
                        width: '90%',
                        maxWidth: '1000px',
                        aspectRatio: '16 / 9'
                    }}>
                        <button
                            onClick={() => setShowVideoModal(false)}
                            style={{
                                position: 'absolute',
                                top: '-50px',
                                right: 0,
                                background: 'none',
                                border: 'none',
                                color: '#fff',
                                fontSize: '40px',
                                cursor: 'pointer',
                                zIndex: 1001
                            }}
                        >
                            ×
                        </button>
                        <iframe
                            style={{
                                width: '100%',
                                height: '100%',
                                border: 'none',
                                borderRadius: '8px'
                            }}
                            src={videoUrl?.embed || "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"}
                            title="Video"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        ></iframe>
                    </div>
                </div>
            )}
        </section>
    );
};

export default VideoTestimonial;
