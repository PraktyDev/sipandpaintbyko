'use client';
import { useEffect } from 'react';

// Fades .rv elements in as they scroll into view.
export default function Reveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((x) => { if (x.isIntersecting) { x.target.classList.add('on'); io.unobserve(x.target); } }),
      { threshold: 0.12 }
    );
    document.querySelectorAll('.rv').forEach((el, i) => { el.style.transitionDelay = (i % 3) * 0.08 + 's'; io.observe(el); });
    return () => io.disconnect();
  }, []);
  return null;
}
