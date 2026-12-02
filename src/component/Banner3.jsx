import { motion } from "motion/react";

const FAIRY_LIGHTS = [
  { top: "5%", left: "6%", delay: 0 },
  { top: "11%", left: "13%", delay: 0.25 },
  { top: "6%", left: "21%", delay: 0.5 },
  { top: "12%", left: "29%", delay: 0.75 },
  { top: "5%", left: "37%", delay: 1.0 },
  { top: "11%", left: "45%", delay: 1.25 },
  { top: "6%", left: "53%", delay: 1.5 },
  { top: "12%", left: "61%", delay: 1.75 },
  { top: "7%", left: "72%", delay: 0.4 },
  { top: "13%", left: "82%", delay: 0.9 },
  { top: "8%", left: "92%", delay: 1.4 },
];

function ToporIllustration({ className = "w-14 h-16" }) {
  return (
    <svg viewBox="0 0 80 92" fill="none" className={className}>
      {/* Top finial */}
      <path
        d="M40 4 C44 10, 44 16, 40 20 C36 16, 36 10, 40 4 Z"
        fill="#FFFDF8"
        stroke="#C7A66B"
        strokeWidth="1.5"
      />
      {/* Conical shola topor crown */}
      <path
        d="M40 20 L62 66 L18 66 Z"
        fill="#FAF4E6"
        stroke="#C7A66B"
        strokeWidth="1.8"
      />
      {/* Decorative lattice & dots */}
      <circle cx="40" cy="36" r="2.2" fill="#9E1B24" />
      <circle cx="32" cy="48" r="2.2" fill="#9E1B24" />
      <circle cx="48" cy="48" r="2.2" fill="#9E1B24" />
      <circle cx="26" cy="58" r="2.2" fill="#9E1B24" />
      <circle cx="40" cy="58" r="2.2" fill="#9E1B24" />
      <circle cx="54" cy="58" r="2.2" fill="#9E1B24" />
      {/* Base rim & side tassels */}
      <rect
        x="15"
        y="66"
        width="50"
        height="7"
        rx="3"
        fill="#F4E8CE"
        stroke="#C7A66B"
        strokeWidth="1.5"
      />
      <circle cx="15" cy="78" r="4" fill="#FFFDF8" stroke="#C7A66B" strokeWidth="1.2" />
      <circle cx="65" cy="78" r="4" fill="#FFFDF8" stroke="#C7A66B" strokeWidth="1.2" />
    </svg>
  );
}

function VerticalFlowerGarland({ height = 380, delay = 0 }) {
  const beads = Math.floor(height / 24);
  return (
    <motion.div
      animate={{ rotate: [-1.2, 1.2, -1.2] }}
      transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay }}
      style={{ transformOrigin: "top center" }}
      className="flex flex-col items-center pointer-events-none select-none"
    >
      {Array.from({ length: beads }).map((_, idx) => {
        const isMarigold = idx % 2 === 0;
        return (
          <div
            key={idx}
            className={`w-7 h-7 sm:w-8 sm:h-8 -mt-2 rounded-full border shadow-xs flex items-center justify-center ${
              isMarigold
                ? "bg-gradient-to-br from-[#FFB833] via-[#EE8A12] to-[#C65306] border-[#8F3B03]/40"
                : "bg-gradient-to-br from-[#FFFDF9] via-[#F7EFE0] to-[#E5D5B5] border-[#C9B48C]/50"
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full ${
                isMarigold ? "bg-[#FFE082]" : "bg-[#C83E2B]/60"
              }`}
            />
          </div>
        );
      })}
      {/* Hanging Jasmine Tassel Bottom */}
      <div className="flex flex-col items-center -mt-0.5">
        <div className="w-5 h-6 rounded-b-full bg-gradient-to-b from-[#FAF3E3] to-[#E6D4B3] border border-[#C9B48C]/60" />
        <div className="w-2.5 h-3.5 rounded-b-full bg-[#D94A38] -mt-1" />
      </div>
    </motion.div>
  );
}

function GoldenButterfly({ className = "w-11 h-11" }) {
  return (
    <motion.svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      animate={{ y: [0, -8, 0], rotate: [-3, 4, -3] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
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
      <line x1="32" y1="20" x2="32" y2="48" stroke="#4A2511" strokeWidth="2.2" strokeLinecap="round" />
    </motion.svg>
  );
}

export default function Banner3({
  groomName = "মৃণাল",
  captionText = "টোপরটা এখনো সোজা করে পরতে শেখেনি।",
  groomImage = "/images/mrinal.png",
}) {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-[#A61C24] via-[#8E151C] to-[#6A0D12] text-[#FAF3E3] flex items-center">
      {/* Warm Twinkling Fairy Lights */}
      <div className="pointer-events-none absolute inset-0 z-10">
        {FAIRY_LIGHTS.map((light, i) => (
          <motion.span
            key={i}
            style={{ top: light.top, left: light.left }}
            animate={{ opacity: [0.35, 1, 0.35], scale: [0.9, 1.15, 0.9] }}
            transition={{ duration: 2.2, repeat: Infinity, delay: light.delay }}
            className="absolute w-2 h-2 rounded-full bg-[#FFE9A3] shadow-[0_0_10px_#FFD25A]"
          />
        ))}
      </div>

      {/* Main Two-Column Content */}
      <div className="relative z-20 max-w-6xl mx-auto w-full px-6 py-16 grid md:grid-cols-12 gap-8 items-center">
        {/* Left: Title, Floating Topor, Gold Divider & Playful Note */}
        <motion.div
          initial={{ opacity: 0, x: -28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.8 }}
          className="md:col-span-6 text-center md:text-left relative"
        >
          {/* Floating Topor Above Title */}
          <motion.div
            animate={{ y: [0, -7, 0], rotate: [-4, 3, -4] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
            className="inline-block md:ml-44 mb-1"
          >
            <ToporIllustration className="w-12 h-14 sm:w-14 sm:h-16 drop-shadow-md" /> 
          </motion.div>

          <h2 className="font-bengali-display text-5xl sm:text-6xl md:text-7xl text-[#FAF3E3] leading-[1.15] drop-shadow">
            আমাদের {groomName} এর
            <span className="block mt-1">বিয়ে</span>
          </h2>

          {/* Ornamental Gold Divider */}
          <div className="mt-5 flex items-center justify-center md:justify-start gap-2">
            <span className="h-[1.5px] w-20 bg-gradient-to-r from-transparent to-[#E5B84B]" />
            <span className="w-2.5 h-2.5 rotate-45 bg-[#E5B84B]" />
            <span className="h-[1.5px] w-24 bg-gradient-to-r from-[#E5B84B] to-transparent" />
          </div>

          <p className="mt-2 text-sm sm:text-base font-medium text-[#F5DEC0]">
            {captionText}
          </p>
        </motion.div>

        {/* Right: Hanging Marigold/Jasmine Garlands & Groom Portrait */}
        <motion.div
          initial={{ opacity: 0, x: 28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="md:col-span-10 relative flex items-start justify-center md:justify-end"
        >
          {/* Hanging Garlands Beside Groom */}
          <div className="flex gap-2 sm:gap-3 mr-4 sm:mr-4 -mt-2 z-20">
            <VerticalFlowerGarland height={390} delay={0} />
            <VerticalFlowerGarland height={310} delay={0.45} />
          </div>

          {/* Groom Portrait Frame */}
          <div className="relative w-64 sm:w-80 md:w-96 aspect-[4/4.6] rounded-2xl overflow-hidden border-2 border-[#E5B84B]/60 shadow-2xl bg-[#52090E]">
            <img
              src={groomImage}
              alt={`${groomName} - বরবেশে শুভ বিবাহ`}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#3B060A]/45 via-transparent to-transparent pointer-events-none" />
          </div>
        </motion.div>
      </div>

      {/* Bottom-Left Golden Butterfly */}
      <div className="pointer-events-none fixed md:absolute bottom-5 left-5 z-20">
        <GoldenButterfly className="w-10 h-10 sm:w-12 sm:h-12" />
      </div>
    </section>
  );
}