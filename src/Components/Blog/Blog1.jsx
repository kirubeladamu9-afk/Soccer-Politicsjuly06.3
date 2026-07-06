import { Link } from "react-router-dom";

const Blog1 = () => {
    return (

        <section className="blog-section section-padding fix">
            <div className="container">
                <div className="blog-wrapper style1">
                    <div className="section-title text-center mxw-685 mx-auto">
                        <div className="subtitle wow fadeInUp" data-wow-delay=".2s">
                            የቅርብ ጊዜ መጣጥፎች <img src="/assets/images/icon/fireIcon.svg" alt="icon" />
                        </div>
                        <h2 className="title wow fadeInUp" data-wow-delay=".4s">ፖለቲካ | ሕግ | ማህበረሰብ</h2>
                    </div>
                    <div className="row gy-5">
                        <div className="col-xl-4 col-md-6">
                            <div className="blog-card style1 wow fadeInUp" data-wow-delay=".2s">
                                <div className="thumb">
                                    <img src="/assets/images/blog/gulf-states-football-softpower.webp" alt="thumb" />
                                </div>
                                <div className="body">
                                    <div className="tag-meta">
                                        <img src="/assets/images/icon/FolderIcon.svg" alt="icon" />
                                        ፖለቲካ
                                    </div>
                                    <h3><Link to="/">የኢፌፌ አስተዳደር ቀውስ፦ ማን ይቆጣጠራል?</Link></h3>
                                    <div className="blog-meta">
                                        <div className="item child1">
                                            <span className="icon">
                                                <img src="/assets/images/icon/userIcon.svg" alt="icon" />
                                            </span>
                                            <span className="text">ሰኔ 25, 2018</span>
                                        </div>
                                        <div className="item">
                                            <span className="icon">
                                                <img src="/assets/images/icon/calendar.svg" alt="icon" />
                                            </span>
                                            <span className="text">ናሙና ጽሑፍ — ይህ ቦታ ማስቀመጫ ጽሑፍ ነው። እባክዎ የመጀመሪያውን መጣጥፍ ይዘት ይላኩ።</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-xl-4 col-md-6">
                            <div className="blog-card style1 wow fadeInUp" data-wow-delay=".4s">
                                <div className="thumb">
                                    <img src="/assets/images/blog/football-transfer-law-power.webp" alt="thumb" />
                                </div>
                                <div className="body">
                                    <div className="tag-meta">
                                        <img src="/assets/images/icon/FolderIcon.svg" alt="icon" />
                                        ሕግ
                                    </div>
                                    <h3><Link to="/">የፊፋ ውል ውዝግቦች እና የተጫዋቾች መብት</Link></h3>
                                    <div className="blog-meta">
                                        <div className="item child1">
                                            <span className="icon">
                                                <img src="/assets/images/icon/userIcon.svg" alt="icon" />
                                            </span>
                                            <span className="text">ሰኔ 20, 2018</span>
                                        </div>
                                        <div className="item">
                                            <span className="icon">
                                                <img src="/assets/images/icon/calendar.svg" alt="icon" />
                                            </span>
                                            <span className="text">ናሙና ጽሑፍ — ይህ ቦታ ማስቀመጫ ጽሑፍ ነው።</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-xl-4 col-md-6">
                            <div className="blog-card style1 wow fadeInUp" data-wow-delay=".6s">
                                <div className="thumb">
                                    <img src="/assets/images/blog/racism-football-law.webp" alt="thumb" />
                                </div>
                                <div className="body">
                                    <div className="tag-meta">
                                        <img src="/assets/images/icon/FolderIcon.svg" alt="icon" />
                                        ማህበረሰብ
                                    </div>
                                    <h3><Link to="/">የሴቶች እግር ኳስ በኢትዮጵያ፦ የተካተተ እድገት</Link></h3>
                                    <div className="blog-meta">
                                        <div className="item child1">
                                            <span className="icon">
                                                <img src="/assets/images/icon/userIcon.svg" alt="icon" />
                                            </span>
                                            <span className="text">ሰኔ 15, 2018</span>
                                        </div>
                                        <div className="item">
                                            <span className="icon">
                                                <img src="/assets/images/icon/calendar.svg" alt="icon" />
                                            </span>
                                            <span className="text">ናሙና ጽሑፍ — ይህ ቦታ ማስቀመጫ ጽሑፍ ነው።</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Blog1;
