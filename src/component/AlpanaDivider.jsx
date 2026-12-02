import { motion } from "motion/react";

export function AlpanaDivider({ className = "w-64 h-10 mx-auto text-[#C6922E]" }) {
  return (
    <motion.svg
      viewBox="0 0 320 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Left flowing vine */}
      <motion.path
        d="M12 24 C65 6, 105 42, 145 24"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 1.1, ease: "easeInOut" }}
      />
      {/* Center lotus / alpana diamond */}
      <motion.path
        d="M160 8 L174 24 L160 40 L146 24 Z"
        stroke="#8B1524"
        strokeWidth="1.8"
        initial={{ pathLength: 0, scale: 0.8 }}
        whileInView={{ pathLength: 1, scale: 1 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.9, delay: 0.25, ease: "easeOut" }}
      />
      {/* Right flowing vine */}
      <motion.path
        d="M175 24 C215 42, 255 6, 308 24"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 1.1, ease: "easeInOut" }}
      />
    </motion.svg>
  );
}