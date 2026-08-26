import { motion } from "framer-motion";

export default function VoteWidget() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 1.4, ease: [0.22, 1, 0.36, 1] }}
      className="fixed bottom-4 left-4 z-50 flex items-center gap-2.5 bg-[var(--yellow)] text-[var(--black)] font-display font-black text-[13px] md:text-[15px] uppercase tracking-[0.12em] px-5 py-4 shadow-[0_8px_32px_rgba(0,0,0,0.55)] clip-corner select-none"
    >
      <span className="w-2 h-2 rounded-full bg-[var(--black)] animate-pulse-dot flex-shrink-0" />
      Mude a realidade do Brasil votando 1411
    </motion.div>
  );
}
