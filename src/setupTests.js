// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom';
import { MotionGlobalConfig } from 'framer-motion';

// jsdom has no layout, so animations have nothing to measure. Tests check
// what the interface does, not how it moves: let every animation finish at once.
MotionGlobalConfig.skipAnimations = true;
