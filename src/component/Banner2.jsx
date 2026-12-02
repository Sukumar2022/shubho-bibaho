import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Sparkles, Heart, MapPin } from "lucide-react";

const FLOATING_PETALS = [
  { left: "12%", delay: 0, duration: 7.5, size: 10 },
  { left: "28%", delay: 1.8, duration: 8.5, size: 12 },
  { left: "50%", delay: 0.9, duration: 7.8, size: 9 },
  { left: "70%", delay: 2.4, duration: 9.0, size: 11 },
  { left: "86%", delay: 1.2, duration: 8.2, size: 10 },
];

export default function Banner2({
  personName = "সোমা",
  sideLabel = "কনে পক্ষ • পাত্র পরিবার",
  parentsText = "পিতা: শ্রী অচিন্ত্য পাত্র ও মা: শ্রীমতী কাকলী মুখোপাধ্যায়", 
  locationText = "গঙ্গাধারপুর, পাঁচলা, হাওড়া",
  specialNote = "চন্দনের ফোঁটা, আলতা রাঙা পা আর বেনারসির সাজে শুরু হচ্ছে আমাদের ঘরের মেয়ের নতুন অধ্যায় ।",
  heroImage = "/images/somadi.jpg",
  onNext,
}) {
  const sectionRef = useRef(null);

  // Automatically swing doors open as the user scrolls through Banner2 
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 85%", "start 25%"],
  });

  const leftDoorRotate = useTransform(scrollYProgress, [0, 1], [0, -108]);
  const rightDoorRotate = useTransform(scrollYProgress, [0, 1], [0, 108]);
  const doorOverlayOpacity = useTransform(scrollYProgress, [0.75, 1], [1, 0]);
  const latchScale = useTransform(scrollYProgress, [0, 0.35], [1, 0]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-[#F7EFE1] via-[#EFE1C6] to-[#E3CFA8] text-[#2B1815] flex items-center"
    >
      {/* Revealed Inner Courtyard Content */}
      <div className="relative z-10 max-w-6xl mx-auto w-full px-6 py-16 grid md:grid-cols-12 gap-10 items-center">
        {/* Left: Bride Portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, x: -24 }}
          whileInView={{ opacity: 1, scale: 1, x: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="md:col-span-5 flex flex-col items-center"
        >
          <div className="relative w-full max-w-sm aspect-[4/4.4] rounded-2xl overflow-hidden border-2 border-[#D4A338]/70 shadow-2xl bg-[#FBF6EC]">
            <img
              src={heroImage}
              alt={`${personName} - শুভ বিবাহ`}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#5C1A14]/40 via-transparent to-transparent pointer-events-none" />
          </div>
        </motion.div>

        {/* Right: Title + Details Not Present in Banner 1 */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="md:col-span-7 text-center md:text-left"
        >
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#9E1B24]/10 text-[#9E1B24] text-xs font-bold tracking-wide">
            <Sparkles className="w-3.5 h-3.5 text-[#C6922E]" />
            <span>{sideLabel}</span>
          </span>

          <h2 className="mt-3 font-bengali-display text-5xl sm:text-6xl md:text-7xl text-[#A12B22] leading-[1.18]">
            আমাদের {personName}র
            <span className="block mt-1">বিয়ে</span>
          </h2>

          {/* Decorative Gold Flourish Line */}
          <div className="mt-4 flex items-center justify-center md:justify-start gap-2">
            <span className="h-[1.5px] w-16 bg-gradient-to-r from-transparent to-[#C6922E]" />
            <span className="w-2 h-2 rotate-45 bg-[#C6922E]" />
            <span className="h-[1.5px] w-28 bg-gradient-to-r from-[#C6922E] to-transparent" />
          </div>

          <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#4A322C] max-w-xl mx-auto md:mx-0">
            {specialNote}
          </p>

          {/* Extra Family & Ceremony Details (Not in Banner 1) */}
          <div className="mt-6 grid sm:grid-cols-2 gap-3.5 text-left">
            <div className="rounded-xl border border-[#DFC698] bg-[#FFFDF8]/85 p-4 shadow-xs">
              <p className="text-xs font-bold text-[#9E1B24]">অভিভাবক পরিচিতি</p>
              <p className="mt-1 text-xs sm:text-sm text-[#3B2722] leading-relaxed">
                {parentsText}
              </p>
            </div>

            <div className="rounded-xl border border-[#DFC698] bg-[#FFFDF8]/85 p-4 shadow-xs">
              <p className="text-xs font-bold text-[#9E1B24] flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#C6922E]" />
                <span>কনে বাড়ি ও সাজ</span>
              </p>
              <p className="mt-1 text-xs sm:text-sm text-[#3B2722] leading-relaxed">
                {locationText} • লাল বেনারসি ও শাঁখা-পলা
              </p>
            </div>
          </div>

          {onNext && (
            <div className="mt-6">
              <button
                type="button"
                onClick={onNext}
                className="inline-flex items-center gap-2 rounded-full bg-[#9E1B24] px-6 py-2.5 text-xs sm:text-sm font-semibold text-[#FAF3E3] shadow-md hover:bg-[#7E131B] transition-colors cursor-pointer"
              >
                <Heart className="w-4 h-4 text-[#F4A922]" />
                <span>পরের অধ্যায় দেখুন</span>
              </button>
            </div>
          )}
        </motion.div>
      </div>

      {/* Floating Marigold / Rose Petals */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden z-20">
        {FLOATING_PETALS.map((petal, idx) => (
          <motion.span
            key={idx}
            style={{
              left: petal.left,
              width: petal.size,
              height: petal.size * 0.7,
            }}
            initial={{ y: -20, opacity: 0, rotate: 0 }}
            animate={{
              y: ["-5%", "105%"],
              opacity: [0, 0.85, 0.85, 0],
              rotate: [0, 180, 360],
              x: [0, 18, -14, 0],
            }}
            transition={{
              duration: petal.duration,
              repeat: Infinity,
              delay: petal.delay,
              ease: "linear",
            }}
            className="absolute top-0 rounded-full bg-gradient-to-br from-[#F4A922] to-[#C83E2B] shadow-xs"
          />
        ))}
      </div>

      {/* Scroll-Driven Twin Teal Doors Overlay */}
      <motion.div
        style={{ opacity: doorOverlayOpacity }}
        className="pointer-events-none absolute inset-0 z-30 flex"
      >
        <div className="w-full h-full flex" style={{ perspective: "1400px" }}>
          {/* Left Door */}
          <motion.div
            style={{
              rotateY: leftDoorRotate,
              transformOrigin: "left center",
            }}
            className="relative w-1/2 h-full bg-gradient-to-b from-[#1E6B64] via-[#175852] to-[#10423D] border-r-2 border-[#0B2E2B] shadow-2xl flex items-center justify-end p-4 sm:p-8"
          >
            <div className="w-full h-full border-2 border-[#2A857C]/40 rounded-sm flex flex-col justify-between p-4 sm:p-8">
              <div className="h-1/2 border-2 border-[#0E3B37]/60 bg-[#1A625B]/50" />
              <div className="h-[42%] border-2 border-[#0E3B37]/60 bg-[#1A625B]/50" />
            </div>
          </motion.div>

          {/* Right Door */}
          <motion.div
            style={{
              rotateY: rightDoorRotate,
              transformOrigin: "right center",
            }}
            className="relative w-1/2 h-full bg-gradient-to-b from-[#1E6B64] via-[#175852] to-[#10423D] border-l-2 border-[#0B2E2B] shadow-2xl flex items-center justify-start p-4 sm:p-8"
          >
            <div className="w-full h-full border-2 border-[#2A857C]/40 rounded-sm flex flex-col justify-between p-4 sm:p-8">
              <div className="h-1/2 border-2 border-[#0E3B37]/60 bg-[#1A625B]/50" />
              <div className="h-[42%] border-2 border-[#0E3B37]/60 bg-[#1A625B]/50" />
            </div>
          </motion.div>

          {/* Center Golden Latch Ring (Fades out as doors swing open) */}
          <motion.div
            style={{ scale: latchScale, opacity: latchScale }}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-40 flex flex-col items-center gap-2"
          >
            <span className="w-12 h-12 rounded-full border-4 border-[#E5B84B] bg-[#144D48] shadow-lg flex items-center justify-center">
              <span className="w-4 h-4 rounded-full bg-[#E5B84B]" />
            </span>
            <span className="px-3.5 py-1 rounded-full bg-[#0F3C38]/90 text-[#F7E5B4] text-xs font-semibold border border-[#E5B84B]/50 shadow">
              নিচে স্ক্রল করুন
            </span>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}