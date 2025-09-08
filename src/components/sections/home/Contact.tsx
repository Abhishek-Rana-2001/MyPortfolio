import ContactForm from '@/components/forms/ContactForm';
import Wrapper from '@/components/wrappers/Wrapper';
import { motion } from 'motion/react';
import { fadeInFromBottomVariants } from '@/lib/animations/commonAnimations';

// Stagger container for left content
const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.25, // delay each child by 0.2s
    },
  },
};

const Contact = () => {
  return (
    <Wrapper id="contact" className="mt-10">
      {/* Section Heading */}
      <motion.h2
        variants={fadeInFromBottomVariants}
        initial="initial"
        whileInView="animate"
        viewport={{ margin: '0px 0px -100px 0px' }}
        className="md:text-3xl text-xl font-semibold text-center"
      >
        Get In Touch
      </motion.h2>

      {/* Grid Layout */}
      <motion.div
        variants={fadeInFromBottomVariants}
        initial="initial"
        whileInView="animate"
        viewport={{ margin: '0px 0px -100px 0px' }}
        className="grid md:grid-cols-2 gap-6 w-full mt-8"
      >
        {/* Left Info Box with staggered children */}
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ margin: '0px 0px -100px 0px' }}
          className="bg-white dark:bg-faint-black px-8 py-10 rounded-lg shadow-lg flex flex-col justify-center gap-4"
        >
          <motion.h3
            variants={fadeInFromBottomVariants}
            className="text-2xl font-medium"
          >
            Let’s Build Something Amazing Together 🚀
          </motion.h3>

          <motion.p
            variants={fadeInFromBottomVariants}
            className="md:text-lg text-black/70 dark:text-white/70 leading-6 tracking-wider text-justify"
          >
            I’m always excited to collaborate on projects that push{' '}
            <strong>creativity and innovation.</strong>
            Whether you’re a startup looking to launch your first product, a business aiming to
            scale with modern solutions, or just someone with an idea worth exploring — let’s chat!
            <br />
            Drop me a message, and I’ll get back to you as soon as possible.
          </motion.p>

          <motion.ul
            className="md:text-lg list-disc list-inside text-black/70 dark:text-white/70 leading-6 tracking-wider"
          >
            <motion.li variants={fadeInFromBottomVariants}>
              💼 Available for freelance & full-time opportunities
            </motion.li>
            <motion.li variants={fadeInFromBottomVariants}>
              ⚡ Specialized in MERN stack & scalable web apps
            </motion.li>
            <motion.li variants={fadeInFromBottomVariants}>
              📍 Based in India, open to remote work worldwide
            </motion.li>
            <motion.li variants={fadeInFromBottomVariants}>
              📧 Response within 24 hours
            </motion.li>
          </motion.ul>
        </motion.div>

        {/* Right Contact Form */}
        <motion.div
          variants={fadeInFromBottomVariants}
          initial="initial"
          whileInView="animate"
          viewport={{ margin: '0px 0px -100px 0px' }}
          className="w-full bg-white p-6 shadow-md rounded-lg dark:bg-faint-black content-center"
        >
          <ContactForm />
        </motion.div>
      </motion.div>
    </Wrapper>
  );
};

export default Contact;
