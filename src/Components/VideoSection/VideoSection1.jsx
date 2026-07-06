import { useState, useEffect } from "react";

const VideoSection1 = ({ subtitle, title, content, videoUrl }) => {
    const [showVideoModal, setShowVideoModal] = useState(false);
    const [slideIndex, setSlideIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setSlideIndex(prev => (prev + 1) % 2);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    return (
        <section className="video-section">
            <style>{`
                @keyframes slideInRight {
                    from { opacity: 0; transform: translateX(100px); }
                    to   { opacity: 1; transform: translateX(0); }
                }
                .video-slide-in {
                    animation: slideInRight 0.8s ease-out forwards;
                }
                .video-carousel-wrapper {
                    position: relative;
                    overflow: hidden;
                }
                .video-carousel-track {
                    display: flex;
                    transition: transform 0.6s ease-in-out;
                    transform: translateX(${slideIndex === 0 ? '0' : '-100%'});
                }
                .video-carousel-slide {
                    min-width: 100%;
                    display: flex;
                    align-items: center;
                }
            `}</style>
            <div className="video-container-wrapper style1">
                <div className="container">
                    <div className="video-wrapper style1 section-padding fix">
                        <div className="video-carousel-wrapper">
                            <div className="video-carousel-track">
                                {/* Slide 1 */}
                                <div className="video-carousel-slide">
                                    <div className="row align-items-center gy-5" style={{ width: '100%' }}>
                                        <div className="col-lg-6">
                                            <div className="section-title-area">
                                                <div className="section-title">
                                                    <div className="subtitle wow fadeInUp" data-wow-delay=".2s">
                                                        {subtitle} <img src="/assets/images/icon/fireIcon.svg" alt="icon" />
                                                    </div>
                                                    <h2 className="title wow fadeInUp" data-wow-delay=".4s">{title}</h2>
                                                    <p className="section-desc wow fadeInUp" data-wow-delay=".6s">{content}</p>
                                                    <span className="read-more-link wow fadeInUp" data-wow-delay=".7s" style={{ display: 'inline-block', marginTop: '15px', fontWeight: '600', color: '#282C32', textDecoration: 'none', transition: 'opacity 0.3s ease', cursor: 'pointer' }} onMouseEnter={(e) => e.currentTarget.style.opacity = '0.7'} onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}>Read more →</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-lg-6">
                                            <div className="video-player-wrapper video-slide-in">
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
                                                        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover' }}
                                                    />
                                                    <button
                                                        onClick={() => setShowVideoModal(true)}
                                                        aria-label="Play video"
                                                        style={{
                                                            position: 'absolute',
                                                            top: '50%',
                                                            left: '50%',
                                                            transform: 'translate(-50%, -50%)',
                                                            background: 'rgba(255,255,255,0.9)',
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
                                                        onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,1)'}
                                                        onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.9)'}
                                                    >
                                                        <svg width="32" height="32" viewBox="0 0 24 24" fill="#333">
                                                            <path d="M8 5v14l11-7z" />
                                                        </svg>
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Slide 2 - Duplicate for auto-slide effect */}
                                <div className="video-carousel-slide">
                                    <div className="row align-items-center gy-5" style={{ width: '100%' }}>
                                        <div className="col-lg-6">
                                            <div className="section-title-area">
                                                <div className="section-title">
                                                    <div className="subtitle wow fadeInUp" data-wow-delay=".2s">
                                                        {subtitle} <img src="/assets/images/icon/fireIcon.svg" alt="icon" />
                                                    </div>
                                                    <h2 className="title wow fadeInUp" data-wow-delay=".4s">{title}</h2>
                                                    <p className="section-desc wow fadeInUp" data-wow-delay=".6s">{content}</p>
                                                    <span className="read-more-link wow fadeInUp" data-wow-delay=".7s" style={{ display: 'inline-block', marginTop: '15px', fontWeight: '600', color: '#282C32', textDecoration: 'none', transition: 'opacity 0.3s ease', cursor: 'pointer' }} onMouseEnter={(e) => e.currentTarget.style.opacity = '0.7'} onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}>Read more →</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-lg-6">
                                            <div className="video-player-wrapper video-slide-in">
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
                                                        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover' }}
                                                    />
                                                    <button
                                                        onClick={() => setShowVideoModal(true)}
                                                        aria-label="Play video"
                                                        style={{
                                                            position: 'absolute',
                                                            top: '50%',
                                                            left: '50%',
                                                            transform: 'translate(-50%, -50%)',
                                                            background: 'rgba(255,255,255,0.9)',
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
                                                        onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,1)'}
                                                        onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.9)'}
                                                    >
                                                        <svg width="32" height="32" viewBox="0 0 24 24" fill="#333">
                                                            <path d="M8 5v14l11-7z" />
                                                        </svg>
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Video Modal */}
            {showVideoModal && (
                <div
                    onClick={() => setShowVideoModal(false)}
                    style={{
                        position: 'fixed', inset: 0,
                        backgroundColor: 'rgba(0,0,0,0.9)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        zIndex: 1000
                    }}
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        style={{ position: 'relative', width: '90%', maxWidth: '1000px', aspectRatio: '16/9' }}
                    >
                        <button
                            onClick={() => setShowVideoModal(false)}
                            style={{
                                position: 'absolute', top: '-50px', right: 0,
                                background: 'none', border: 'none',
                                color: '#fff', fontSize: '40px', cursor: 'pointer', zIndex: 1001
                            }}
                        >×</button>
                        <iframe
                            style={{ width: '100%', height: '100%', border: 'none', borderRadius: '8px' }}
                            src={videoUrl?.embed || "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"}
                            title="Video"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        />
                    </div>
                </div>
            )}
        </section>
    );
};

export default VideoSection1;
