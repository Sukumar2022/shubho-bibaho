import { motion } from "motion/react";
import { ArrowUp, CalendarHeart, MapPin, Sparkles } from "lucide-react";

const FLOATING_PETALS = [
  { left: "10%", delay: 0, duration: 8.2, size: 11 },
  { left: "26%", delay: 1.4, duration: 9.0, size: 10 },
  { left: "48%", delay: 0.7, duration: 7.8, size: 12 },
  { left: "72%", delay: 2.1, duration: 8.6, size: 10 },
  { left: "88%", delay: 1.1, duration: 9.2, size: 11 },
];

// 1. Change live site URL or WhatsApp message here
const inviteUrl = "https://shubho-bibaho-gamma.vercel.app/";
const shareText = encodeURIComponent(
  `মৃণাল ও সোমার শুভ বিবাহ ও প্রীতিভোজের সাদর আমন্ত্রণ রইল। বিস্তারিত দেখতে ও কিউআর কোড/লিংক খুলুন:\n${inviteUrl}`,
);
const whatsappShareUrl = `https://wa.me/?text=${shareText}`;

// 2. Change default banner text here (or pass as props in App.jsx)
export default function Banner9({
  eyebrow = "সবিনয় অনুরোধ",
  heading = "অবশ্যই আসবেন",
  subHeading = "আপনাদের হাসিমুখ, ভালোবাসা আর আশীর্বাদই আমাদের এই শুভ দিনের সবচেয়ে বড় উপহার।",
  blessingNote = "সপরিবারে আমন্ত্রিত — আপনাদের উপস্থিতিতে পূর্ণ হোক আমাদের আনন্দের আসর।",
  coupleNames = "মৃণাল ও সোমা",
  signOff = "অপেক্ষায় — দোয়ারি ও পাত্র পরিবার",
  onBackToDates,
  onScrollTop,
}) {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-gradient-to-b from-[#FAF3E3] via-[#F3E4C8] to-[#E6CFA5] text-[#2B1815] flex flex-col justify-between py-14 px-4 sm:px-8">
      {/* Subtle Alpana Mandala Background */}
      <motion.svg
        viewBox="0 0 600 600"
        animate={{ rotate: -360 }}
        transition={{ duration: 110, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[540px] sm:w-[700px] sm:h-[700px] text-[#D8B982]/45"
        fill="none"
      >
        {Array.from({ length: 24 }).map((_, idx) => (
          <g key={idx} transform={`rotate(${idx * 15} 300 300)`}>
            <path
              d="M300 50 C322 115, 322 165, 300 205 C278 165, 278 115, 300 50 Z"
              stroke="currentColor"
              strokeWidth="2"
            />
            <circle cx="300" cy="224" r="3.5" fill="currentColor" />
          </g>
        ))}
        <circle
          cx="300"
          cy="300"
          r="185"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray="7 6"
        />
        <circle
          cx="300"
          cy="300"
          r="135"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </motion.svg>

      {/* Floating Marigold Petals */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden z-10">
        {FLOATING_PETALS.map((petal, idx) => (
          <motion.span
            key={idx}
            style={{
              left: petal.left,
              width: petal.size,
              height: petal.size * 0.72,
            }}
            initial={{ y: -20, opacity: 0, rotate: 0 }}
            animate={{
              y: ["-5%", "105%"],
              opacity: [0, 0.85, 0.85, 0],
              rotate: [0, 180, 360],
              x: [0, 16, -14, 0],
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

      {/* Top Decorative Badge */}
      <div className="relative z-20 flex justify-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4A338]/60 bg-[#FFFDF8]/80 px-4 py-1 text-xs font-bold text-[#9E1B24] shadow-xs">
          <Sparkles className="w-3.5 h-3.5 text-[#C6922E]" />
          <span>{eyebrow}</span>
        </span>
      </div>

      {/* Center Invitation Welcome Card */}
      <motion.div
        initial={{ opacity: 0, y: 26, scale: 0.97 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-20 max-w-3xl mx-auto w-full my-auto rounded-3xl border-2 border-[#D4A338]/75 bg-[#FFFDF8]/90 px-6 py-10 sm:px-12 sm:py-14 text-center shadow-2xl"
      >
        <h2 className="font-bengali-display text-5xl sm:text-6xl md:text-7xl text-[#9E1B24] leading-[1.18] drop-shadow-xs">
          {heading}
        </h2>

        {/* Ornamental Gold Flourish */}
        <div className="mt-4 flex items-center justify-center gap-2.5 text-[#C6922E]">
          <span className="h-[1.5px] w-16 sm:w-24 bg-gradient-to-r from-transparent to-[#C6922E]" />
          <span className="w-2.5 h-2.5 rotate-45 bg-[#C6922E]" />
          <span className="text-xs">✦</span>
          <span className="w-2.5 h-2.5 rotate-45 bg-[#C6922E]" />
          <span className="h-[1.5px] w-16 sm:w-24 bg-gradient-to-l from-transparent to-[#C6922E]" />
        </div>

        <p className="mt-6 text-base sm:text-lg font-semibold text-[#3B231E] leading-relaxed max-w-xl mx-auto">
          {subHeading}
        </p>

        <p className="mt-3 text-xs sm:text-sm text-[#6E4E46] leading-relaxed max-w-lg mx-auto">
          {blessingNote}
        </p>

        <div className="mt-8 pt-6 border-t border-[#E6D2AE]">
          <p className="font-bengali-display text-3xl sm:text-4xl text-[#9E1B24]">
            {coupleNames}
          </p>
          <p className="mt-1.5 text-xs sm:text-sm font-semibold text-[#5C4038]">
            {signOff}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          {onBackToDates && (
            <button
              type="button"
              onClick={onBackToDates}
              className="inline-flex items-center gap-2 rounded-full border border-[#9E1B24]/30 bg-[#FAF3E3] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#9E1B24] hover:bg-[#F3E4C8] transition-colors cursor-pointer"
            >
              <CalendarHeart className="w-4 h-4 text-[#C6922E]" />
              <span>দিনক্ষণ ও ম্যাপ</span>
            </button>
          )}

          {onScrollTop && (
            <button
              type="button"
              onClick={onScrollTop}
              className="inline-flex items-center gap-2 rounded-full bg-[#9E1B24] px-6 py-2.5 text-xs sm:text-sm font-semibold text-[#FAF3E3] shadow-md hover:bg-[#7E131B] transition-colors cursor-pointer"
            >
              <ArrowUp className="w-4 h-4 text-[#F4A922]" />
              <span>শুরুতে ফিরে যান</span>
            </button>
          )}
        </div>
      </motion.div>

      {/* Bottom Footer & Share Section */}
      <div className="relative z-20 mt-8 flex flex-col items-center gap-4">
        <div className="text-center text-xs text-[#6E5148] flex flex-wrap items-center justify-center gap-2">
          <MapPin className="w-3.5 h-3.5 text-[#9E1B24]" />
          <span>শুভ বিবাহ ও প্রীতিভোজ • সাদর আমন্ত্রণ</span>
          {/* 3. Change footer credit here */}
          <span>🎁 from Sukumar</span>
        </div>

        <div className="flex flex-col items-center">
          {/* 4. Change QR image path or WhatsApp button text/style here */}
          <img
            src="/images/invite-qr.png"
            alt="নিমন্ত্রণপত্রের কিউআর কোড"
            className="w-28 h-28 rounded-xl border border-[#D4A338]/70 bg-white p-2 shadow-sm"
          />
          <span className="mt-2 text-xs text-[#6E4E46]">
            মোবাইলে স্ক্যান করে শেয়ার করুন
          </span>

          <a
            href={whatsappShareUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#1F8A4C] px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-sm hover:bg-[#176B3B] transition-colors"
          >
            <span>হোয়াটসঅ্যাপে শেয়ার করুন</span>
          </a>
        </div>
      </div>
    </section>
  );
}
