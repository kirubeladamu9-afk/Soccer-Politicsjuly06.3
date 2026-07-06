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
                subtitle="<span>የምርምር ዲጂታል መድረክ</span>እግር ኳስ ህግ እና ስልጣን የሚገናኙበት"
                title="እግር ኳስ በፖለቲካ፣ ህግ እና ማህበረሰብ"
                content="እግር ኳስ ከአሁን በኋላ ስፖርት ብቻ አይደለም፤ በዓለም አቀፍ ደረጃ የፖለቲካ መሳሪያ እንዲሁም ውስብስብ የህግ መድረክ ነው። ይህ ፕሮጀክት የፖለቲካ መሪዎች እግር ኳስን እንዴት እንደሚጠቀሙበት፣ ስፖርቱ የህብረተሰባችንን ማንነት እንዴት እንደሚያንፀባርቅ እንዲሁም እግር ኳስን የሚገዙትን የህግ ማዕቀፎች ያጠናል።"
                btnname="ጽሁፎች ይመልከቱ"
                btnurl="/blog"
                btntwo="ፕሮጀክት ስለ"
                btn2url="/"
        ></HeroBanner1>
        <br/>
            <About1
                img1="/assets/images/about/aboutThumb1_1.png"
                img2="/assets/images/about/aboutThumb1_2.png"
                subtitle="ፕሮጀክት ስለ"
                title="እግር ኳስ ፖለቲካዊ እና ህጋዊ ስልጣን ስለ ጥልቅ ጥናት"
                content="እኛ የሞላ መች ሆነን ከአድናቂ ፣ ከፖሊሲ አውጪ ፣ ከተመራማሪ እና ከህግ ባለሙያዎች የሚጠበቁትን - በእግር ኳስ፣ ህግ እና ማህበረሰብ መካከል ያለውን ትስስር ለመስብሰብ ነው።"
                FeatureList={[
                    "እግር ኳስ ፖለቲካዊ እና ህጋዊ ገፅታዎች ላይ ጥልቅ ምርምር።",
                    "በፖለቲካ ሳይንቲስቶች፣ በስፖርት ጠበቆች እና በሶሺዮሎጂስቶች ግምገማ።",
                    "ጽሁፎች፣ ምርምር ወረቀቶች፣ ፖድካስቶች፣ ቪዲዮዎች እና ተግባቦታዊ ሪከታዎች።",
                ]}
                btnname="ተልእኮአችን ይወቁ"
                btnurl="/"
            ></About1>
            <HowWork></HowWork>
        <Feature1></Feature1>
        <Feature2></Feature2>
            <Cta1
                subtitle="ውይይቱን ይቀላቀሉ"
                title="ስለ እግር ኳስ ህግ እና ፖለቲካ አዲስ ምርምር ለመከታተል ይመዝገቡ።"
                content="ስለ እግር ኳስ ፖለቲካ እና ህግ አዲስ ጽሁፎች፣ ወረቀቶች እና ተግባቦታዊ ባህሪያት በመልካ ሳጥንዎ ይቀበሉ።"
                btnurl1="/"
                btnurl2="/"
                img="/assets/images/cta/subscribe.webp"
            ></Cta1>
            <Blog1></Blog1>
        </div>
    );
};

export default Home;
