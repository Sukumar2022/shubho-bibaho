import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const DEFAULT_RITUALS = [
  {
    id: "aiburobhat",
    title: "আইবুড়ো ভাত",
    dayDate: "শনিবার, ২৫শে অগ্রহায়ণ",
    englishDate: "12th December 2026",
    image: "/images/ritual-aiburobhat.png",
  },
  {
    id: "holud",
    title: "গায়ে হলুদ",
    dayDate: "রবিবার, ২৬শে অগ্রহায়ণ",
    englishDate: "13th December 2026",
    image: "/images/ritual-holud.png",
  },
  {
    id: "biye",
    title: "বিয়ে",
    dayDate: "রবিবার, ২৬শে অগ্রহায়ণ (শুভ লগ্ন)", 
    englishDate: "13th December 2026",
    image: "/images/ritual-biye.png",
  },
  {
    id: "boubhat",
    title: "বউভাত",
    dayDate: "মঙ্গলবার, ২৮শে অগ্রহায়ণ",
    englishDate: "15th December 2026",
    image: "/images/ritual-boubhat.png",
  },
];

const BENGALI_DIGITS = "০১২৩৪৫৬৭৮৯";
const toBn = (n) => String(n).replace(/\d/g, (d) => BENGALI_DIGITS[d]);

const FLOATING_PETALS = [
  { left: "16%", top: "24%", delay: 0 },
  { left: "24%", top: "68%", delay: 1.1 },
  { left: "78%", top: "30%", delay: 0.6 },
  { left: "85%", top: "72%", delay: 1.7 },
  { left: "52%", top: "84%", delay: 2.2 },
];

function ScrollRoller({ side = "left" }) {
  return (
    <div
      className={`relative z-20 flex flex-col items-center shrink-0 ${
        side === "left" ? "-mr-2" : "-ml-2"
      }`}
    >
      <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-br from-[#FFF0B3] via-[#E5B84B] to-[#9E6E14] border border-[#785009] shadow-md z-10" />
      <div className="w-4 sm:w-5 h-72 sm:h-80 -my-1 bg-gradient-to-r from-[#5A3214] via-[#C98E4B] to-[#4D290F] shadow-lg" />
      <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-br from-[#FFF0B3] via-[#E5B84B] to-[#9E6E14] border border-[#785009] shadow-md z-10" />
    </div>
  );
}

export default function Banner6({
  heading = "অনুষ্ঠান",
  rituals = DEFAULT_RITUALS,
  autoPlayMs = 3500,
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 85%", "start 35%"],
  });
  const parchmentMaxWidth = useTransform(
    scrollYProgress,
    [0, 1],
    ["290px", "860px"]
  );

  useEffect(() => {
    if (isPaused || rituals.length <= 1) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % rituals.length);
    }, autoPlayMs);

    return () => clearInterval(timer);
  }, [isPaused, rituals.length, autoPlayMs]);

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + rituals.length) % rituals.length);
  };

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % rituals.length);
  };

  const current = rituals[activeIndex];
  const prevRitual = rituals[(activeIndex - 1 + rituals.length) % rituals.length];
  const nextRitual = rituals[(activeIndex + 1) % rituals.length];

  return (
    <section
      ref={sectionRef}
      className="relative h-[80vh] w-full overflow-hidden bg-gradient-to-b from-[#961820] via-[#831219] to-[#690C12] text-[#FAF3E3] flex flex-col items-center justify-center px-4 py-14 select-none"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-15"
        style={{
          backgroundImage:
            "radial-gradient(circle at 12% 20%, #F4A922 2px, transparent 2px), radial-gradient(circle at 88% 80%, #F4A922 2px, transparent 2px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="pointer-events-none absolute inset-0 z-10">
        {FLOATING_PETALS.map((petal, idx) => (
          <motion.span
            key={idx}
            style={{ left: petal.left, top: petal.top }}
            animate={{
              y: [0, -14, 0],
              rotate: [-12, 18, -12],
              opacity: [0.55, 0.95, 0.55],
            }}
            transition={{
              duration: 4.2,
              repeat: Infinity,
              delay: petal.delay,
              ease: "easeInOut",
            }}
            className="absolute w-3.5 h-2 rounded-full bg-gradient-to-r from-[#F4A922] to-[#E06A1B] shadow-xs"
          />
        ))}
      </div>

      <motion.h2
        initial={{ opacity: 0, y: -16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.7 }}
        className="relative z-20 font-bengali-display text-5xl sm:text-6xl text-[#FAF3E3] drop-shadow mb-8"
      >
        {heading}
      </motion.h2>

      <div className="relative z-20 w-full flex items-center justify-center">
        <ScrollRoller side="left" />

        <motion.div
          style={{ maxWidth: parchmentMaxWidth }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="w-full h-72 sm:h-80 bg-gradient-to-b from-[#FBF4E4] via-[#F5EAD2] to-[#EAD9B7] border-y-4 border-[#DFB967] shadow-2xl overflow-hidden flex items-center justify-between relative"
        >
          <button
            type="button"
            onClick={prevSlide}
            className="hidden sm:flex flex-col items-center justify-center w-28 md:w-36 h-full px-2 opacity-55 hover:opacity-85 transition-opacity text-[#6E473B] cursor-pointer shrink-0"
            title={prevRitual.title}
          >
            <span className="text-lg font-bold truncate max-w-full">
              {prevRitual.title}
            </span>
            <span className="text-[16px] mt-1 truncate max-w-full">
              {prevRitual.dayDate}
            </span>
          </button>

          <motion.div
            key={current.id}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35 }}
            className="flex-1 h-full flex flex-col items-center justify-center px-4 text-center text-[#2B1815]"
          >
            <div className="w-36 sm:w-44 h-28 sm:h-32 flex items-center justify-center overflow-hidden mb-2">
              <img
                src={current.image}
                alt={current.title}
                className="w-full h-full object-contain drop-shadow"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
            </div>

            <h3 className="font-bengali-display text-4xl sm:text-4xl text-[#9E1B24] leading-tight">
              {current.title}
            </h3>
            <p className="mt-1 text-xs sm:text-sm font-semibold text-[#6E4B3A]">
              {current.dayDate}
            </p>
            <p className="mt-1.5 text-[18px] sm:text-xs text-[#8C6D5D]">
              {current.englishDate}
            </p>
          </motion.div>

          <button
            type="button"
            onClick={nextSlide}
            className="hidden sm:flex flex-col items-center justify-center w-28 md:w-36 h-full px-2 opacity-55 hover:opacity-85 transition-opacity text-[#6E473B] cursor-pointer shrink-0"
            title={nextRitual.title}
          >
            <span className="text-sm font-bold truncate max-w-full">
              {nextRitual.title}
            </span>
            <span className="text-[11px] mt-1 truncate max-w-full">
              {nextRitual.dayDate}
            </span>
          </button>
        </motion.div>

        <ScrollRoller side="right" />
      </div>

      <div className="relative z-20 mt-6 flex items-center gap-5">
        <button
          type="button"
          onClick={prevSlide}
          aria-label="আগের অনুষ্ঠান"
          className="p-2 rounded-full bg-[#FAF3E3]/15 hover:bg-[#FAF3E3]/25 border border-[#E5B84B]/50 text-[#FAF3E3] transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <span className="text-xs sm:text-sm font-semibold tracking-wider text-[#F5DEC0]">
          {toBn(activeIndex + 1)}/{toBn(rituals.length)}
        </span>

        <button
          type="button"
          onClick={nextSlide}
          aria-label="পরের অনুষ্ঠান"
          className="p-2 rounded-full bg-[#FAF3E3]/15 hover:bg-[#FAF3E3]/25 border border-[#E5B84B]/50 text-[#FAF3E3] transition-colors cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      <motion.svg
        viewBox="0 0 64 64"
        fill="none"
        animate={{ y: [0, -7, 0], rotate: [-4, 4, -4] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute bottom-5 left-5 z-20 w-10 h-10 sm:w-12 sm:h-12"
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
        <path
          d="M32 34 C22 38, 14 50, 22 54 C28 56, 31 44, 32 34 Z"
          fill="#C9962C"
          stroke="#8C6214"
          strokeWidth="1.5"
        />
        <path
          d="M32 34 C42 38, 50 50, 42 54 C36 56, 33 44, 32 34 Z"
          fill="#C9962C"
          stroke="#8C6214"
          strokeWidth="1.5"
        />
        <line
          x1="32"
          y1="20"
          x2="32"
          y2="48"
          stroke="#4A2511"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </motion.svg>
    </section>
  );
}