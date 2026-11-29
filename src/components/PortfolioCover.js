import React from 'react';
import styled from 'styled-components';

// The portfolio's artwork: this site's own home page inside a browser window.
const Stage = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  container-type: inline-size;
  background:
    radial-gradient(60% 70% at 100% 0%, rgba(${({ theme }) => theme.rgb.body}, 0.2), transparent 70%),
    radial-gradient(50% 60% at 0% 100%, rgba(${({ theme }) => theme.rgb.gold}, 0.14), transparent 70%),
    ${({ theme }) => theme.color.cover};
`;

const Browser = styled.div`
  position: absolute;
  top: 9cqw;
  left: 9cqw;
  width: 100cqw;
  border-radius: 1.6cqw 0 0 0;
  overflow: hidden;
  background: ${({ theme }) => theme.color.bg};
  box-shadow:
    0 0 0 1px ${({ theme }) => theme.color.lineStrong},
    0 4cqw 8cqw -3cqw rgba(0, 0, 0, 0.9);
  transition: transform 600ms ${({ theme }) => theme.ease.out};

  [data-cover-hover]:hover &,
  [data-cover-hover]:focus-within & {
    transform: translate(-1.2cqw, -1.2cqw);
  }

  img {
    display: block;
    width: 100%;
    height: auto;
  }
`;

const Chrome = styled.div`
  display: flex;
  align-items: center;
  gap: 0.9cqw;
  height: 4.4cqw;
  padding: 0 1.8cqw;
  border-bottom: 1px solid ${({ theme }) => theme.color.line};
  background: ${({ theme }) => theme.color.surfaceRaised};

  i {
    width: 1.3cqw;
    height: 1.3cqw;
    border-radius: 50%;
    background: ${({ theme }) => theme.color.lineStrong};
  }
`;

const PortfolioCover = ({ eager = false }) => (
  <Stage role="img" aria-label="This site’s home page in a browser window">
    <Browser>
      <Chrome aria-hidden="true">
        <i />
        <i />
        <i />
      </Chrome>
      <img src="/projects/portfolio/home.webp" alt="" width="1200" height="750" loading={eager ? 'eager' : 'lazy'} decoding="async" />
    </Browser>
  </Stage>
);

export default PortfolioCover;
