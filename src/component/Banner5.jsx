import { motion } from "motion/react";

function AlpanaFloorRing() {
  return (
    <svg
      viewBox="0 0 260 64"
      fill="none"
      className="w-48 sm:w-56 h-12 sm:h-14 -mt-3 mx-auto pointer-events-none"
    >
      <ellipse
        cx="130"
        cy="32"
        rx="118"
        ry="24"
        fill="#FAF3E3"
        fillOpacity="0.9"
        stroke="#F4C44E"
        strokeWidth="2.5"
      />
      <ellipse
        cx="130"
        cy="32"
        rx="96"
        ry="17"
        fill="none"
        stroke="#B83227"
        strokeWidth="1.5"
        strokeDasharray="6 5"
      />
      <ellipse
        cx="130"
        cy="32"
        rx="68"
        ry="11"
        fill="none"
        stroke="#D49B27"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export default function Banner5({
  title = "দুই বাড়ি",
  subtitle = "যাঁদের আশীর্বাদে এই দিন",
  brideSide = {
    salutation: "কল্যাণীয়া",
    name: "সোমা",
    father: "শ্রী অচিন্ত্য পাত্র",
    mother: "শ্রীমতী কাকলী মুখোপাধ্যায়",
    address: "গঙ্গাধারপুর, পাঁচলা, হাওড়া",
    image: "/images/bride-family.png",
    label: "কনেপক্ষ",
  },
  groomSide = {
    salutation: "কল্যাণীয়",
    name: "মৃণাল",
    father: "শ্রী উত্তম দোয়ারী",
    mother: "শ্রীমতী সন্ধ্যা দোয়ারী",
    address: "জুজারসাহা সিংহবাহিনীতলা, পাঁচলা, হাওড়া",
    image: "/images/groom-family.png",
    label: "বরপক্ষ",
  },
  leftTrayImg = "/images/borondala.png",
  rightTrayImg = "/images/right-borondala.png",
}) {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-gradient-to-b from-[#A83828] via-[#9E3122] to-[#862619] text-[#FAF3E3] flex flex-col justify-between pt-12 pb-6">
      {/* Heading & Subtitle */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.7 }}
        className="relative z-20 text-center px-4"
      >
        <h2 className="font-bengali-display text-6xl sm:text-6xl md:text-7xl text-[#FAF3E3] drop-shadow">
          {title}
        </h2>
        <p className="mt-1 text-lg sm:text-sm font-medium text-[#F5DEC0]">
          {subtitle}
        </p>
      </motion.div>

      {/* Two Families Showcase */}
      <div className="relative z-20 max-w-6xl mx-auto w-full px-4 sm:px-8 my-auto pt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
        {/* Left: Bride Details + Bride Family Portrait */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.75 }}
          className="lg:col-span-6 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          {/* Bride Info Block */}
          <div className="text-right sm:text-right order-2 sm:order-1 flex-1">
            <p className="text-xs text-[#F5DEC0]">{brideSide.salutation}</p>
            <h3 className="font-bengali-display text-5xl sm:text-4xl text-[#FAF3E3] leading-tight">
              {brideSide.name}
            </h3>

            <div className="mt-3 space-y-2 text-xl sm:text-sm">
              <div>
                <span className="block text-[11px] text-[#E6C79C]">পিতা</span>
                <span className="font-semibold text-[#FFFDF8]">{brideSide.father}</span>
              </div>
              <div>
                <span className="block text-[11px] text-[#E6C79C]">মাতা</span>
                <span className="font-semibold text-[#FFFDF8]">{brideSide.mother}</span>
              </div>
              <div>
                <span className="block text-[11px] text-[#E6C79C]">নিবাস</span>
                <span className="font-semibold text-[#FFFDF8]">{brideSide.address}</span>
              </div>
            </div>
          </div>

          {/* Bride Family Cutout & Alpana Ring */}
          <div className="order-1 sm:order-2 flex flex-col items-center">
            <div className="w-44 sm:w-52 h-52 sm:h-60 flex items-end justify-center overflow-hidden">
              <img
                src={brideSide.image}
                alt={brideSide.label}
                className="w-full h-full object-contain drop-shadow-xl"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
            </div>
            <AlpanaFloorRing />
            <span className="mt-1 text-lg sm:text-base font-semibold text-[#FAF3E3]">
              {brideSide.label}
            </span>
          </div>
        </motion.div>

        {/* Right: Groom Family Portrait + Groom Details */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.75, delay: 0.12 }}
          className="lg:col-span-6 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          {/* Groom Family Cutout & Alpana Ring */}
          <div className="flex flex-col items-center">
            <div className="w-44 sm:w-52 h-52 sm:h-60 flex items-end justify-center overflow-hidden">
              <img
                src={groomSide.image}
                alt={groomSide.label}
                className="w-full h-full object-contain drop-shadow-xl"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
            </div>
            <AlpanaFloorRing />
            <span className="mt-1 text-lg sm:text-base font-semibold text-[#FAF3E3]">
              {groomSide.label}
            </span>
          </div>

          {/* Groom Info Block */}
          <div className="text-left flex-1">
            <p className="text-xs text-[#F5DEC0]">{groomSide.salutation}</p>
            <h3 className="font-bengali-display text-5xl sm:text-4xl text-[#FAF3E3] leading-tight">
              {groomSide.name}
            </h3>

            <div className="mt-3 space-y-2 text-xl sm:text-sm">
              <div>
                <span className="block text-[11px] text-[#E6C79C]">পিতা</span>
                <span className="font-semibold text-[#FFFDF8]">{groomSide.father}</span>
              </div>
              <div>
                <span className="block text-[11px] text-[#E6C79C]">মাতা</span>
                <span className="font-semibold text-[#FFFDF8]">{groomSide.mother}</span>
              </div>
              <div>
                <span className="block text-[11px] text-[#E6C79C]">নিবাস</span>
                <span className="font-semibold text-[#FFFDF8]">{groomSide.address}</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Corner Boron Dala Trays */}
      <div className="relative z-20 w-full flex items-end justify-between px-2 sm:px-6 pt-4 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.7 }}
          className="w-28 sm:w-44 md:w-52"
        >
          <img
            src={leftTrayImg}
            alt="বরণডালা"
            className="w-full h-auto object-contain drop-shadow-lg"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.7 }}
          className="w-28 sm:w-44 md:w-52"
        >
          <img
            src={rightTrayImg}
            alt="বরণডালা"
            className="w-full h-auto object-contain drop-shadow-lg"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        </motion.div>
      </div>
    </section>
  );
}