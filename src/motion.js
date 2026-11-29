// Shared motion vocabulary, so every animation on the site moves the same way.

export const ease = [0.22, 1, 0.36, 1];

export const spring = { type: 'spring', stiffness: 360, damping: 34, mass: 0.9 };

// Parent: staggers its children. Children use `rise` or `reveal`.
export const stagger = (gap = 0.07, delay = 0) => ({
  hidden: {},
  show: { transition: { staggerChildren: gap, delayChildren: delay } },
});

export const rise = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};

// A line of text sliding up from behind its own baseline (needs a clipping parent).
export const reveal = {
  hidden: { y: '108%' },
  show: { y: 0, transition: { duration: 0.8, ease } },
};
