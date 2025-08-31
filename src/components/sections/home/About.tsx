import Wrapper from '@/components/wrappers/Wrapper';
import { fadeInFromBottomVariants } from '@/lib/animations/commonAnimations';
import { motion } from 'motion/react';



const text = "Hi, My name is Abhishek Rana";

const Typewriter = () => {
  return (
    <motion.span
      initial={{ opacity: 1 }}
      animate={{}}
    >
      {text.split("").map((char, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{
            delay: i * 0.05, // typing speed
            duration: 0.05,
          }}
        >
          {char}
        </motion.span>
      ))}
      {/* Optional blinking cursor */}
      <motion.span
        animate={{ opacity: [0, 1, 0] }}
        transition={{ repeat: Infinity, duration: 1 }}
        className="ml-1"
      >
        |
      </motion.span>
    </motion.span>
  );
};

const About = () => {
  return (
    <Wrapper className="mt-20">
      <div className="flex gap-2 md:flex-row flex-col items-center">
        <div className="flex-1 "></div>
        <div className="flex-1  text-start bg-white dark:bg-faint-black py-8 rounded-xl shadow-lg px-6">
          <h2 className="md:text-3xl text-xl font-bold font-winky flex gap-4 items-center">
            <motion.img
              whileInView={{ rotate: [0, 30, 0] }}
              transition={{
                repeat: 2,
                duration: 0.5,
                ease: 'easeInOut',
              }}
              src="/Hi.svg"
              className="w-8 h-8 origin-center"
              alt=""
            />
            <Typewriter />
            {/* <motion.span></motion.span> */}
          </h2>
          <motion.p variants={fadeInFromBottomVariants} initial="initial" whileInView={"animate"} viewport={{
            margin:"0px 0px -100px 0px"
          }} className="mt-4">
            I love creating beautiful and functional web applications.I am proficient in React,
            TypeScript, and Tailwind CSS.
          </motion.p>
        </div>
      </div>
    </Wrapper>
  );
};

export default About;
