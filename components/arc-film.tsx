'use client';

import { useEffect, useRef } from 'react';

export function ArcFilm() {
  const player = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = player.current;
    if (!video) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting && document.pictureInPictureElement !== video) video.pause();
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <figure className="arc-film">
      <video ref={player} controls playsInline preload="none" width={720} height={720}
        poster="/images/work/arc-film.webp" aria-label="ARC logo reveal" aria-describedby="film-description">
        <source src="/images/work/arc-reveal.mp4" type="video/mp4" />
        <track kind="captions" src="/images/work/arc-film.vtt" srcLang="en" label="English" />
        <a href="/images/work/arc-reveal.mp4">Watch the ARC film</a>
      </video>
      <figcaption>
        <span>ARC logo reveal · 10 seconds</span>
        <details>
          <summary>Film description</summary>
          <p id="film-description">The ARC symbol appears on white. Lines sweep across a black background to form the wordmark, which switches to black on white before fading out.</p>
        </details>
      </figcaption>
    </figure>
  );
}
