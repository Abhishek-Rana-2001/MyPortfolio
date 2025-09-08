import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import type { Variants } from "motion/react";
import { easeOut, easeIn } from "motion";

const menuVariants: Variants = {
  hidden: { opacity: 0, y: -40, pointerEvents: "none" },
  visible: {
    opacity: 1,
    y: 0,
    pointerEvents: "auto",
    transition: {
      duration: 0.4,
      ease: easeOut,
      when: "beforeChildren", // animate container first, then children
      staggerChildren: 0.1,
    },
  },
  exit: {
    opacity: 0,
    y: -40,
    transition: {
      duration: 0.35,
      ease: easeIn,
      when: "afterChildren", // wait for items to finish exit
      staggerChildren: 0.08,
      staggerDirection: -1, // reverse order on exit
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, ease: easeOut },
  },
  exit: {
    opacity: 0,
    y: 20,
    transition: { duration: 0.25, ease: easeIn },
  },
};

export const DropdownNav = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      {/* Hamburger Button */}
      <button
        onClick={() => setOpen((o) => !o)}
        className="p-2 rounded-md focus:outline-none z-[60] relative"
        aria-label="Toggle menu"
      >
        <Hamburger open={open} />
      </button>

      {/* Fullscreen Overlay Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={menuVariants}
            className="fixed inset-0 bg-white dark:bg-faint-black z-50 flex items-center justify-center"
          >
            <motion.ul className="flex flex-col gap-6 text-2xl font-semibold text-center">
              {["home", "services", "about", "projects", "contact"].map(
                (item) => (
                  <motion.li
                    key={item}
                    variants={itemVariants}
                    className="cursor-pointer hover:text-primary transition-colors capitalize"
                    onClick={()=>{
                      setOpen(false);
                      document.getElementById(item)?.scrollIntoView({behavior:"smooth"})
                    }}
                  >
                    {item}
                  </motion.li>
                )
              )}
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};


const Hamburger = ({ open }: { open: boolean }) => (
  <motion.svg
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {/* Top line */}
    <motion.path
      variants={{
        closed: { d: "M 3 6 L 21 6" },
        open: { d: "M 4 4 L 20 20" },
      }}
      animate={open ? "open" : "closed"}
      transition={{ duration: 0.3 }}
    />
    {/* Middle line */}
    <motion.path
      variants={{
        closed: { opacity: 1, d: "M 3 12 L 21 12" },
        open: { opacity: 0 },
      }}
      animate={open ? "open" : "closed"}
      transition={{ duration: 0.2 }}
    />
    {/* Bottom line */}
    <motion.path
      variants={{
        closed: { d: "M 3 18 L 21 18" },
        open: { d: "M 4 20 L 20 4" },
      }}
      animate={open ? "open" : "closed"}
      transition={{ duration: 0.3 }}
    />
  </motion.svg>
);



// import { Menu } from 'lucide-react';

// export const DropdownNav = () => {
//   return (
//     <div className="relative md:hidden">
//       <button>
//         <Menu />
//       </button>

//     <div className="absolute top-full right-0 left-0 bg-white dark:bg-faint-black shadow-lg rounded-md mt-2 z-50">
//       <ul className="flex flex-col">
//         <li className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer">Home</li>
//         <li className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer">Services</li>
//         <li className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer">About</li>
//         <li className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer">Projects</li>
//         <li className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer">Contact</li>
//       </ul>
//     </div>

//     </div>
//   );
// };
