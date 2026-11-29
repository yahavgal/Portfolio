import React, { useId } from 'react';
import styled, { keyframes, useTheme } from 'styled-components';

// Synapse's artwork: Body and Mind as two nodes joined at a gold junction.
// Every few seconds a signal leaves each node and the two meet in the middle.
// It is drawn in SVG so it stays sharp at any size and needs no image request.

const LOOP = '6s';

const travel = keyframes`
  0%   { stroke-dashoffset: 0.18; opacity: 1; }
  20%  { stroke-dashoffset: -0.92; opacity: 1; }
  24%  { stroke-dashoffset: -1; opacity: 0; }
  100% { stroke-dashoffset: -1; opacity: 0; }
`;

const bloom = keyframes`
  0%, 16%   { opacity: 0.2; transform: scale(1); }
  26%       { opacity: 0.55; transform: scale(1.4); }
  56%, 100% { opacity: 0.2; transform: scale(1); }
`;

const ripple = keyframes`
  0%, 18%   { stroke-opacity: var(--rest); }
  30%       { stroke-opacity: var(--peak); }
  62%, 100% { stroke-opacity: var(--rest); }
`;

const Art = styled.svg`
  display: block;
  width: 100%;
  height: 100%;

  /* Hidden at rest, so nothing is left on screen when motion is reduced. */
  .signal {
    opacity: 0;
    animation: ${travel} ${LOOP} linear infinite;
  }

  .halo {
    transform-box: fill-box;
    transform-origin: center;
    animation: ${bloom} ${LOOP} ease-in-out infinite;
  }

  .ring {
    animation: ${ripple} ${LOOP} ease-out infinite;
  }
`;

const rings = [
  { r: 78, rest: 0.18, peak: 0.44, delay: '0s' },
  { r: 134, rest: 0.12, peak: 0.3, delay: '0.14s' },
  { r: 196, rest: 0.08, peak: 0.2, delay: '0.28s' },
  { r: 264, rest: 0.05, peak: 0.13, delay: '0.42s' },
];

// `viewBox` lets a caller crop in on the junction (the artwork is drawn on 800 x 500).
const SynapseCover = ({ title = 'Synapse: Body and Mind, joined', viewBox = '70 44 660 412' }) => {
  const { color } = useTheme();
  const id = useId().replace(/:/g, '');

  return (
    <Art viewBox={viewBox} preserveAspectRatio="xMidYMid slice" role="img" aria-label={title}>
      <defs>
        <radialGradient id={`${id}-glow`} cx="50%" cy="50%" r="60%">
          <stop offset="0" stopColor={color.gold} stopOpacity="0.16" />
          <stop offset="0.55" stopColor={color.gold} stopOpacity="0.03" />
          <stop offset="1" stopColor={color.gold} stopOpacity="0" />
        </radialGradient>
        {/* userSpaceOnUse: a perfectly horizontal line has no box to fit a gradient to. */}
        <linearGradient id={`${id}-body`} gradientUnits="userSpaceOnUse" x1="180" y1="0" x2="400" y2="0">
          <stop offset="0" stopColor={color.body} />
          <stop offset="1" stopColor={color.gold} />
        </linearGradient>
        <linearGradient id={`${id}-mind`} gradientUnits="userSpaceOnUse" x1="400" y1="0" x2="620" y2="0">
          <stop offset="0" stopColor={color.gold} />
          <stop offset="1" stopColor={color.mind} />
        </linearGradient>
        <filter id={`${id}-soft`} x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="18" />
        </filter>
      </defs>

      <rect width="800" height="500" fill={color.cover} />
      <rect width="800" height="500" fill={`url(#${id}-glow)`} />

      <g fill="none" stroke={color.gold} strokeWidth="1.5">
        {rings.map(({ r, rest, peak, delay }) => (
          <circle
            key={r}
            className="ring"
            cx="400"
            cy="238"
            r={r}
            strokeOpacity={rest}
            style={{ '--rest': rest, '--peak': peak, animationDelay: delay }}
          />
        ))}
      </g>

      {/* The connection, and the signal travelling along each half of it. */}
      <g fill="none" strokeLinecap="round">
        <path d="M180 238H400" stroke={`url(#${id}-body)`} strokeWidth="3" strokeOpacity="0.7" />
        <path d="M400 238H620" stroke={`url(#${id}-mind)`} strokeWidth="3" strokeOpacity="0.7" />
        <path className="signal" d="M180 238H400" pathLength="1" strokeDasharray="0.18 1" stroke={color.text} strokeWidth="4" />
        <path className="signal" d="M620 238H400" pathLength="1" strokeDasharray="0.18 1" stroke={color.text} strokeWidth="4" />
      </g>

      <circle cx="180" cy="238" r="30" fill={color.body} fillOpacity="0.16" />
      <circle cx="180" cy="238" r="15" fill={color.body} />
      <circle cx="620" cy="238" r="30" fill={color.mind} fillOpacity="0.16" />
      <circle cx="620" cy="238" r="15" fill={color.mind} />

      <circle className="halo" cx="400" cy="238" r="50" fill={color.gold} filter={`url(#${id}-soft)`} />
      <circle cx="400" cy="238" r="34" fill={color.surface} stroke={color.gold} strokeWidth="3.5" />
      <circle cx="400" cy="238" r="11" fill={color.gold} />

      <g fontFamily="Poppins, sans-serif" fontSize="20" fontWeight="500" textAnchor="middle" fill={color.textMuted}>
        <text x="180" y="308">Body</text>
        <text x="620" y="308">Mind</text>
      </g>
    </Art>
  );
};

export default SynapseCover;
