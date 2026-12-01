import { FC, memo } from 'react';

import tw from 'tailwind-styled-components';

interface IHeaderProps {
  title: string;
}

const Header: FC<IHeaderProps> = memo(({ title }) => (
  <HeaderContainer>
    <Title>{title}</Title>
  </HeaderContainer>
));

export default Header;

const HeaderContainer = tw.header`
  relative
  w-max
`;

const Title = tw.h2`
  relative
  font-bagelRegular
  text-3xl
  text-primary
  sm:text-4xl
  lg:text-5xl
  uppercase
`;
