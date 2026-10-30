'use client';

import { useEffect, useId, useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/** Native disclosure first; enhanced with measured, interruptible opening AND closing. */
export function CinematicAccordion({ heading, children, index, initialOpen = false, label }: {
  heading: ReactNode; children: ReactNode; index: number; initialOpen?: boolean; label: string;
}) {
  const root = useRef<HTMLDetailsElement>(null);
  const id = useId();

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const summary = element.querySelector('summary')!;
    const panel = element.querySelector<HTMLElement>('.accordion-panel')!;
    const content = element.querySelector<HTMLElement>('.accordion-content')!;
    const pieces = element.querySelectorAll('[data-accordion-reveal]');
    const sweep = element.querySelector('.accordion-sweep');
    const vertical = element.querySelector('.accordion-icon-vertical');
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const context = gsap.context(() => {}, element);
    let expanded = element.open;
    let heightTween: gsap.core.Tween | undefined;
    let choreography: gsap.core.Timeline | undefined;

    const reflectState = () => {
      element.dataset.expanded = String(expanded);
      summary.setAttribute('aria-expanded', String(expanded));
      panel.inert = !expanded;
    };
    reflectState();
    element.dataset.enhanced = 'true';

    const settle = () => {
      heightTween?.kill(); choreography?.kill();
      element.open = expanded;
      reflectState();
      gsap.set(panel, { clearProps: 'height,visibility,clipPath' });
      gsap.set(pieces, { clearProps: 'transform,opacity' });
      gsap.set(vertical, { scaleY: expanded ? 0 : 1, opacity: expanded ? 0 : 1 });
      gsap.set(sweep, { opacity: 0 });
      ScrollTrigger.refresh();
    };

    const toggle = (event: MouseEvent) => {
      event.preventDefault();
      expanded = !expanded;
      if (!expanded && panel.contains(document.activeElement)) summary.focus();
      reflectState();
      if (motion.matches) { settle(); return; }

      context.add(() => {
        heightTween?.kill(); choreography?.kill();
        const current = element.open ? panel.getBoundingClientRect().height : 0;
        element.open = true;
        gsap.set(panel, { height: current, visibility: 'visible', overflow: 'hidden' });
        heightTween = gsap.to(panel, {
          height: expanded ? content.getBoundingClientRect().height : 0,
          duration: expanded ? .68 : .48,
          ease: expanded ? 'expo.out' : 'power3.inOut',
          onComplete: () => {
            element.open = expanded;
            gsap.set(panel, { clearProps: 'height,visibility,overflow' });
            ScrollTrigger.refresh();
          },
        });
        choreography = gsap.timeline();
        choreography.to(vertical, { scaleY: expanded ? 0 : 1, opacity: expanded ? 0 : 1, svgOrigin: '12 12', duration: .35, ease: 'power3.inOut' }, 0);
        if (expanded) {
          choreography.fromTo(sweep, { xPercent: -120, opacity: 1 }, { xPercent: 360, opacity: 0, duration: .85, ease: 'power2.out' }, 0)
            .fromTo(panel, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: .55, ease: 'power3.out' }, .04)
            .fromTo(pieces, { y: 24, opacity: 0 }, { y: 0, opacity: 1, stagger: .07, duration: .5, ease: 'power3.out' }, .12);
        } else {
          choreography.to(pieces, { y: -12, opacity: 0, stagger: .025, duration: .22, ease: 'power2.in' }, 0)
            .to(panel, { clipPath: 'inset(0 0 100% 0)', duration: .4, ease: 'power3.inOut' }, .03);
        }
      });
    };
    const resize = new ResizeObserver(() => {
      // Resting panels use natural height; retarget only an active measured expansion.
      if (expanded && heightTween?.isActive()) heightTween.resetTo('height', content.getBoundingClientRect().height);
    });
    resize.observe(content);
    summary.addEventListener('click', toggle);
    motion.addEventListener('change', settle);
    return () => {
      summary.removeEventListener('click', toggle);
      motion.removeEventListener('change', settle);
      resize.disconnect(); heightTween?.kill(); choreography?.kill(); context.revert();
    };
  }, []);

  return <details ref={root} open={initialOpen} className="timeline-entry cinematic-accordion" data-reveal>
    <summary id={`${id}-heading`} aria-controls={`${id}-panel`}>
      {heading}
      <span className="accordion-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12h14" /><path className="accordion-icon-vertical" style={{ opacity: initialOpen ? 0 : 1 }} d="M12 5v14" /></svg></span>
      <span className="accordion-sweep" aria-hidden="true" />
    </summary>
    <div id={`${id}-panel`} className="accordion-panel" role="region" aria-labelledby={`${id}-heading`}>
      <div className="accordion-content">
        <span className="accordion-watermark" aria-hidden="true" data-accordion-reveal>{String(index + 1).padStart(2, '0')}</span>
        <div className="accordion-copy"><span className="eyebrow" data-accordion-reveal>{label}</span><div data-accordion-reveal>{children}</div><span className="accordion-content-rule" aria-hidden="true" data-accordion-reveal /></div>
      </div>
    </div>
  </details>;
}
