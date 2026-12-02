import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ChevronLeft, ChevronRight, Sparkles, Camera } from "lucide-react";



const CATEGORIES = [
  { key: "all", label: "সব ছবি" },
  { key: "story", label: "আমাদের গল্প" },
  { key: "ceremony", label: "অনুষ্ঠান" },
  { key: "bride", label: "কনে" },
  { key: "groom", label: "বর" },
];

export default function CoupleGallery({
  heading = "স্মৃতির অ্যালবাম",
  subHeading = "মৃণাল ও সোমার ভালোবাসার কিছু রঙিন মুহূর্ত",
  photos = DEFAULT_PHOTOS,
}) {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [activeIndex, setActiveIndex] = useState(null);

  const filteredPhotos =
    selectedCategory === "all"
      ? photos
      : photos.filter((photo) => photo.category === selectedCategory);

  const handleCategoryChange = (key) => {
    setSelectedCategory(key);
    setActiveIndex(null);
  };

  const openLightbox = (idx) => {
    setActiveIndex(idx);
  };

  const closeLightbox = () => {
    setActiveIndex(null);
  };

  const showPrev = (e) => {
    e?.stopPropagation();
    if (activeIndex === null || filteredPhotos.length === 0) return;
    setActiveIndex(
      (prev) => (prev - 1 + filteredPhotos.length) % filteredPhotos.length
    );
  };

  const showNext = (e) => {
    e?.stopPropagation();
    if (activeIndex === null || filteredPhotos.length === 0) return;
    setActiveIndex((prev) => (prev + 1) % filteredPhotos.length);
  };

  useEffect(() => {
    if (activeIndex === null) return;

    const onKeyDown = (e) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  const activePhoto =
    activeIndex !== null ? filteredPhotos[activeIndex] : null;

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-gradient-to-b from-[#FAF3E3] via-[#F4E6CA] to-[#EAD3AA] text-[#2B1815] py-16 px-4 sm:px-8">
      {/* Header */}
      <div className="relative z-10 max-w-6xl mx-auto text-center">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-[#D4A338]/60 bg-[#FFFDF8]/85 px-4 py-1 text-xs font-bold text-[#9E1B24] shadow-xs">
          <Sparkles className="w-3.5 h-3.5 text-[#C6922E]" />
          <span>ফটো গ্যালারি</span>
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.7 }}
          className="mt-3 font-bengali-display text-5xl sm:text-6xl text-[#9E1B24] leading-tight"
        >
          {heading}
        </motion.h2>

        <p className="mt-2 text-sm sm:text-base font-medium text-[#5E4037] max-w-xl mx-auto">
          {subHeading}
        </p>

        {/* Category Filter Tabs */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-2">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                onClick={() => handleCategoryChange(cat.key)}
                className={`rounded-full px-4 py-1.5 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  active
                    ? "bg-[#9E1B24] text-[#FAF3E3] shadow-md"
                    : "bg-[#FFFDF8]/80 text-[#5E4037] border border-[#D4A338]/40 hover:bg-[#FFFDF8]"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Photo Grid */}
      <div className="relative z-10 max-w-6xl mx-auto mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPhotos.map((photo, idx) => (
          <motion.button
            key={photo.id}
            type="button"
            onClick={() => openLightbox(idx)}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.55, delay: (idx % 3) * 0.08 }}
            whileHover={{ y: -4 }}
            className="group relative text-left rounded-2xl border-2 border-[#D4A338]/60 bg-[#FFFDF8] p-2.5 shadow-lg hover:shadow-2xl transition-shadow cursor-pointer overflow-hidden"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#EFE2C8] flex items-center justify-center">
              <img
                src={photo.src}
                alt={photo.title}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
              <span className="pointer-events-none absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-[#2B120E]/75 px-2.5 py-1 text-[11px] font-medium text-[#FAF3E3] opacity-0 group-hover:opacity-100 transition-opacity">
                <Camera className="w-3 h-3 text-[#F4A922]" />
                দেখুন
              </span>
            </div>

            <div className="px-2 pt-3 pb-1.5">
              <h3 className="font-bengali-display text-2xl text-[#9E1B24] leading-snug">
                {photo.title}
              </h3>
              <p className="mt-0.5 text-xs sm:text-sm text-[#5E4037]">
                {photo.caption}
              </p>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            key="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 bg-[#1A0907]/90 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="বন্ধ করুন"
              className="absolute top-5 right-5 rounded-full bg-[#FAF3E3]/15 p-2.5 text-[#FAF3E3] hover:bg-[#FAF3E3]/25 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {filteredPhotos.length > 1 && (
              <button
                type="button"
                onClick={showPrev}
                aria-label="আগের ছবি"
                className="absolute left-3 sm:left-6 rounded-full bg-[#FAF3E3]/15 p-3 text-[#FAF3E3] hover:bg-[#FAF3E3]/25 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
            )}

            <motion.div
              key={activePhoto.id}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-3xl w-full rounded-2xl border border-[#E5B84B]/60 bg-[#26100D] p-3 sm:p-5 text-center shadow-2xl"
            >
              <div className="max-h-[70vh] w-full overflow-hidden rounded-xl bg-[#1A0907] flex items-center justify-center">
                <img
                  src={activePhoto.src}
                  alt={activePhoto.title}
                  className="max-h-[70vh] w-auto max-w-full object-contain"
                />
              </div>
              <h3 className="mt-4 font-bengali-display text-3xl text-[#F4A922]">
                {activePhoto.title}
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-[#FAF3E3]/85">
                {activePhoto.caption}
              </p>
            </motion.div>

            {filteredPhotos.length > 1 && (
              <button
                type="button"
                onClick={showNext}
                aria-label="পরের ছবি"
                className="absolute right-3 sm:right-6 rounded-full bg-[#FAF3E3]/15 p-3 text-[#FAF3E3] hover:bg-[#FAF3E3]/25 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}