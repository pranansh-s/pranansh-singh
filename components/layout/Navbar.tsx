import { KeyboardEvent } from 'react';

import { motion } from 'framer-motion';
import tw from 'tailwind-styled-components';

import { useSection } from '@/utils/SectionContext';

const sections = [{ id: 'hero' }, { id: 'about' }, { id: 'work' }, { id: 'connect' }];

const Navbar = () => {
  const { currentSection } = useSection();

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <NavbarContainer
      role="navigation"
      initial={{
        x: 100,
        opacity: 0,
      }}
      animate={{
        x: 0,
        opacity: 1,
      }}
      transition={{ duration: 1 }}
    >
      {sections.map(section => (
        <NavDot
          key={section.id}
          $isActive={currentSection === section.id}
          onClick={() => scrollTo(section.id)}
          onKeyDown={(e: KeyboardEvent<HTMLDivElement>) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              scrollTo(section.id);
            }
          }}
          aria-label={`Navigate to ${section.id}`}
          role="button"
          tabIndex={0}
        />
      ))}
    </NavbarContainer>
  );
};

export default Navbar;

const NavbarContainer = tw(motion.nav)`
  fixed
  top-0
  bottom-0
  right-3
  z-20
  my-auto
  hidden
  h-fit
  flex-col
  items-center
  justify-center
  gap-7
  rounded-full
  border
  border-primary/10
  bg-canvas-bg/50
  px-3
  py-5
  backdrop-blur-sm
  sm:flex
  md:right-6
`;

const NavDot = tw.div<{ $isActive: boolean }>`
  relative
  -m-2
  w-min
  cursor-pointer
  rounded-full
  p-3
  transition-[background-color,box-shadow]
  duration-300
  before:block
  before:rounded-full
  before:transition-[background-color,padding,outline]
  before:duration-300
  md:cursor-none
  ${p =>
    p.$isActive
      ? 'before:bg-secondary before:p-[5px] before:outline before:outline-2 before:outline-white sm:before:p-2'
      : 'before:bg-white/60 sm:before:p-1 hover:before:bg-white/80 hover:before:scale-[2]'} `;
