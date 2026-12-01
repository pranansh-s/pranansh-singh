import { motion } from 'framer-motion';
import tw from 'tailwind-styled-components';

import Canvas from '@/components/layout/Canvas';
import AnimatedArrow from '@/components/ui/AnimatedArrow';

import { draggableSpringConfig } from '@/constants/motion';

const Hero = () => (
  <HeroContainer id="hero" aria-label="Hero">
    <Canvas />

    <HeroHeader>
      <NameTag
        initial={{ x: -200, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        pranansh
      </NameTag>
      <MutedTagline
        initial={{ y: 30, opacity: 0 }}
        viewport={{ once: true }}
        whileInView={{ y: 0, opacity: 1 }}
        {...draggableSpringConfig}
        transition={{ delay: 0.4 }}
        drag
      >
        ship fast. ship clean.
      </MutedTagline>
      <HandwrittenQuote
        initial={{ y: 30, opacity: 0 }}
        viewport={{ once: true }}
        whileInView={{ y: 0, opacity: 1 }}
        {...draggableSpringConfig}
        transition={{ delay: 0.5 }}
        drag
      >
        your weird idea? let&apos;s build it.
      </HandwrittenQuote>
      <AnimatedArrow />
      <LastNameTag
        initial={{ x: 100, opacity: 0 }}
        viewport={{ once: true }}
        whileInView={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        singh
      </LastNameTag>
    </HeroHeader>
  </HeroContainer>
);

export default Hero;

const HeroContainer = tw.section`
  relative
  mx-auto
  flex
  h-screen
  max-h-[1200px]
  items-center
  justify-center
  px-6
  text-center
  text-primary
  sm:px-12
`;

const HeroHeader = tw.header`
  grid
  w-full
  max-w-7xl
  grid-cols-3
  items-center
  justify-items-end
  gap-12
  px-sm
  sm:gap-0
  sm:px-0
`;

const NameTag = tw(motion.h1)`
  pointer-events-none
  col-span-full
  mr-auto
  w-full
  text-left
  font-bagelRegular
  text-6xl
  uppercase
  drop-shadow-[0_0_4px_rgba(0,0,0,1)]
  sm:col-span-2
  sm:w-auto
  sm:text-7xl
  md:text-8xl
  xl:text-9xl
`;

const LastNameTag = tw(motion.h2)`
  pointer-events-none
  col-span-full
  ml-auto
  w-full
  text-right
  font-bagelRegular
  text-6xl
  uppercase
  drop-shadow-[0_0_4px_rgba(0,0,0,1)]
  sm:col-span-1
  sm:w-auto
  sm:text-7xl
  md:text-8xl
  xl:text-9xl
`;

const MutedTagline = tw(motion.sub)`
  hov
  mt-auto
  hidden
  select-none
  whitespace-nowrap
  font-outerRegular
  text-xl
  text-primary/55
  transition-[color]
  duration-300
  hover:text-secondary
  sm:block
  md:text-2xl
  xl:text-3xl
`;

const HandwrittenQuote = tw(motion.sub)`
  hov
  mb-auto
  hidden
  w-[15rem]
  select-none
  font-cedarville
  text-2xl
  !leading-[3rem]
  tracking-widest
  text-primary/55
  transition-[color]
  duration-300
  hover:text-secondary
  sm:block
  md:text-2xl
  xl:w-[25rem]
  xl:text-3xl
  xl:text-4xl
`;
