import { useRef } from "react";
import { MotionConfig } from "motion/react";
import BackgroundMusic from "./component/BackgroundMusic";
import Banner1 from "./component/Banner1";
import Banner2 from "./component/Banner2";
import Banner3 from "./component/Banner3";
import Banner4 from "./component/Banner4";
import Banner5 from "./component/Banner5";
import Banner6 from "./component/Banner6";
import Banner7 from "./component/Banner7";
import Banner8 from "./component/Banner8";
import Banner9 from "./component/Banner9";
import CoupleGallery from "./component/CoupleGallery";

export default function App() {
  const banner1Ref = useRef(null);
  const banner2Ref = useRef(null);
  const banner3Ref = useRef(null);
  const banner4Ref = useRef(null);
  const banner5Ref = useRef(null);
  const banner6Ref = useRef(null);
  const banner7Ref = useRef(null);
  const banner8Ref = useRef(null);
  const banner9Ref = useRef(null);

  const handleOpenInvite = () => {
    banner2Ref.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleOpenBanner3 = () => {
    banner3Ref.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleOpenBanner5 = () => {
    banner5Ref.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleBackToDates = () => {
    banner8Ref.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleScrollTop = () => {
    banner1Ref.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <MotionConfig reducedMotion="user">
      <main className="min-h-screen bg-[#FAF3E3]">
        <BackgroundMusic
          src="/audio/wedding-song.mp3"
          label="শুভ সানাই ও গান"
          volume={0.45}
        />
        {/* First Full-Screen Hero Banner */}
        <div ref={banner1Ref}>
          <Banner1
            brideName="মৃণাল"
            groomName="সোমা"
            bengaliDate="২৬শে অগ্রহায়ণ ১৪৩৩"
            leftTrayImg="/images/borondala.png"
            rightTrayImg="/images/right-borondala.png"
            onOpenInvite={handleOpenInvite}
          />
        </div>
        {/* Banner 2: Auto-Opening Doors on Scroll + Bride Image & Extra Details */}
        <div ref={banner2Ref}>
          <Banner2
            personName="সোমা"
            sideLabel="কনে পক্ষ • পাত্র পরিবার"
            parentsText="পিতা: শ্রী অচিন্ত্য পাত্র ও মা: শ্রীমতী কাকলী মুখোপাধ্যায়"
            locationText="গঙ্গাধারপুর, পাঁচলা, হাওড়া"
            specialNote="চন্দনের ফোঁটা, আলতা রাঙা পা আর বেনারসির সাজে শুরু হচ্ছে আমাদের ঘরের মেয়ের নতুন অধ্যায়।"
            heroImage="/images/somadi.jpg"
            onNext={handleOpenBanner3}
          />
        </div>
        {/* Banner 3: Groom Side */}
        <div ref={banner3Ref}>
          <Banner3
            groomName="মৃণাল"
            captionText="টোপরটা এখনো সোজা করে পরতে শেখেনি।"
            groomImage="/images/mrinal.png"
          />
        </div>
        {/* Banner 4: Gantchhora Couple Story with Parting Stage Curtains */}
        <div ref={banner4Ref}>
          <Banner4
            heading="গাঁটছড়া"
            subHeading="দু জনের গল্প, মাত্র তিন লাইনে, Not Possible, but we did it!"
            coupleImage="/images/together.jpg"
            onNext={handleOpenBanner5}
          />
        </div>
        {/* Banner 5: Two Families & Blessings */}
        <div ref={banner5Ref}>
          <Banner5
            title="দুই বাড়ি"
            subtitle="যাঁদের আশীর্বাদে এই দিন"
            brideSide={{
              salutation: "কল্যাণীয়া",
              name: "সোমা",
              father: "শ্রী অচিন্ত্য পাত্র",
              mother: "শ্রীমতী কাকলী মুখোপাধ্যায়",
              address: "গঙ্গাধারপুর, পাঁচলা, হাওড়া",
              image: "/images/bride-family.png",
              label: "কনেপক্ষ",
            }}
            groomSide={{
              salutation: "কল্যাণীয়",
              name: "মৃণাল",
              father: "শ্রী উত্তম দোয়ারী",
              mother: "শ্রীমতী সন্ধ্যা দোয়ারী",
              address: "জুজারসাহা সিংহবাহিনীতলা, পাঁচলা, হাওড়া",
              image: "/images/groom-family.png",
              label: "বরপক্ষ",
            }}
            leftTrayImg="/images/borondala.png"
            rightTrayImg="/images/right-borondala.png"
          />
        </div>
        {/* Banner 6: Unrolling Scroll Ceremonies Carousel */}
        <div ref={banner6Ref}>
          <Banner6 heading="অনুষ্ঠান" />
        </div>
        {/* Banner 7: Traditional Bengali Wedding Card Layout */}
        <div ref={banner7Ref}>
          <Banner7 />
        </div>
        {/* Banner 8: Dinkkhon Dates, Venues & Live Countdown */}
        <div ref={banner8Ref}>
          <Banner8
            config={{
              targetDate: "2026-12-13T20:12:00+05:30",
              mapUrl: "https://maps.app.goo.gl/Ri6nggBrRSA7qtLY6",
              bn: {
                heading: "দিনক্ষণ",
                biyeTitle: "শুভ বিবাহ",
                biyeDate: "রবিবার, ২৬শে অগ্রহায়ণ ১৪৩৩",
                biyeLagna: "লগ্ন রাত ৮টা ১২ মিনিট",
                biyeVenueLabel: "স্থান",
                biyeVenue: "রজনীগন্ধা ভবন, বেহালা, কলকাতা",
                boubhatTitle: "প্রীতিভোজ (বৌভাত)",
                boubhatDate: "মঙ্গলবার, ২৮শে অগ্রহায়ণ ১৪৩৩",
                boubhatTime: "রাত ৮টা থেকে",
                boubhatVenueLabel: "স্থান",
                boubhatVenue: "জুজারসাহা সিংহবাহিনীতলা, পাঁচলা, হাওড়া",
                mapButton: "ম্যাপ দেখুন",
                units: ["দিন", "ঘণ্টা", "মিনিট", "সেকেন্ড"],
              },
              en: {
                heading: "Auspicious Dates",
                biyeTitle: "Shubho Bibaho",
                biyeDate: "Sunday, 13th December",
                biyeLagna: "Lagna at 8:12 PM",
                biyeVenueLabel: "Venue",
                biyeVenue: "Gangadharapur, Panchla, Howrah",
                boubhatTitle: "Pritibhoj (Boubhat)",
                boubhatDate: "Tuesday, 15th December",
                boubhatTime: "8:00 PM onwards",
                boubhatVenueLabel: "Venue",
                boubhatVenue:
                  "Dowari Bari, Jujersaha Singhabahinitala, Panchla, Howrah",
                mapButton: "View Map",
                units: ["Days", "Hours", "Minutes", "Seconds"],
              },
            }}
          />
        </div>
        
        <CoupleGallery
          photos={[
            {
              id: "1",
              src: "/images/img14.jpeg",
              title: "আমাদের প্রথম ছবি",
              caption: "একসাথে পথচলার শুরু",
              category: "story",
            },
            {
              id: "2",
              src: "/images/img1.jpeg",
              title: "সোমা",
              caption: "সাজের স্নিগ্ধতা",
              category: "bride",
            },
            {
              id: "3",
              src: "/images/img2.jpeg",
              title: "মৃণাল",
              caption: "চামিং হাসি",
              category: "groom",
            },
            {
              id: "4",
              src: "/images/img11.jpeg",
              title: "মৃণাল & সোমা",
              caption: "একসাথে ",
              category: "story",
            },
            {
              id: "5",
              src: "/images/img4.jpeg",
              title: "সোমা",
              caption: "বিয়ে বিয়ে ভাব",
              category: "bride",
            },
            {
              id: "6",
              src: "/images/img99.jpeg",
              title: "বর ও কনে",
              caption: "Engegement এর দিন",
              category: "story",
            },
            {
              id: "7",
              src: "/images/img12.jpeg",
              title: "সোমা & মৃণাল",
              caption: "হাসির ঝলক",
              category: "story",
            },
            
          ]}
        />
        {/* Banner 9: Please Come / Warm Closing Invitation */}
        <div ref={banner9Ref}>
          <Banner9
            onBackToDates={handleBackToDates}
            onScrollTop={handleScrollTop}
          />
        </div>
      </main>
    </MotionConfig>
  );
}
