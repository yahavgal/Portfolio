import { useCallback } from 'react';

// Tracks the pointer inside an element and exposes its position as the CSS
// variables --mx and --my, so a highlight can follow the cursor.
export default function useSpotlight() {
  const onPointerMove = useCallback((event) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--mx', `${event.clientX - bounds.left}px`);
    event.currentTarget.style.setProperty('--my', `${event.clientY - bounds.top}px`);
  }, []);

  return { onPointerMove };
}
