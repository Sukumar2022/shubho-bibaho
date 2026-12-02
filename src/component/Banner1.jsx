import { motion } from "motion/react";

// Reusable Mango Leaf + Marigold Toran SVG across the top
function ToranGarland() {
  const scallops = [
    { x1: 60, cx: 210, x2: 360 },
    { x1: 360, cx: 530, x2: 700 },
    { x1: 700, cx: 870, x2: 1040 },
    { x1: 1040, cx: 1200, x2: 1360 },
  ];

  return (
    <motion.svg
      viewBox="0 0 1440 210"
      fill="none"
      className="w-full h-auto pointer-events-none select-none"
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease: "easeOut" }}
    >
      {scallops.map((arc, idx) => (
        <g key={idx}>
          {/* Red thread */}
          <path
            d={`M ${arc.x1} 12 Q ${arc.cx} 115 ${arc.x2} 12`}
            stroke="#9E2A2B"
            strokeWidth="3.5"
            fill="none"
          />
          {/* Mango leaves hanging along the curve */}
          {[0.18, 0.38, 0.58, 0.78].map((t, lIdx) => {
            const lx =
              (1 - t) * (1 - t) * arc.x1 +
              2 * (1 - t) * t * arc.cx +
              t * t * arc.x2;
            const ly =
              (1 - t) * (1 - t) * 12 + 2 * (1 - t) * t * 115 + t * t * 12;
            const tilt = (t - 0.5) * 18;
            return (
              <g
                key={lIdx}
                transform={`translate(${lx}, ${ly}) rotate(${tilt})`}
              >
                {/* Mango leaf */}
                <path
                  d="M 0 8 C 18 36, 18 82, 0 108 C -18 82, -18 36, 0 8 Z"
                  fill="#7FA62D"
                  stroke="#4B6616"
                  strokeWidth="1.5"
                />
                <path d="M 0 10 L 0 102" stroke="#4B6616" strokeWidth="1.2" />
                {/* Marigold flower at leaf stem */}
                <circle
                  cx="0"
                  cy="4"
                  r="14"
                  fill="#F29F1F"
                  stroke="#C96A08"
                  strokeWidth="1.5"
                />
                <circle cx="0" cy="4" r="8" fill="#FFB938" />
                <circle cx="0" cy="4" r="3" fill="#B84B06" />
              </g>
            );
          })}
        </g>
      ))}
    </motion.svg>
  );
}

// Vertical hanging marigold strand with brass bell at bottom
function HangingMarigoldStrand({ height = 340, delay = 0 }) {
  const count = Math.floor(height / 26);
  return (
    <motion.div
      animate={{ rotate: [-1.4, 1.4, -1.4] }}
      transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut", delay }}
      style={{ transformOrigin: "top center" }}
      className="flex flex-col items-center pointer-events-none select-none"
    >
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="w-6 h-6 sm:w-7 sm:h-7 -mt-1 rounded-full bg-gradient-to-br from-[#FFB833] via-[#EE8B11] to-[#C85A06] border border-[#9E4204]/40 shadow-sm flex items-center justify-center"
        >
          <div className="w-2.5 h-2.5 rounded-full border border-[#FFE082]/70" />
        </div>
      ))}
      {/* Brass Bell (ঘণ্টা) */}
      <svg viewBox="0 0 36 38" className="w-7 h-7 sm:w-8 sm:h-8 -mt-0.5">
        <path
          d="M18 3 C11 3, 8 10, 7 22 L3 28 L33 28 L29 22 C28 10, 25 3, 18 3 Z"
          fill="#D49B27"
          stroke="#7A5208"
          strokeWidth="1.5"
        />
        <circle cx="18" cy="31" r="3.5" fill="#9E6B0D" />
      </svg>
    </motion.div>
  );
}

export default function Banner1({
  groomName = "সোমা",
  brideName = "মৃণাল",
  bengaliDate = "২৬শে অগ্রহায়ণ ১৪৩৩",
  blessingText = "শ্রীশ্রীপ্রজাপতয়ে নমঃ",
  leftTrayImg = "/images/borondala.png",
  rightTrayImg = "/images/right-borondala.png",
  onOpenInvite,
}) {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-gradient-to-b from-[#ECEBE8] via-[#F7F6F3] to-[#E6E4DF] text-[#2B1815] flex flex-col justify-between">
      {/* Subtle Paper Grain Overlay */}
      <div
        className="absolute inset-0 opacity-35 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(#B5A895 0.6px, transparent 0.6px)",
          backgroundSize: "16px 16px",
        }}
      />

      {/* Top Mango-Leaf & Marigold Toran */}
      <div className="relative z-20 w-full">
        <ToranGarland />
      </div>

      {/* Left Double Hanging Marigold Strands */}
      <div className="absolute top-0 left-3 sm:left-8 z-20 flex gap-2 sm:gap-4">
        <HangingMarigoldStrand height={430} delay={0} />
        <div className="hidden sm:block">
          <HangingMarigoldStrand height={300} delay={0.5} />
        </div>
      </div>

      {/* Right Hanging Marigold Strand */}
      <div className="absolute top-0 right-3 sm:right-8 z-20">
        <HangingMarigoldStrand height={390} delay={0.3} />
      </div>

      {/* Center Content: Invocation + Mandala Crest + Couple Names + CTA */}
      <div className="relative z-30 max-w-2xl mx-auto px-4 -mt-6 sm:-mt-10 text-center flex flex-col items-center">
        {/* Top Auspicious Mantra */}
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-xl sm:text-sm font-semibold tracking-wider text-[#6D4C2F] mb-3"
        >
          {blessingText}
        </motion.p>

        {/* Gold Alpana Mandala + Crimson "শুভ বিবাহ" Emblem */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{
            type: "spring",
            stiffness: 150,
            damping: 18,
            delay: 0.15,
          }}
          className="relative w-52 h-52 sm:w-64 sm:h-64 flex items-center justify-center"
        >
          {/* Slowly Rotating Gold Petals Ring */}
          <motion.svg
            viewBox="0 0 240 240"
            className="absolute inset-0 w-full h-full text-[#C4962C]"
            animate={{ rotate: 360 }}
            transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
          >
            {Array.from({ length: 24 }).map((_, idx) => (
              <g key={idx} transform={`rotate(${idx * 15} 120 120)`}>
                <path
                  d="M120 6 C126 18, 126 28, 120 34 C114 28, 114 18, 120 6 Z"
                  fill="currentColor"
                />
                <circle cx="120" cy="40" r="2.2" fill="#8E2424" />
              </g>
            ))}
            <circle
              cx="120"
              cy="120"
              r="76"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeDasharray="6 4"
            />
          </motion.svg>

          {/* Inner Crimson Velvet Circle */}
          <div className="relative w-32 h-32 sm:w-40 sm:h-40 rounded-full bg-gradient-to-br from-[#A61C22] via-[#841217] to-[#5E0A0E] border-4 border-[#E3B84F] shadow-xl flex flex-col items-center justify-center text-[#FAF3E3]">
            <span className="font-bengali-display text-3xl sm:text-4xl leading-none drop-shadow">
              শুভ
            </span>
            <span className="font-bengali-display text-3xl sm:text-4xl leading-tight drop-shadow">
              বিবাহ
            </span>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.3 }}
          className="mt-5 font-bengali-display text-6xl sm:text-6xl text-[#6E1423] tracking-wide drop-shadow-sm"
        >
          {brideName} ও {groomName}
        </motion.h1>

        {/* Bengali Wedding Date */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="mt-2 text-2xl sm:text-base font-medium text-[#5A4A46]"
        >
          {bengaliDate}
        </motion.p>

  
        
      </div>

      {/* Bottom Corner Boron Dala Trays */}
      <div className="relative z-20 w-full flex items-end justify-between px-2 sm:px-8 pt-6 pb-2 pointer-events-none">
        {/* Bottom-Left Boron Dala (Mangal Ghat, Shankha, Pradip, Dhan-Durba) */}
        <motion.div
          initial={{ opacity: 0, x: -40, y: 20 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35 }}
          className="w-40 sm:w-64 md:w-72"
        >
          <img
            src={leftTrayImg}
            alt="বাঙালি বরণডালা ও মঙ্গলঘট"
            className="w-full h-auto object-contain drop-shadow-xl"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        </motion.div>

        {/* Bottom-Right Boron Dala (Shankha-Pola, Paan-Supari, Sindoor Kouto) */}
        <motion.div
          initial={{ opacity: 0, x: 40, y: 20 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35 }}
          className="w-40 sm:w-64 md:w-72"
        >
          <img
            src={rightTrayImg}
            alt="শাঁখা পলা ও সিঁদুর কৌটো"
            className="w-full h-auto object-contain drop-shadow-xl"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        </motion.div>
      </div>
    </section>
  );
}
