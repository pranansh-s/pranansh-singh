import { motion } from 'framer-motion';
import tw from 'tailwind-styled-components';

const sentenceVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05 } },
};

const letterVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0 } },
};

const Typewriter = () => {
  return (
    <TypewriterContainer variants={sentenceVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
      {'. . . find more of my work and their source codes on '.split('').map((char, i) => (
        <motion.span key={`${char}-${i}`} variants={letterVariants}>
          {char}
        </motion.span>
      ))}
      <motion.a
        href="https://github.com/pranansh-s"
        target="_blank"
        rel="noopener noreferrer"
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.05 } },
        }}
        className="hov inline-flex underline decoration-secondary/40 underline-offset-[6px] transition-colors duration-300 hover:text-white hover:decoration-secondary md:cursor-none"
      >
        {'github'.split('').map((char, i) => (
          <motion.span key={`github-${char}-${i}`} variants={letterVariants}>
            {char}
          </motion.span>
        ))}
      </motion.a>
    </TypewriterContainer>
  );
};

export default Typewriter;

const TypewriterContainer = tw(motion.div)`
  whitespace-nowrap
  px-1
  pb-8
  text-left
  font-outerRegular
  text-[clamp(0.75rem,2.2vw,2rem)]
  text-secondary/90
  sm:px-3
  xl:pb-0
`;
