import React from 'react';
import styled from 'styled-components';
import PhoneFrame from './PhoneFrame';

// Shrine's artwork: three real screens from the prototype, fanned out.
// Sizes are in container-query units so the fan scales with the cover.
const Stage = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  container-type: inline-size;
  background:
    radial-gradient(60% 80% at 50% 110%, rgba(${({ theme }) => theme.rgb.mind}, 0.26), transparent 70%),
    radial-gradient(40% 50% at 12% 0%, rgba(124, 92, 255, 0.14), transparent 70%),
    ${({ theme }) => theme.color.cover};
`;

const Phone = styled(PhoneFrame)`
  position: absolute;
  top: ${({ $top }) => $top}cqw;
  left: 50%;
  width: ${({ $width }) => $width}cqw;
  transform: translateX(calc(-50% + ${({ $x }) => $x}cqw)) rotate(${({ $tilt }) => $tilt}deg);
  transition: transform 600ms ${({ theme }) => theme.ease.out};

  /* The fan opens a little when its card is hovered or focused. */
  [data-cover-hover]:hover &,
  [data-cover-hover]:focus-within & {
    transform: translateX(calc(-50% + ${({ $x }) => $x * 1.12}cqw)) rotate(${({ $tilt }) => $tilt * 1.35}deg)
      translateY(${({ $lift }) => $lift}cqw);
  }
`;

const ShrineCover = ({ eager = false }) => {
  const loading = eager ? 'eager' : 'lazy';
  return (
    <Stage role="img" aria-label="Three screens from the Shrine prototype">
      <Phone src="/projects/shrine/in-session.webp" loading={loading} $width={22} $top={15} $x={-23} $tilt={-7} $lift={-0.6} />
      <Phone src="/projects/shrine/meditation.webp" loading={loading} $width={22} $top={15} $x={23} $tilt={7} $lift={-0.6} />
      <Phone src="/projects/shrine/home.webp" loading={loading} $width={25} $top={8} $x={0} $tilt={0} $lift={-1.4} />
    </Stage>
  );
};

export default ShrineCover;
