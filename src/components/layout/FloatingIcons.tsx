import { motion } from "framer-motion";
import { SiMongodb, SiExpress, SiReact, SiNodedotjs } from "react-icons/si";

const FloatingIcons = () => {
 const floatTransition = {
  repeat: Infinity,
  repeatType: "mirror" as const,
  duration: 3,
  ease: [0.42, 0, 0.58, 1] as [number, number, number, number], // ✔️
};

  return (
    <div className="absolute inset-0 -z-10 overflow-hidden">
      {/* MongoDB */}
      <motion.div
        initial={{ y: 0 }}
        animate={{ y: -20 }}
        transition={floatTransition}
        className="absolute top-20 left-10 text-green-500 opacity-20 text-6xl"
      >
        <SiMongodb />
      </motion.div>

      {/* Express */}
      <motion.div
        initial={{ y: 0 }}
        animate={{ y: -25 }}
        transition={{ ...floatTransition, duration: 4 }}
        className="absolute bottom-16 md:left-1/6 left-1/8 text-gray-700 opacity-20 text-6xl"
      >
        <SiExpress />
      </motion.div>

      {/* React */}
      <motion.div
        initial={{ y: 0 }}
        animate={{ y: -30 }}
        transition={{ ...floatTransition, duration: 5 }}
        className="absolute top-32 right-20 text-sky-400 opacity-20 text-6xl"
      >
        <SiReact />
      </motion.div>

      {/* Node.js */}
      <motion.div
        initial={{ y: 0 }}
        animate={{ y: -20 }}
        transition={{ ...floatTransition, duration: 6 }}
        className="absolute sm:bottom-16 bottom-10 md:right-1/6 right-1/8 text-green-600 opacity-20 text-6xl"
      >
        <SiNodedotjs />
      </motion.div>
    </div>
  );
};

export default FloatingIcons;
