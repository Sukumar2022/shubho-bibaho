import { motion } from "motion/react";

const DEFAULT_CARD_DATA = {
  invocation: "শ্রী শ্রী প্রজাপতয়ে নমঃ:",
  salutation: "সবিনয়ে নিবেদন",
  addressee: "মহাশয় / মহাশয়া .",
  groomFamily: {
    badge: "টোপরের পরিবার",
    name: "মৃণাল দোয়ারী",
    members: [
      "বাবা - শ্রী উত্তম দোয়ারী",
      "মা - শ্রীমতী সন্ধ্যা দোয়ারী",
      "ঠাকুমা - শ্রীমতী অষ্টবালা দোয়ারী",
      "জামাইবাবু - শ্রী অষ্ট পোয়ালী",
      "দিদি - শ্রীমতী রিম্পা পোয়ালী",
      "ভাগ্না - অরিন পোয়ালী",
    ],
  },
  brideFamily: {
    badge: "মুকুটের পরিবার",
    name: "সোমা পাত্র",
    members: [
      "বাবা - শ্রী অচিন্ত্য পাত্র",
      "মা - শ্রীমতী কাকলি পাত্র",
      "ছোটদাদু - শ্রী দূর্গাদাস পাত্র",
      "ঠাকুমা - শ্রীমতী মালতি পাত্র",
      "কাকা - শ্রী সৌরাংশু পাত্র",
      "কাকিমা - শ্রীমতী মানষী পাত্র",
      "ভাই - শুভম পাত্র",
    ],
  },
  biyeDate: "২৬ ই অগ্রহায়ণ ১৪৩৩ ইং ১৩ ই ডিসেম্বর (রবিবার)",
  boubhatDate: "২৮ শে অগ্রহায়ণ ১৪৩৩ ইং ১৫ ই ডিসেম্বর (মঙ্গলবার)",
  venueLabel: "বধূবরণ",
  venueName: "নিজবাস ভবন",
  venueAddress: "জুজারসাহা সিংবাহিনীতলা, পাঁচলা, হাওড়া, ৭১১৩০২", 
  letterBodyLine1:
    "প্রজাপতি ঈশ্বর আশীর্বাদে মঙ্গললগ্ন ও মাঙ্গলিক সানাইয়ের সুরে সুর মিলিয়ে আগামী ২৬ শে অগ্রহায়ণ ১৪৩৩ বঙ্গাব্দ (ইং ১৩ই ডিসেম্বর, ২০২৫), রবিবার আমার পুত্র উত্তম ও পুত্রবধূ সন্ধ্যা - র সুপুত্র কল্যাণীয় মৃণাল এর সঙ্গে",
  letterCoupleLine:
    "শ্রী অচিন্ত্য পাত্র ও শ্রীমতী কাকলি পাত্র এর একমাত্র কন্যা কল্যাণীয়া সোমা-র শুভ পরিণয় সম্পন্ন হইবে।",
  letterReceptionLine:
    "এতদুপলক্ষে আগামী ২৮ শে অগ্রহায়ণ ১৪৩৩ বঙ্গাব্দ (ইং ১৫ ই ডিসেম্বর, ২০২৬), মঙ্গলবার নিজবাস ভবনে আপনি | আপনারা এই মাঙ্গলিক",
  letterBlessingLine:
    "অনুষ্ঠানে উপস্থিত হইয়া দোয়ারি পরিবার দ্বারা আয়োজিত প্রীতিভোজে যোগদান করিয়া নব-দম্পতিকে আশীর্বাদ দানে ধন্য করিবেন।",
  apologyLine: "পত্রদ্বারা নিমন্ত্রণের ত্রুটি মার্জনীয়",
  senderTitle: "বিনীত",
  senderName: "শ্রীমতী অষ্টবালা দোয়ারী (ঠাকুমা)",
};

export default function Banner7({ card = DEFAULT_CARD_DATA }) {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-gradient-to-b from-[#3A1914] via-[#2B120E] to-[#1D0B08] py-12 px-3 sm:px-6 flex items-center justify-center">
      {/* Main Folded Card Container */}
      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.97 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative max-w-6xl w-full rounded-xl border-2 border-[#E5B84B]/70 bg-gradient-to-br from-[#F9E3C4] via-[#F5D6B0] to-[#E9C194] text-[#2B1612] shadow-2xl overflow-hidden"
      >
        {/* Top Decorative Gold & Floral Arch Strip */}
        <div className="h-3 w-full bg-gradient-to-r from-[#8E1B22] via-[#E5B84B] to-[#8E1B22]" />

        {/* Two-Column Card Layout */}
        <div className="relative grid grid-cols-1 lg:grid-cols-12">
          {/* Center Fold Crease on Desktop */}
          <div className="hidden lg:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[2px] bg-gradient-to-b from-[#B8822A]/20 via-[#8E5B14]/55 to-[#B8822A]/20 pointer-events-none z-20" />

          {/* LEFT PANEL: Families + Dates + Venue */}
          <div className="lg:col-span-6 p-5 sm:p-8 border-b lg:border-b-0 border-[#CFA06A]/50 flex flex-col justify-between">
            {/* Two Family Columns */}
            <div className="grid grid-cols-2 gap-4 sm:gap-6">
              {/* Groom Side (টোপরের পরিবার) */}
              <motion.div
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.65, delay: 0.1 }}
                className="text-left"
              >
                <div className="inline-block rounded-md bg-gradient-to-r from-[#8E1B22] to-[#B52831] px-3 py-1 text-xs sm:text-sm font-bold text-[#FFF7E6] shadow-xs">
                  {card.groomFamily.badge}
                </div>
                <h3 className="mt-2.5 font-bengali-display text-2xl sm:text-3xl text-[#7E141B] leading-tight">
                  {card.groomFamily.name}
                </h3>
                <ul className="mt-2.5 space-y-1 text-xs sm:text-[13px] font-medium text-[#2B1612] leading-snug">
                  {card.groomFamily.members.map((member) => (
                    <li key={member}>{member}</li>
                  ))}
                </ul>
              </motion.div>

              {/* Bride Side (মুকুটের পরিবার) */}
              <motion.div
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.65, delay: 0.18 }}
                className="text-left"
              >
                <div className="inline-block rounded-md bg-gradient-to-r from-[#8E1B22] to-[#B52831] px-3 py-1 text-xs sm:text-sm font-bold text-[#FFF7E6] shadow-xs">
                  {card.brideFamily.badge}
                </div>
                <h3 className="mt-2.5 font-bengali-display text-2xl sm:text-3xl text-[#7E141B] leading-tight">
                  {card.brideFamily.name}
                </h3>
                <ul className="mt-2.5 space-y-1 text-xs sm:text-[13px] font-medium text-[#2B1612] leading-snug">
                  {card.brideFamily.members.map((member) => (
                    <li key={member}>{member}</li>
                  ))}
                </ul>
              </motion.div>
            </div>

            {/* Framed Dates Box (বিবাহ & বৌভাত) */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.65, delay: 0.25 }}
              className="mt-7 rounded-xl border-2 border-[#C8933B] bg-[#FFF8EC]/70 p-3.5 sm:p-4 shadow-inner space-y-2.5"
            >
              <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                <span className="font-bengali-display text-xl sm:text-2xl text-[#8E1B22] min-w-[68px]">
                  বিবাহ
                </span>
                <span className="text-[#C8933B] font-bold">✦</span>
                <span className="text-xs sm:text-sm font-bold text-[#2B1612]">
                  {card.biyeDate}
                </span>
              </div>

              <div className="border-t border-[#DFB979]" />

              <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                <span className="font-bengali-display text-xl sm:text-2xl text-[#8E1B22] min-w-[68px]">
                  বৌভাত
                </span>
                <span className="text-[#C8933B] font-bold">✦</span>
                <span className="text-xs sm:text-sm font-bold text-[#2B1612]">
                  {card.boubhatDate}
                </span>
              </div>
            </motion.div>

            {/* Venue Crest (বধূবরণ • নিজবাস ভবন) */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.65, delay: 0.32 }}
              className="mt-6 text-center"
            >
              <p className="text-xs sm:text-sm font-bold text-[#7E141B]">
                — ✦ {card.venueLabel} ✦ —
              </p>
              <h4 className="mt-1 font-bengali-display text-3xl sm:text-4xl text-[#7E141B]">
                {card.venueName}
              </h4>
              <p className="mt-1 text-xs sm:text-sm font-semibold text-[#3A1E18]">
                {card.venueAddress}
              </p>
            </motion.div>
          </div>

          {/* RIGHT PANEL: Formal Bengali Invitation Letter */}
          <motion.div
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.75, delay: 0.2 }}
            className="lg:col-span-6 p-5 sm:p-8 flex flex-col justify-between text-center"
          >
            <div>
              <p className="font-bengali-display text-2xl sm:text-3xl text-[#7E141B]">
                {card.invocation}
              </p>
              <p className="mt-2 text-sm sm:text-base font-bold text-[#5A181D]">
                {card.salutation}
              </p>
              <p className="mt-0.5 text-xs sm:text-sm font-semibold text-[#5A181D]">
                {card.addressee}
              </p>

              <div className="mt-4 space-y-3 text-xs sm:text-sm font-medium leading-relaxed text-[#2B1612]">
                <p>{card.letterBodyLine1}</p>
                <p className="font-semibold text-[#4A171B]">
                  {card.letterCoupleLine}
                </p>
                <p>{card.letterReceptionLine}</p>
                <p>{card.letterBlessingLine}</p>
              </div>
            </div>

            <div className="mt-6 pt-3 border-t border-[#CFA06A]/50">
              <p className="text-xs sm:text-sm font-semibold text-[#6E1E24]">
                {card.apologyLine}
              </p>
              <p className="mt-2 text-xs sm:text-sm font-bold text-[#2B1612]">
                {card.senderTitle}
              </p>
              <p className="mt-0.5 text-sm sm:text-base font-bold text-[#7E141B]">
                {card.senderName}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Bottom Gold Border Strip */}
        <div className="h-3 w-full bg-gradient-to-r from-[#8E1B22] via-[#E5B84B] to-[#8E1B22]" />
      </motion.div>
    </section>
  );
}