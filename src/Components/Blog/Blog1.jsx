import { Link } from "react-router-dom";

const Blog1 = () => {
    return (

        <section className="blog-section section-padding fix">
            <div className="container">
                <div className="blog-wrapper style1">
                    <div className="section-title text-center mxw-685 mx-auto">
                        <div className="subtitle wow fadeInUp" data-wow-delay=".2s">
                            አሁን ከሆነውም ምርምር <img src="/assets/images/icon/fireIcon.svg" alt="icon" />
                        </div>
                        <h2 className="title wow fadeInUp" data-wow-delay=".4s">ወቅታዊ ጽሁፎች እና ትንተና</h2>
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
                                        ፖለቲካ እና ስልጣን
                                    </div>
                                    <h3><Link to="/">የባህረ ሰላጤ አገራት እግር ኳስን ለስላሳ ስልጣን እንዴት ይጠቀማሉ</Link></h3>
                                    <div className="blog-meta">
                                        <div className="item child1">
                                            <span className="icon">
                                                <img src="/assets/images/icon/userIcon.svg" alt="icon" />
                                            </span>
                                            <span className="text">በአርትዖት ቡድን</span>
                                        </div>
                                        <div className="item">
                                            <span className="icon">
                                                <img src="/assets/images/icon/calendar.svg" alt="icon" />
                                            </span>
                                            <span className="text">ጁን 12, 2026</span>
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
                                        ህግ እና አስተዳደር
                                    </div>
                                    <h3><Link to="/">የእግር ኳስ ሽግግር ህግ ውስጥ: ስልጣን ማን ሙሉ ነው</Link></h3>
                                    <div className="blog-meta">
                                        <div className="item child1">
                                            <span className="icon">
                                                <img src="/assets/images/icon/userIcon.svg" alt="icon" />
                                            </span>
                                            <span className="text">በአርትዖት ቡድን</span>
                                        </div>
                                        <div className="item">
                                            <span className="icon">
                                                <img src="/assets/images/icon/calendar.svg" alt="icon" />
                                            </span>
                                            <span className="text">ጁን 5, 2026</span>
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
                                        ማህበረሰብ እና ስነ-ምግባር
                                    </div>
                                    <h3><Link to="/">እግር ኳስ ውስጥ ዘረኝነት: ህግ ምን ማድረግ ይችላል እና ምን አልችልም</Link></h3>
                                    <div className="blog-meta">
                                        <div className="item child1">
                                            <span className="icon">
                                                <img src="/assets/images/icon/userIcon.svg" alt="icon" />
                                            </span>
                                            <span className="text">በአርትዖት ቡድን</span>
                                        </div>
                                        <div className="item">
                                            <span className="icon">
                                                <img src="/assets/images/icon/calendar.svg" alt="icon" />
                                            </span>
                                            <span className="text">ሜይ 28, 2026</span>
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
