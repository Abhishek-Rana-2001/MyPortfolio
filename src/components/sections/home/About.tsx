import Wrapper from '@/components/wrappers/Wrapper';
import {
  fadeInFromBottomVariants,
  fadeInFromRightVariants,
} from '@/lib/animations/commonAnimations';
import { motion } from 'motion/react';

const text = 'Hi, My name is Abhishek Rana';

const Typewriter = ({ delay = 0 }) => {
  return (
    <motion.span initial={{ opacity: 1 }} animate={{}}>
      {text.split('').map((char, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{
            delay: delay + i * 0.04, // typing speed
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
    <Wrapper id="about" className="pt-20">
      <div className="flex gap-2 md:flex-row flex-col items-center md:items-start">
        <div className="flex-1 flex justify-center">
          <motion.img
            variants={fadeInFromBottomVariants}
            initial="initial"
            whileInView={'animate'}
            viewport={{ margin: '0px 0px -150px 0px' }}
            src="/IMG_1656.JPG"
            alt=""
            className="h-96 rounded-2xl shadow-2xl w-96 object-cover"
          />
        </div>
        <motion.div
          variants={fadeInFromRightVariants}
          initial="initial"
          whileInView={'animate'}
          viewport={{ margin: '0px 0px -150px 0px' }}
          className="flex-1  text-start bg-white dark:bg-faint-black py-8 rounded-xl shadow-lg px-6 "
        >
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
            <Typewriter delay={0.5} />
            {/* <motion.span></motion.span> */}
          </h2>
          <motion.p
            variants={fadeInFromBottomVariants}
            initial="initial"
            whileInView={'animate'}
            viewport={{
              margin: '0px 0px -150px 0px',
            }}
            className="mt-4 text-black/70 dark:text-white/70 leading-6 tracking-wider text-justify sm:text-lg"
          >
            I’m a <strong>full-stack developer</strong> passionate about building web applications
            that are both visually engaging and highly functional. On the <strong>frontend</strong>,
            I specialize in <strong>React, TypeScript, and Tailwind CSS</strong> to create
            responsive, modern interfaces that deliver smooth user experiences.
            <br />
            <br />
            On the <strong>backend</strong>, I work with{' '}
            <strong>Node.js, Express, MongoDB, Socket.io, and SQLite</strong> to build robust APIs
            and scalable real-time systems.
          </motion.p>

          <h5 className="text-lg font-semibold mt-3">My Socials</h5>
          <ul className='flex gap-2 items-center'>
            <li>
              <a href="" target='_blank'><img className='w-8 h-8 object-cover' src="/icons/Instagram.svg" alt="" /></a>
            </li>
            <li>
              <a href="" target='_blank'><img className='w-8 h-8 object-cover' src="/icons/Facebook.svg" alt="" /></a>
            </li>
            <li>
              <a href="https://www.linkedin.com/in/abhishek-rana12/" target='_blank'><img className='w-10 h-10 object-cover' src="/icons/LinkedIn.svg" alt="" /></a>
            </li>
          </ul>
        </motion.div>
      </div>
    </Wrapper>
  );
};

export default About;
