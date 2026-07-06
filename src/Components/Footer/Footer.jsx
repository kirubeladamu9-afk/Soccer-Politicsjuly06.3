import { Link } from "react-router-dom";

const Footer = () => {
    return (
        <footer className="footer-section position-relative">
            <div className="footer-widgets-wrapper style1 fix">
                <div className="shape1"><img src="/assets/images/shape/footerShape1_1.png" alt="shape" /></div>
                <div className="shape2"><img src="/assets/images/shape/footerShape1_2.png" alt="shape" /></div>
                <div className="shape3"><img src="/assets/images/shape/footerShape1_3.png" alt="shape" /></div>
                <div className="container">
                    <div className="row">
                        <div className="col-xl-4 col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".2s">
                            <div className="single-footer-widget">
                                <div className="widget-head">
                                    <Link to="/">
                                        <img src="/public/assets/images/logo/sports-politics-logo.webp" alt="Football & Politics" width="200" height="80" />
                                    </Link>
                                </div>
                                <div className="footer-content">
                                    <p>
                                        እግር ኳስን እንደ ምላሽ ሰጪ የጂኦፖለቲክስ ፣ ምላሽ ሰጪ ህጋዊ መድረክ ፣ እና ማህበረሰብ ፊት ጌታ
                                        ማሰስ — ጨዋታ ፣ ህግ እና ስልጣን መገናኛ ላይ ምርምር እና ትንተና።
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="col-xl-2 col-lg-4 col-md-6 ps-lg-5 wow fadeInUp" data-wow-delay=".4s">
                            <div className="single-footer-widget">
                                <div className="widget-head">
                                    <h3>ጉዳዮች</h3>
                                </div>
                                <ul className="list-area">
                                    <li>
                                        <Link to="/">
                                            ፖለቲካ እና ስልጣን
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="/">
                                            ህግ እና አስተዳደር
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="/">
                                            ማህበረሰብ እና ስነ-ምግባር
                                        </Link>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="col-xl-2 col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".8s">
                            <div className="single-footer-widget">
                                <div className="widget-head">
                                    <h3>ዳሰሳ</h3>
                                </div>
                                <ul className="list-area">
                                    <li>
                                        <Link to="/">
                                            ስለ ብዙ
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="/">
                                            ባህሪዎች
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="/">
                                            ብሎግ
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="/">
                                            ከእኛ ጋር ይገናኙ
                                        </Link>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="col-xl-4 col-lg-4 col-md-6">
                            <div className="single-footer-widget">
                                <div className="contact-box">
                                    <div className="subtitle">ሙያ ግንኙነት</div>
                                    <div className="widget-head">ታሪክ፣ ወረቀት ወይም ሀሳብ ይዘወውታልን?</div>
                                    <div className="text">
                                        ከእግር ኳስ፣ ህግ እና ፖለቲካ መገናኛ ላይ ሲሰሩ ተመራማሪዎች፣ ህግ ባለሙያዎች እና
                                        ጋዜጠኞችን ከመተዋወቅ ይደሰታሉ።
                                    </div>
                                    <div className="info">
                                        <div className="icon"><svg xmlns="http://www.w3.org/2000/svg" width="22" height="23"
                                                viewBox="0 0 22 23" fill="none">
                                                <path
                                                    d="M3.66671 4.16699H18.3334C19.3417 4.16699 20.1667 4.99199 20.1667 6.00033V17.0003C20.1667 18.0087 19.3417 18.8337 18.3334 18.8337H3.66671C2.65837 18.8337 1.83337 18.0087 1.83337 17.0003V6.00033C1.83337 4.99199 2.65837 4.16699 3.66671 4.16699Z"
                                                    stroke="#5236FF" strokeWidth="2" strokeLinecap="round"
                                                    strokeLinejoin="round" />
                                                <path d="M20.1667 6L11 12.4167L1.83337 6" stroke="#5236FF" strokeWidth="2"
                                                    strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        </div>
                                        <div className="link">
                                            <a href="mailto:editorial@yourdomain.com">editorial@yourdomain.com</a> <br/>
                                            <a href="mailto:contributors@yourdomain.com">contributors@yourdomain.com</a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="footer-bottom style1">
                <div className="container">
                    <div className="footer-wrapper d-flex align-items-center justify-content-between">
                        <p className="wow fadeInLeft" data-wow-delay=".3s">
                            © 2026 በ EKD Tech የጣልቀት። ሁሉም መብቶች የተጠበቁ ናቸው።
                        </p>
                        <ul className="social-links" data-wow-delay=".5s">
                            <li> <a href="#"><i className="bi bi-twitter"></i></a> </li>
                            <li> <a href="#"><i className="bi bi-linkedin"></i></a> </li>
                            <li> <a href="#"><i className="bi bi-instagram"></i></a> </li>
                            <li> <a href="#"><i className="bi bi-youtube"></i></a> </li>
                        </ul>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
