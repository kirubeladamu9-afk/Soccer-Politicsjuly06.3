import About1 from "../Components/About/About1";
import Blog1 from "../Components/Blog/Blog1";
import Brand1 from "../Components/Brand/Brand1";
import Choose1 from "../Components/Choose/Choose1";
import Cta1 from "../Components/Cta/Cta1";
import Feature1 from "../Components/Feature/Feature1";
import Feature2 from "../Components/Feature/Feature2";
import HeroBanner1 from "../Components/HeroBanner/HeroBanner1";
import HowWork from "../Components/HowWork/HowWork";
import VideoSection1 from "../Components/VideoSection/VideoSection1";

const Home = () => {
    return (
        <div>
            <HeroBanner1
                subtitle="<span>አዲስ ፕሮጀክት — New Platform</span>እግር ኳስ ከሜዳው በላይ ነው"
                title="ፖለቲካ፣ ሕግ፣ ማህበረሰብ — እኛ በሦስቱም እንመረምራለን។ Football is more than the game; it's politics, law, and society."
                content="Football is a stage for geopolitics, a contested legal arena, and a mirror of society."
                btnname="የመጀመሪያውን መጣጥፍ ያንብቡ"
                btnurl="/blog"
                btntwo="ፖድካስት ያድምጡ"
                btn2url="/"
        ></HeroBanner1>
        <br/>
            <About1
                img1="/assets/images/about/aboutThumb1_1.png"
                img2="/assets/images/about/aboutThumb1_2.png"
                subtitle="ለምን ይሄን ጀመርኩ?"
                title="እግር ኳስ ከሜዳው በላይ ነው። የጂኦፖለቲካ ምድረፈላ፣ የተከራከረ ሕጋዊ ሜዳ፣ እና የማህበረሰብ መስተዋር።"
                content="ለደጋፊዎች፣ ለፖሊሲ አውጪዎች፣ ለጠንቃቃ ተመራማሪዎች፣ እና ለሕጋዊ ባለሙያዎች — ከማጅ ትንተና በላይ የሆነውን እንሰጣለን።"
                FeatureList={[
                    "ጽሁፎች",
                    "ፖድካስት",
                    "ስለ እኛ",
                ]}
                btnname="አግባብ"
                btnurl="/"
            ></About1>
            <HowWork></HowWork>
        <Feature1></Feature1>
        <Feature2></Feature2>
            <Cta1
                subtitle="ወርሃዊ ደብዳቤያችንን ይመዝገቡ"
                title="አዲስ መጣጥፎችን እና ፖድካስት ክፍሎችን በቀጥታ ወደ ኢሜይልዎ ይቀበሉ።"
                content="ኢሜይል አድራሻዎ"
                btnurl1="/"
                btnurl2="/"
                img="/assets/images/cta/subscribe.webp"
            ></Cta1>
            <Blog1></Blog1>
        </div>
    );
};

export default Home;
