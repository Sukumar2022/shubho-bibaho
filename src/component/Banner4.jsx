import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

const DEFAULT_MILESTONES = [
  {
    title: "প্রথম দেখা",
    text: "স্কুল-কলেজ, আর একসাথে পড়া, হেসে খেলে কাটানো দিনগুলো।",
  },
  {
    title: "তারপর",
    text: "বাজারে ফুচক্কা, একসাথে আইসক্রিম খাওয়া, আর বালতি ভর্তি রাগারাগি😁 ও খুব ভালোবাসা",
  },
  {
    title: "এবার",
    text: "শুভ লগ্ন, আর বাকি জীবনটা একসাথে।", 
  },
];

export default function Banner4({
  heading = "গাঁটছড়া",
  subHeading = "দু জনের গল্প, মাত্র তিন লাইনে, Not Possible, but we did it!",
  coupleImage = "/images/together.jpg",
  milestones = DEFAULT_MILESTONES,
  onNext,
}) {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 85%", "start 25%"],
  });

  // Crimson curtains part outward as you scroll into Banner 4
  const leftCurtainX = useTransform(scrollYProgress, [0, 1], ["0%", "-92%"]);
  const rightCurtainX = useTransform(scrollYProgress, [0, 1], ["0%", "92%"]);
  const curtainOpacity = useTransform(scrollYProgress, [0.85, 1], [1, 0]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen w-full overflow-hidden bg-gradient-to-b from-[#F9F1DF] via-[#F4E7CA] to-[#EAD7B0] text-[#2B1815] flex flex-col justify-between py-12 px-4 sm:px-8"
    >
      {/* Top Hanging Mango Leaf & Marigold Border */}
      <div className="pointer-events-none absolute top-0 left-0 right-0 z-20 flex justify-around">
        {Array.from({ length: 16 }).map((_, idx) => (
          <div key={idx} className="flex flex-col items-center">
            <span className="w-5 h-5 sm:w-6 sm:h-6 -mt-1 rounded-full bg-gradient-to-br from-[#FFB833] to-[#D96B0B] border border-[#8E3C02]/40 shadow-xs" />
            <span
              className={`w-4 h-10 sm:w-5 sm:h-12 -mt-1 rounded-b-full bg-gradient-to-b from-[#8AB332] to-[#567A16] ${
                idx % 2 === 0 ? "rotate-6" : "-rotate-6"
              }`}
            />
          </div>
        ))}
      </div>

      {/* Main Stage Content */}
      <div className="relative z-10 max-w-6xl mx-auto w-full my-auto pt-10 pb-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Column: Title & Subtitle */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.75 }}
          className="lg:col-span-4 text-center lg:text-left"
        >
          <h2 className="font-bengali-display text-6xl sm:text-6xl md:text-7xl text-[#A32422] leading-tight drop-shadow-xs">
            {heading}
          </h2>
          <p className="mt-2 text-sm sm:text-base font-medium text-[#7A5B47]">
            {subHeading}
          </p>
        </motion.div>

        {/* Center Column: Arched Couple Stage Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="lg:col-span-4 flex justify-center"
        >
          <div className="relative w-64 sm:w-72 md:w-80 rounded-t-full border-4 border-[#DFB967] bg-[#FFFDF8] p-2 shadow-2xl">
            {/* Inner Crimson Stage Arch */}
            <div className="relative aspect-[3/3.6] w-full rounded-t-full overflow-hidden bg-gradient-to-b from-[#7B1117] via-[#9E1B24] to-[#5E0A0F] flex items-end justify-center">
              <img
                src={coupleImage}
                alt={heading}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
            </div>
          </div>
        </motion.div>

        {/* Right Column: Curved Dotted Path + 3 Story Milestones */}
        <div className="lg:col-span-4 relative flex items-center">
          {/* Decorative Dotted Arc on Desktop */}
          <svg
            viewBox="0 0 90 340"
            fill="none"
            className="hidden sm:block w-16 h-80 shrink-0 text-[#B84A39]"
            aria-hidden="true"
          >
            <path
              d="M78 24 C18 85, 18 255, 78 316"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray="4 6"
            />
            <circle cx="52" cy="56" r="5" fill="#E05A47" />
            <circle cx="32" cy="170" r="6" fill="#C92A2A" />
            <circle cx="52" cy="284" r="5" fill="#E05A47" />
          </svg>

          <div className="space-y-6 flex-1">
            {milestones.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.6, delay: idx * 0.14 }}
                className="text-left"
              >
                <h3 className="text-lg sm:text-2xl font-bold text-[#A32422]">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm sm:text-sm leading-relaxed text-[#4E3630]">
                  {item.text}
                </p>
              </motion.div>
            ))}

            {onNext && (
              <button
                type="button"
                onClick={onNext}
                className="mt-2 inline-flex items-center rounded-full bg-[#9E1B24] px-5 py-2 text-xs font-semibold text-[#FAF3E3] shadow hover:bg-[#7E131B] transition-colors cursor-pointer"
              >
                পরের অংশে চলুন
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Flower & Butterfly Accent Strip */}
      <div className="relative z-10 flex items-center justify-between px-4 sm:px-10 pt-2">
        <motion.span
          animate={{ y: [0, -6, 0], rotate: [-4, 4, -4] }}
          transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
          className="text-xl text-[#D4A338]"
        >
          ✦
        </motion.span>
        <div className="flex items-center gap-3">
          <span className="w-3 h-3 rounded-full bg-[#F4A922]/80" />
          <span className="w-3.5 h-3.5 rounded-full bg-[#D94A38]/80" />
          <span className="w-3 h-3 rounded-full bg-[#F4A922]/80" />
        </div>
        <span className="w-4 h-4 rounded-full bg-[#E89B2D]/70" />
      </div>

      {/* Parting Crimson & Gold Stage Curtains */}
      <motion.div
        style={{ opacity: curtainOpacity }}
        className="pointer-events-none absolute inset-0 z-30 flex"
      >
        {/* Left Curtain */}
        <motion.div
          style={{ x: leftCurtainX }}
          className="relative w-1/2 h-full bg-gradient-to-r from-[#6E0D14] via-[#961720] to-[#B0202A] border-r-4 border-[#E5B84B] shadow-2xl flex items-stretch justify-end"
        >
          <div
            className="w-full h-full opacity-35"
            style={{
              backgroundImage:
                "repeating-linear-gradient(90deg, rgba(0,0,0,0.25) 0px, rgba(0,0,0,0.25) 14px, rgba(255,220,150,0.14) 28px, rgba(0,0,0,0.2) 42px)",
            }}
          />
          <div className="w-3 sm:w-4 h-full bg-gradient-to-b from-[#F4D078] via-[#C9962C] to-[#F4D078] shrink-0" />
        </motion.div>

        {/* Right Curtain */}
        <motion.div
          style={{ x: rightCurtainX }}
          className="relative w-1/2 h-full bg-gradient-to-l from-[#6E0D14] via-[#961720] to-[#B0202A] border-l-4 border-[#E5B84B] shadow-2xl flex items-stretch justify-start"
        >
          <div className="w-3 sm:w-4 h-full bg-gradient-to-b from-[#F4D078] via-[#C9962C] to-[#F4D078] shrink-0" />
          <div
            className="w-full h-full opacity-35"
            style={{
              backgroundImage:
                "repeating-linear-gradient(90deg, rgba(0,0,0,0.25) 0px, rgba(0,0,0,0.25) 14px, rgba(255,220,150,0.14) 28px, rgba(0,0,0,0.2) 42px)",
            }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}