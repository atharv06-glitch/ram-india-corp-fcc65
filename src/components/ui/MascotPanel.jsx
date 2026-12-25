import { useEffect, useRef, useState } from 'react';

// The turtle sits left of centre, so desktop crops the sides unevenly.
const FRAME = 'absolute inset-0 h-full w-full object-cover lg:object-[39%_50%]';

/**
 * MascotPanel
 * The turtle walk-in video starts downloading shortly before the panel scrolls
 * into view, plays ONCE when ~40% visible and holds the last frame. With reduced
 * motion, data saver, or if the video can't play, the final pose is a still.
 */
export default function MascotPanel({ className = '' }) {
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    const video = videoRef.current;
    if (!el || !video || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (navigator.connection?.saveData) {
      setStill(true);
      return;
    }

    // Fetch ahead of time so playback starts without a pause.
    const loader = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        loader.disconnect();
        // load() would cancel a playback that has already been requested.
        if (video.preload === 'auto') return;
        video.preload = 'auto';
        video.load();
      },
      { rootMargin: '800px 0px' }
    );

    const player = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        // Stays observing until playback starts: the browser aborts play() if the
        // panel is scrolled away first. Other errors (missing file, autoplay
        // blocked) fall back to the still.
        video.preload = 'auto';
        video
          .play()
          .then(() => player.disconnect())
          .catch((error) => {
            if (error.name === 'AbortError') return;
            player.disconnect();
            setStill(true);
          });
      },
      { threshold: 0.4 }
    );

    loader.observe(el);
    player.observe(el);
    return () => {
      loader.disconnect();
      player.disconnect();
    };
  }, []);

  return (
    <div ref={containerRef} className={`relative overflow-hidden bg-brand-blue ${className}`}>
      <video
        ref={videoRef}
        muted
        playsInline
        preload="none"
        poster="/images/mascot-first.webp"
        aria-label="Ram India Corp turtle mascot in a green cap walking in and waving"
        className={`${FRAME} motion-reduce:hidden`}
      >
        <source src="/videos/mascot.webm" type="video/webm" />
        <source src="/videos/mascot.mp4" type="video/mp4" />
      </video>

      <img
        src="/images/mascot-last.webp"
        width={960}
        height={900}
        loading="lazy"
        alt="Ram India Corp turtle mascot in a green cap with arms crossed"
        className={`${FRAME} ${still ? '' : 'hidden motion-reduce:block'}`}
      />
    </div>
  );
}
