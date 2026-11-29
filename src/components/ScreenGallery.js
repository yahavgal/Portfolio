import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import styled from 'styled-components';
import { AnimatePresence, motion } from 'framer-motion';
import { FiArrowLeft, FiArrowRight, FiX } from 'react-icons/fi';
import PhoneFrame from './PhoneFrame';
import { ease } from '../motion';

/* The row of screens */

const Row = styled.ul`
  display: flex;
  gap: clamp(14px, 2vw, 22px);
  padding: 8px 2px 18px;
  list-style: none;
  overflow-x: auto;
  scroll-snap-type: x proximity;
  scrollbar-width: thin;
  scrollbar-color: ${({ theme }) => theme.color.lineStrong} transparent;
`;

const Item = styled.li`
  flex: 0 0 clamp(164px, 17.4%, 196px);
  scroll-snap-align: start;

  /* On a phone, show two screens and the edge of a third, so the row reads as scrollable. */
  @media (max-width: 560px) {
    flex-basis: 42%;
  }
`;

const Thumb = styled.button`
  display: block;
  width: 100%;
  padding: 0;
  border: 0;
  border-radius: 13.5% / 6.2%;
  background: none;
  cursor: zoom-in;
  transition: transform 420ms ${({ theme }) => theme.ease.out};

  &:hover {
    transform: translateY(-6px);
  }
`;

const Caption = styled.p`
  margin-top: 14px;
  color: ${({ theme }) => theme.color.textMuted};
  font-size: 0.82rem;
  line-height: 1.5;

  strong {
    display: block;
    margin-bottom: 2px;
    color: ${({ theme }) => theme.color.text};
    font-size: 0.9rem;
    font-weight: 500;
  }
`;

const Hint = styled.p`
  margin-top: 4px;
  color: ${({ theme }) => theme.color.textFaint};
  font-size: 0.8rem;
`;

/* The enlarged view */

const Backdrop = styled(motion.div)`
  position: fixed;
  inset: 0;
  z-index: ${({ theme }) => theme.z.lightbox};
  display: grid;
  grid-template-columns: minmax(56px, 1fr) auto minmax(56px, 1fr);
  align-items: center;
  justify-items: center;
  gap: 8px;
  padding: 20px 12px;
  background: rgba(${({ theme }) => theme.rgb.bg}, 0.92);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
`;

const Figure = styled(motion.figure)`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  min-width: 0;
`;

const Large = styled.div`
  width: min(calc((100vh - 150px) * 393 / 852), 393px, 62vw);
`;

const LargeCaption = styled.figcaption`
  max-width: 44ch;
  color: ${({ theme }) => theme.color.textMuted};
  font-size: 0.9rem;
  text-align: center;

  strong {
    color: ${({ theme }) => theme.color.text};
    font-weight: 500;
  }
`;

const RoundButton = styled.button`
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  border: 1px solid ${({ theme }) => theme.color.lineStrong};
  border-radius: 50%;
  background: rgba(${({ theme }) => theme.rgb.surface}, 0.9);
  color: ${({ theme }) => theme.color.text};
  font-size: 1.15rem;
  cursor: pointer;
  transition:
    border-color 200ms ease,
    transform 300ms ${({ theme }) => theme.ease.out};

  &:hover {
    border-color: ${({ theme }) => theme.color.gold};
    transform: scale(1.06);
  }
`;

const Close = styled(RoundButton)`
  position: absolute;
  top: 18px;
  right: 18px;
`;

// The next screen slides in from the side it was asked for.
const slide = {
  enter: (direction) => ({ opacity: 0, x: direction * 40, scale: direction === 0 ? 0.94 : 1 }),
  center: { opacity: 1, x: 0, scale: 1, transition: { duration: 0.35, ease } },
  exit: (direction) => ({ opacity: 0, x: direction * -40, scale: direction === 0 ? 0.94 : 1, transition: { duration: 0.2, ease } }),
};

const ScreenGallery = ({ screens, project }) => {
  // `direction` is 0 when the view opens or closes, and ±1 when stepping.
  const [view, setView] = useState({ index: null, direction: 0 });
  const thumbRefs = useRef([]);
  const lightboxRef = useRef(null);
  const closeRef = useRef(null);
  const isOpen = view.index !== null;
  const current = isOpen ? screens[view.index] : null;

  useEffect(() => {
    if (isOpen) closeRef.current?.focus({ preventScroll: true });
  }, [isOpen]);

  const close = () => {
    thumbRefs.current[view.index]?.focus({ preventScroll: true });
    setView({ index: null, direction: 0 });
  };

  const step = (direction) => {
    setView(({ index }) => ({ index: (index + direction + screens.length) % screens.length, direction }));
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') {
      // Close only the enlarged screen, not the case study behind it.
      event.stopPropagation();
      close();
    } else if (event.key === 'ArrowRight') {
      step(1);
    } else if (event.key === 'ArrowLeft') {
      step(-1);
    } else if (event.key === 'Tab') {
      // Keep focus inside the enlarged view while it is open.
      const buttons = lightboxRef.current.querySelectorAll('button');
      const first = buttons[0];
      const last = buttons[buttons.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  };

  return (
    <>
      <Row aria-label={`${project} screens`}>
        {screens.map((screen, index) => (
          <Item key={screen.src}>
            <Thumb
              type="button"
              ref={(element) => {
                thumbRefs.current[index] = element;
              }}
              onClick={() => setView({ index, direction: 0 })}
              aria-label={`Enlarge the ${screen.title} screen`}
            >
              <PhoneFrame src={screen.src} alt={`${project} screen: ${screen.title}`} />
            </Thumb>
            <Caption>
              <strong>{screen.title}</strong>
              {screen.caption}
            </Caption>
          </Item>
        ))}
      </Row>
      <Hint>Select a screen to enlarge it.</Hint>

      {createPortal(
        <AnimatePresence>
          {isOpen && (
            <Backdrop
              ref={lightboxRef}
              role="dialog"
              aria-modal="true"
              aria-label={`${project} screen: ${current.title}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22, ease }}
              onKeyDown={handleKeyDown}
              onClick={(event) => {
                if (event.target === event.currentTarget) close();
              }}
            >
              <Close type="button" ref={closeRef} onClick={close} aria-label="Close the enlarged screen">
                <FiX aria-hidden="true" />
              </Close>
              <RoundButton type="button" onClick={() => step(-1)} aria-label="Previous screen">
                <FiArrowLeft aria-hidden="true" />
              </RoundButton>
              <AnimatePresence mode="wait" custom={view.direction}>
                <Figure key={current.src} custom={view.direction} variants={slide} initial="enter" animate="center" exit="exit">
                  <Large>
                    <PhoneFrame src={current.src} alt={`${project} screen: ${current.title}`} loading="eager" />
                  </Large>
                  <LargeCaption>
                    <strong>{current.title}.</strong> {current.caption}
                  </LargeCaption>
                </Figure>
              </AnimatePresence>
              <RoundButton type="button" onClick={() => step(1)} aria-label="Next screen">
                <FiArrowRight aria-hidden="true" />
              </RoundButton>
            </Backdrop>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </>
  );
};

export default ScreenGallery;
