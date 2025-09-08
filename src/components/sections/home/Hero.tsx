import { motion } from 'motion/react';
import ContactForm from '../../forms/ContactForm';
import Wrapper from '../../wrappers/Wrapper';
import { fadeInFromTopVariants } from '@/lib/animations/commonAnimations';
import FloatingIcons from '@/components/layout/FloatingIcons';
import { Button } from '@/components/ui/button';

// Parent container with staggerChildren
const containerVariants = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3, // little slower
      delayChildren: 0.2,
    },
  },
  exit: {
    opacity: 0,
    transition: {
      staggerChildren: 0.1,
      staggerDirection: -1, // exit in reverse order
    },
  },
};

const Hero = () => {
  return (
    <Wrapper id="hero" className="md:h-[90vh] h-[70vh] content-center relative" >
      <motion.div
        variants={containerVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        className="text-center p-1 max-w-6xl mx-auto"
      >
        
        <motion.h1
          variants={fadeInFromTopVariants}
          className="md:text-6xl sm:text-3xl text-2xl font-semibold p-2 max-md:pt-8"
        >
          Fast, secure, and user-friendly
          <br className="max-md:hidden" /> web solutions for businesses.
        </motion.h1>

        <motion.p
          variants={fadeInFromTopVariants}
          className="md:text-xl sm:text-base text-sm dark:text-white/70 mt-2 text-pretty max-w-5xl mx-auto text-black/70 px-3"
        >
          Full Stack Developer specializing in React, Node.js, and MongoDB. I help startups and
          businesses launch fast, secure, and user-friendly digital products.
        </motion.p>

        <motion.div
          variants={fadeInFromTopVariants}
          className="flex justify-center gap-4 mt-6 flex-wrap"
        >
          <div className="px-4 py-2 bg-white/10 rounded-xl sm:text-sm text-xs backdrop-blur-md shadow">
            🚀 2.5+ Years Experience
          </div>
          <div className="px-4 py-2 bg-white/10 rounded-xl sm:text-sm text-xs backdrop-blur-md shadow">
            💻 MERN Stack Specialist
          </div>
          <div className="px-4 py-2 bg-white/10 rounded-xl sm:text-sm text-xs backdrop-blur-md shadow">
            ⚡ Fast & Secure Delivery
          </div>
        </motion.div>

        <motion.div variants={fadeInFromTopVariants} className='flex items-center gap-3 justify-center mt-10'>
          <Button variant={"secondary"} className='bg-white dark:bg-card cursor-pointer'>📄 View Portfolio</Button>
          <Button className='cursor-pointer' onClick={()=>{
            document.getElementById("contact")?.scrollIntoView({behavior:"smooth"})
          }}> 🚀 Get Started</Button>
        </motion.div>
      </motion.div>

        <FloatingIcons />
    </Wrapper>
  );
};

export default Hero;
