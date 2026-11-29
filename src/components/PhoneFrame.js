import React from 'react';
import styled from 'styled-components';

// A plain device frame for app screens. The radii are written as two
// percentages so the corners stay circular at any size (the frame is 393:852).
const Frame = styled.span`
  display: block;
  aspect-ratio: 393 / 852;
  padding: 2.4%;
  border-radius: 13.5% / 6.2%;
  background: ${({ theme }) => theme.color.bezel};
  box-shadow:
    inset 0 0 0 1px ${({ theme }) => theme.color.lineStrong},
    0 30px 60px -28px rgba(0, 0, 0, 0.85);

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 11.6% / 5.2%;
  }
`;

const PhoneFrame = ({ src, alt = '', loading = 'lazy', className }) => (
  <Frame className={className}>
    <img src={src} alt={alt} width="393" height="852" loading={loading} decoding="async" />
  </Frame>
);

export default PhoneFrame;
