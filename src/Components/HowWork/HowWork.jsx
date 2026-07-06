import SectionTitle from "../Common/SectionTitle";

const HowWork = () => {
    return (
        <section className="work-process-section section-padding fix">
            <div className="work-process-container-wrapper style1">
                <div className="container">
                    <div className="section-title text-center mxw-565 mx-auto">
                        <SectionTitle
                            SubTitle="የፅንሰ-ሀሳብ ማስታወሻ"
                            Title="በእግር ኳስ፣ ህግ እና ፖለቲካ ላይ የሚያተኩር የምርምር ንድፍ"
                        ></SectionTitle>
                    </div>
                    <div className="work-process-wrapper style1">
                        <div className="shape"><img src="/assets/images/shape/workProcessShape1_1.png" alt="shape" /></div>
                        <div className="row">
                            <div className="col-xl-4">
                                <div className="work-process-box style1 wow fadeInUp" data-wow-delay=".2s">
                                    <div className="step">ደረጃ - 01</div>
                                    <div className="title">ምርምር እና ምንጭ</div>
                                    <div className="text">ለእያንዳንዱ ታሪክ ፖለቲካዊ፣ ህጋዊ እና ማህበራዊ ገፅታዎችን በጥልቀት ልንመልከት።</div>
                                </div>
                            </div>
                            <div className="col-xl-4">
                                <div className="work-process-box style1 child2 wow fadeInUp" data-wow-delay=".4s">
                                    <div className="step">ደረጃ - 02</div>
                                    <div className="title">ባለሙያ ግምገማ</div>
                                    <div className="text">ፖለቲካ ሳይንቲስቶች፣ ስፖርት ጠበቆች እና ማህበራዊ ባለሙያዎች ትንተናችንን ያረጋግጣሉ።</div>
                                </div>
                            </div>
                            <div className="col-xl-4">
                                <div className="work-process-box style1 wow fadeInUp" data-wow-delay=".6s">
                                    <div className="step">ደረጃ - 03</div>
                                    <div className="title">ለህዝብ ተሳትፎ</div>
                                    <div className="text">ጽሁፎች፣ ወረቀቶች፣ ቪዲዮዎች እና ፖድካስቶች በመስጠት ለስብ ውይይት ተሳፋሪዎች አንድ ላይ።</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HowWork;
