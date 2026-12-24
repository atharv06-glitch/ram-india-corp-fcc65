import { useEffect, useRef, useState } from 'react';

// The video is 16:9 with the turtle in its left half, so the panel crops from
// the right: left-aligned in the square mobile box, nudged to 10% on desktop.
const FRAME = 'absolute inset-0 h-full w-full object-cover object-left lg:object-[10%_50%]';

/**
 * MascotPanel
 * The turtle walk-in video plays ONCE when ~40% visible and holds the last
 * frame. With reduced motion, or if the video can't play, the final pose is
 * shown as a still.
 */
export default function MascotPanel({ className = '' }) {
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        // Rejects when the video files are missing or autoplay is blocked.
        videoRef.current?.play().catch(() => setFailed(true));
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className={`relative overflow-hidden bg-brand-blue ${className}`}>
      <video
        ref={videoRef}
        muted
        playsInline
        preload="none"
        poster="/images/turtle-walk-first.webp"
        aria-label="Ram India Corp turtle mascot in a green cap walking in and waving"
        className={`${FRAME} motion-reduce:hidden`}
      >
        <source src="/videos/turtle-walk.webm" type="video/webm" />
        <source src="/videos/turtle-walk.mp4" type="video/mp4" />
      </video>

      <img
        src="/images/turtle-walk-last.webp"
        width={1920}
        height={1080}
        loading="lazy"
        alt="Ram India Corp turtle mascot in a green cap with arms crossed"
        className={`${FRAME} ${failed ? '' : 'hidden motion-reduce:block'}`}
      />
    </div>
  );
}
