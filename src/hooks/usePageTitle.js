import { useEffect } from 'react';
import { site } from '../content/site';

// Sets the browser tab title for the current page.
export default function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} — ${site.name}` : `${site.name} — ${site.tagline}`;
  }, [title]);
}
