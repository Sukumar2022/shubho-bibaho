import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { MapPin } from "lucide-react";

const BENGALI_DIGITS = "০১২৩৪৫৬৭৮৯";
const toBn = (num) =>
  String(num)
    .padStart(2, "0")
    .replace(/\d/g, (d) => BENGALI_DIGITS[d]);

const DEFAULT_CONFIG = {
  targetDate: "2026-12-13T20:12:00+05:30",
  mapUrl: "https://maps.app.goo.gl/Ri6nggBrRSA7qtLY6",
  
  bn: {
    heading: "দিনক্ষণ",
    biyeTitle: "শুভ বিবাহ",
    biyeDate: "রবিবার, ২৬শে অগ্রহায়ণ ১৪৩৩",
    biyeVenueLabel: "স্থান",
    biyeVenue: "গঙ্গাধারপুর, পাঁচলা, হাওড়া",
    boubhatTitle: "প্রীতিভোজ (বৌভাত)",
    boubhatDate: "মঙ্গলবার, ২৮শে অগ্রহায়ণ ১৪৩৩",
    boubhatTime: "রাত ৮টা থেকে",
    boubhatVenueLabel: "স্থান",
    boubhatVenue: "দোয়ারী বাড়ি, জুজারসাহা সিংহবাহিনীতলা, পাঁচলা, হাওড়া",
    mapButton: "ম্যাপ দেখুন",
    units: ["দিন", "ঘণ্টা", "মিনিট", "সেকেন্ড"],
  }, 
  en: {
    heading: "Auspicious Dates",
    biyeTitle: "Shubho Bibaho",
    biyeDate: "Sunday, 13th December",
    biyeVenueLabel: "Venue",
    biyeVenue: "Gangadharapur, Panchla, Howrah",
    boubhatTitle: "Pritibhoj (Boubhat)",
    boubhatDate: "Tuesday, 15th December",
    boubhatTime: "8:00 PM onwards",
    boubhatVenueLabel: "Venue",
    boubhatVenue: "Dowari Bari, Jujersaha Singhabahinitala, Panchla, Howrah",
    mapButton: "View Map",
    units: ["Days", "Hours", "Minutes", "Seconds"],
  },
};

export default function Banner8({ config = DEFAULT_CONFIG }) {
  const [lang, setLang] = useState("bn");
  const [timeLeft, setTimeLeft] = useState({
    days: 19,
    hours: 21,
    minutes: 49,
    seconds: 18,
  });

  useEffect(() => {
    const target = new Date(config.targetDate).getTime();
    if (Number.isNaN(target)) return;

    const updateTimer = () => {
      const diff = Math.max(0, target - Date.now());
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, [config.targetDate]);

  const copy = lang === "bn" ? config.bn : config.en;

  const formatUnit = (val) => (lang === "bn" ? toBn(val) : String(val).padStart(2, "0"));

  const countdownItems = [
    { value: formatUnit(timeLeft.days), label: copy.units[0] },
    { value: formatUnit(timeLeft.hours), label: copy.units[1] },
    { value: formatUnit(timeLeft.minutes), label: copy.units[2] },
    { value: formatUnit(timeLeft.seconds), label: copy.units[3] },
  ];

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-gradient-to-b from-[#FAF5EC] via-[#F4ECE0] to-[#EAE0D0] text-[#2B1815] py-12 px-4 sm:px-8 flex flex-col justify-between">
      {/* Subtle Background Alpana Mandala */}
      <motion.svg
        viewBox="0 0 600 600"
        animate={{ rotate: 360 }}
        transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] sm:w-[680px] sm:h-[680px] text-[#D8CBB8] opacity-45"
        fill="none"
      >
        {Array.from({ length: 24 }).map((_, idx) => (
          <g key={idx} transform={`rotate(${idx * 15} 300 300)`}>
            <path
              d="M300 45 C325 110, 325 165, 300 205 C275 165, 275 110, 300 45 Z"
              stroke="currentColor"
              strokeWidth="2"
            />
            <circle cx="300" cy="225" r="4" fill="currentColor" />
          </g>
        ))}
        <circle cx="300" cy="300" r="190" stroke="currentColor" strokeWidth="1.5" strokeDasharray="8 6" />
        <circle cx="300" cy="300" r="140" stroke="currentColor" strokeWidth="1.5" />
      </motion.svg>

      {/* Top Language Toggle (বং | English) */}
      <div className="relative z-20 flex justify-center">
        <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#6E544C]">
          <button
            type="button"
            onClick={() => setLang("bn")}
            className={`px-2 py-0.5 rounded transition-colors cursor-pointer ${
              lang === "bn"
                ? "text-[#9E1B24] underline underline-offset-4 font-bold"
                : "hover:text-[#9E1B24]"
            }`}
          >
            বাংলা
          </button>
          <span className="text-[#B5A393]">|</span>
          <button
            type="button"
            onClick={() => setLang("en")}
            className={`px-2 py-0.5 rounded transition-colors cursor-pointer ${
              lang === "en"
                ? "text-[#9E1B24] underline underline-offset-4 font-bold"
                : "hover:text-[#9E1B24]"
            }`}
          >
            English
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-20 max-w-5xl mx-auto w-full my-auto py-6 text-center">
        {/* Heading: দিনক্ষণ */}
        <motion.h2
          key={copy.heading}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.7 }}
          className="font-bengali-display text-5xl sm:text-6xl md:text-7xl text-[#A31C24] drop-shadow-xs"
        >
          {copy.heading}
        </motion.h2>

        {/* Ornamental Gold Flourish Divider */}
        <div className="mt-2 flex items-center justify-center gap-2 text-[#C6922E]">
          <span className="h-[1px] w-16 sm:w-24 bg-[#C6922E]/60" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#E88D14]" />
          <span className="text-xs">✦</span>
          <span className="h-[1px] w-16 sm:w-24 bg-[#C6922E]/60" />
        </div>

        {/* Two Columns: শুভ বিবাহ & প্রীতিভোজ (বৌভাত) */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-8 items-start">
          {/* Left: শুভ বিবাহ */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.7 }}
            className="flex flex-col items-center"
          >
            <h3 className="font-bengali-display text-3xl sm:text-4xl text-[#A31C24]">
              {copy.biyeTitle}
            </h3>

            <div className="mt-1.5 flex items-center gap-2 text-[#C6922E]">
              <span className="h-[1px] w-12 bg-[#C6922E]/50" />
              <span className="w-2 h-2 rounded-full bg-[#E88D14]" />
              <span className="h-[1px] w-12 bg-[#C6922E]/50" />
            </div>

            <p className="mt-3 text-sm sm:text-base font-bold text-[#3B2621]">
              {copy.biyeDate}
            </p>
            <p className="mt-1 text-xs sm:text-sm font-semibold text-[#5E443D]">
              {copy.biyeLagna}
            </p>

            <span className="mt-4 text-[11px] font-semibold text-[#8A6D62]">
              {copy.biyeVenueLabel}
            </span>
            <p className="mt-0.5 text-lg sm:text-xl font-bold text-[#9E1B24]">
              {copy.biyeVenue}
            </p>
          </motion.div>

          {/* Right: প্রীতিভোজ (বৌভাত) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="flex flex-col items-center"
          >
            <h3 className="font-bengali-display text-3xl sm:text-4xl text-[#A31C24]">
              {copy.boubhatTitle}
            </h3>

            <div className="mt-1.5 flex items-center gap-2 text-[#C6922E]">
              <span className="h-[1px] w-12 bg-[#C6922E]/50" />
              <span className="w-2 h-2 rounded-full bg-[#E88D14]" />
              <span className="h-[1px] w-12 bg-[#C6922E]/50" />
            </div>

            <p className="mt-3 text-sm sm:text-base font-bold text-[#3B2621]">
              {copy.boubhatDate}
            </p>
            <p className="mt-1 text-xs sm:text-sm font-semibold text-[#5E443D]">
              {copy.boubhatTime}
            </p>

            <span className="mt-4 text-[11px] font-semibold text-[#8A6D62]">
              {copy.boubhatVenueLabel}
            </span>
            <p className="mt-0.5 text-lg sm:text-xl font-bold text-[#9E1B24]">
              {copy.boubhatVenue}
            </p>
          </motion.div>
        </div>

        {/* Live Countdown Row */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-6 sm:gap-10"
        >
          {countdownItems.map((item, idx) => (
            <div key={idx} className="flex flex-col items-center">
              <span className="font-bengali-display text-4xl sm:text-5xl text-[#A31C24] leading-none">
                {item.value}
              </span>
              <span className="mt-2 text-xs font-medium text-[#7D635A]">
                {item.label}
              </span>
            </div>
          ))}
        </motion.div>

        {/* Map Action Button */}
        {config.mapUrl && (
          <div className="mt-8">
            <a
              href={config.mapUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#9E1B24] px-6 py-2.5 text-xs sm:text-sm font-semibold text-[#FAF3E3] shadow-md hover:bg-[#7D1219] transition-colors"
            >
              <MapPin className="w-4 h-4 text-[#F4A922]" />
              <span>{copy.mapButton}</span>
            </a>
          </div>
        )}
      </div>

      {/* Bottom Corner Accents: Butterfly (Left), Ghat (Bottom-Left), Marigold Cluster (Right) */}
      <div className="relative z-20 flex items-end justify-between px-2 sm:px-6 pt-4 pointer-events-none">
        <div className="flex items-end gap-2">
          {/* Small Butterfly */}
          <motion.svg
            viewBox="0 0 64 64"
            fill="none"
            animate={{ y: [0, -6, 0], rotate: [-4, 4, -4] }}
            transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
            className="w-9 h-9 sm:w-11 sm:h-11 mb-6"
          >
            <path
              d="M32 32 C20 14, 4 16, 8 32 C10 40, 22 38, 32 32 Z"
              fill="#E5B84B"
              stroke="#8C6214"
              strokeWidth="1.5"
            />
            <path
              d="M32 32 C44 14, 60 16, 56 32 C54 40, 42 38, 32 32 Z"
              fill="#E5B84B"
              stroke="#8C6214"
              strokeWidth="1.5"
            />
            <line x1="32" y1="20" x2="32" y2="46" stroke="#4A2511" strokeWidth="2" />
          </motion.svg>

          {/* Coconut / Mangal Ghat Accent */}
          
        </div>

        {/* Bottom-Right Marigold Bunch */}
       
      </div>
    </section>
  );
}
