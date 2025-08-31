import { motion } from "motion/react";

const BackgroundGrid = () => {
  const rows = 12; // increased horizontal lines
  const cols = 12; // increased vertical lines
  const gap = 100 / 12; // percentage spacing auto-calculated

  return (
    <div className="fixed inset-0 -z-10 pointer-events-none">
      {/* Vertical lines */}
      {Array.from({ length: cols }).map((_, i) => (
        <motion.div
          key={`v-${i}`}
          initial={{ opacity: 0, scaleY: 0 }}
          animate={{
            opacity: [0, 0.17, 0],  // fade in → visible → fade out
            scaleY: [0, 1, 0],      // grow down → shrink back
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            delay: i * 0.25,
            ease: "easeInOut",
          }}
          className="absolute top-0 h-full w-[1px] bg-black/30 dark:bg-white/30"
          style={{ left: `${i * gap}%` }}
        />
      ))}

      {/* Horizontal lines */}
      {Array.from({ length: rows }).map((_, j) => (
        <motion.div
          key={`h-${j}`}
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{
            opacity: [0, 0.17, 0],
            scaleX: [0, 1, 0],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            delay: j * 0.25,
            ease: "easeInOut",
          }}
          className="absolute left-0 w-full h-[1px] bg-black/30 dark:bg-white/30"
          style={{ top: `${j * gap}%` }}
        />
      ))}
    </div>
  );
};

export default BackgroundGrid;
