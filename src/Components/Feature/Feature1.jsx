import FeatureCard from "../Card/FeatureCard";
import SectionTitle from "../Common/SectionTitle";

const Feature1 = () => {
  return (
    <section className="wcu-section section-padding fix">
      <div className="wcu-container-wrapper style1">
        <div className="container">
          <div className="section-title text-center mxw-685 mx-auto wow fadeInUp" data-wow-delay=".2s">
            <SectionTitle
              SubTitle="ለምንድነው ከፊታችን ይከታተሉ"
              Title="ለአድናቂዎች፣ ተመራማሪዎች እና ህግ ባለሙያዎች የተቀየሰ"
            ></SectionTitle>
          </div>
          <div className="wcu-wrapper style1">
            <div className="row gy-5 d-flex justify-content-center">
              <div className="col-xl-4 d-flex justify-content-center">
                <div className="wcu-content">
                  <FeatureCard
                    img="/assets/images/icon/wcuIcon1_1.svg"
                    title="ባለሙያ ተገምግሟል ምርምር"
                    content="ይህንኑ ለምርምር ሪእስ ተባብ ከሚሆኑ ፖለቲካ ሳይንቲስቶች፣ ስፖርት ጠበቆች እና ማህበራዊ ባለሙያዎች ይገመገማል።"
                  ></FeatureCard>
                  <FeatureCard
                    img="/assets/images/icon/wcuIcon1_2.svg"
                    title="ሦስት ግልጽ ምሰሶ"
                    content="ፖለቲካ እና ስልጣን፣ ህግ እና አስተዳደር፣ ማህበረሰብ እና ስነ-ምግባር — በምትፈልገው መንገድ ሊያገኙ።"
                  ></FeatureCard>
                  <FeatureCard
                    img="/assets/images/icon/wcuIcon1_3.svg"
                    title="ብዙ-ቅርጽ ይዘት"
                    content="ጽሁፎች፣ የምርምር ወረቀቶች፣ ፖድካስቶች፣ ቪዲዮዎች እና ግራፊኮች በአንድ ቦታ።"
                  ></FeatureCard>
                </div>
              </div>
              <div className="col-xl-4 d-flex justify-content-center">
                <div className="wcu-thumb wow fadeInUp" data-wow-delay=".2s">
                  <div className="main-thumb wow bounceInUp" data-wow-delay=".6s"><img
                    src="/assets/images/wcu/wcuThumb1_1.png" alt="thumb" /></div>
                  <div className="shape"><img src="/assets/images/shape/wcuThumbShape1_1.png" alt="shape" />
                  </div>
                </div>
              </div>
              <div className="col-xl-4 d-flex justify-content-center justify-content-xl-end">
                <div className="wcu-content">
                  <FeatureCard
                    img="/assets/images/icon/wcuIcon1_4.svg"
                    title="ተግባቦታዊ ታሪክ አወጋግ"
                    content="አሁንም ካርታዎች ኪዴታዎች እግር ኳስ ህግ ፖለቲካ በየወቅቱ እንዴት ሂደመወጣት እንደሚያሳዩ።"
                  ></FeatureCard>
                  <FeatureCard
                    img="/assets/images/icon/wcuIcon1_5.svg"
                    title="ግጥሚያ ትንተና ሳይሆን"
                    content="ብዙ ሰዓታችን ግጥሚያ ትግሙ አድናቂዎች መግረዝ ወደ ሳይ ታዘታ ፍላጎት።"
                  ></FeatureCard>
                  <FeatureCard
                    img="/assets/images/icon/wcuIcon1_6.svg"
                    title="ለውይይት የተቀየሰ"
                    content="ጨዋታውን ሾላሙ ኃይሎች ዙሪያ ፖለቲካ፣ ህግ እና ስነ-ምግባር ነክ ለውይይት መድረክ።"
                  ></FeatureCard>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Feature1;
