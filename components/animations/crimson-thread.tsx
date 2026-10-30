'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { threadLight, threadPoint, type ThreadPoint } from '@/lib/crimson-thread';

type Box = { x: number; y: number; width: number; height: number; section: boolean };
const excluded = '.hero, .academics, .contact-section, .case-intro, .header, .footer, .leadership-photo, .personal-photo, [data-thread-exclude]';
const padding = 480;

export function CrimsonThread() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const rescan = useRef<(() => void) | null>(null);
  const phase = useRef(8);
  const path = usePathname();

  useEffect(() => {
    const surface = canvas.current!;
    const context = surface.getContext('2d', { alpha: true });
    const main = document.getElementById('main');
    if (!context || !main) return;
    const mask = document.createElement('canvas');
    const masking = mask.getContext('2d')!;
    const bloom = document.createElement('canvas');
    bloom.width = bloom.height = 128;
    const light = bloom.getContext('2d')!;
    const gradient = light.createRadialGradient(64, 64, 0, 64, 64, 64);
    // Background warmth only: no concentrated hotspot or bloom on the filament itself.
    gradient.addColorStop(0, '#65050020'); gradient.addColorStop(.45, '#65050010');
    gradient.addColorStop(1, '#65050000');
    light.fillStyle = gradient; light.fillRect(0, 0, 128, 128);

    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const small = window.matchMedia('(max-width: 760px), (pointer: coarse)');
    let width = 0; let height = 0; let ratio = 1; let origin = 0;
    let boxes: Box[] = []; let points: ThreadPoint[] = [];
    let running = false; let alive = true; let blocked = false; let dark = false; let settling = false;
    let dirty = true; let oldScroll = -1; let elapsed = 0;
    let frame = 0; let timer = 0;
    let step = 8;

    const clear = () => context.clearRect(0, 0, width, height);
    const makeMask = (scroll: number) => {
      masking.globalCompositeOperation = 'source-over';
      masking.clearRect(0, 0, width, height);
      masking.fillStyle = '#fff'; masking.fillRect(0, 0, width, height);
      masking.globalCompositeOperation = 'destination-out';
      const spans: [number, number][] = [];
      for (const box of boxes) {
        const y = box.y - scroll;
        if (y + box.height < -80 || y > height + 80) continue;
        if (box.section) {
          masking.fillStyle = '#000'; masking.fillRect(0, y, width, box.height);
          // A feathered approach on both sides makes the same spine disappear into red.
          const fade = 72;
          const before = masking.createLinearGradient(0, y - fade, 0, y);
          before.addColorStop(0, '#0000'); before.addColorStop(1, '#000');
          masking.fillStyle = before; masking.fillRect(0, y - fade, width, fade);
          const after = masking.createLinearGradient(0, y + box.height, 0, y + box.height + fade);
          after.addColorStop(0, '#000'); after.addColorStop(1, '#0000');
          masking.fillStyle = after; masking.fillRect(0, y + box.height, width, fade);
          spans.push([Math.max(0, y), Math.min(height, y + box.height)]);
        } else {
          masking.fillStyle = '#0004';
          masking.beginPath(); masking.roundRect(box.x - 8, y - 8, box.width + 16, box.height + 16, 16); masking.fill();
          masking.fillStyle = '#0008';
          masking.beginPath(); masking.roundRect(box.x - 4, y - 4, box.width + 8, box.height + 8, 13); masking.fill();
          masking.fillStyle = '#000';
          masking.beginPath(); masking.roundRect(box.x, y, box.width, box.height, 10); masking.fill();
        }
      }
      let covered = 0;
      for (const [start, end] of spans.sort((a, b) => a[0] - b[0])) {
        if (start > covered + 1) break;
        covered = Math.max(covered, end);
      }
      dark = covered < height - 1;
      dirty = false; oldScroll = scroll;
    };

    const draw = (_time: number, delta: number) => {
      phase.current += Math.min(delta / 1000, .05);
      elapsed += delta;
      // Throttle only this renderer, never GSAP's global ticker or the existing Lenis loop.
      if (small.matches && elapsed < 1000 / 30) return;
      elapsed = 0;
      const scroll = window.scrollY;
      if (dirty || Math.abs(scroll - oldScroll) > .1) makeMask(scroll);
      if (!dark) { clear(); sync(); return; }
      clear();
      const seconds = phase.current;
      const first = Math.max(0, Math.floor((scroll - origin) / step));
      const last = Math.min(points.length - 1, Math.ceil((scroll - origin + height + padding * 2) / step));
      context.globalCompositeOperation = 'source-over';
      context.lineCap = 'round';
      for (let i = first; i < last; i++) {
        const a = points[i]; const b = points[i + 1];
        const y = a.y + origin - scroll; const nextY = b.y + origin - scroll;
        if (Math.max(y, nextY) < -100 || Math.min(y, nextY) > height + 100) continue;
        const x = a.x + Math.sin(seconds * .22 + a.distance * .0018) * (small.matches ? 4 : 18);
        const nextX = b.x + Math.sin(seconds * .22 + b.distance * .0018) * (small.matches ? 4 : 18);
        const pulse = threadLight(a.distance, seconds);
        const depth = .75 + .25 * Math.sin(a.distance * .006 + seconds * .21);
        const thickness = (small.matches ? 1.35 : 2.4) * depth * (1 + .3 * Math.sin(a.distance * .012 - seconds * .35));
        const coreWidth = Math.max(small.matches ? .95 : 1.05, thickness * .8);
        if (i % (small.matches ? 8 : 9) === 0) {
          const size = (small.matches ? 100 : 240) * depth;
          const length = Math.hypot(nextX - x, nextY - y) || 1;
          const offset = small.matches ? 18 : 40;
          const ambientX = x - (nextY - y) / length * offset;
          const ambientY = y + (nextX - x) / length * offset;
          context.globalAlpha = .07 + pulse * .06;
          context.drawImage(bloom, ambientX - size / 2, ambientY - size / 2, size, size);
        }
        context.globalCompositeOperation = 'source-over'; context.lineCap = 'round';
        context.beginPath(); context.moveTo(x, y); context.lineTo(nextX, nextY);
        // A tight edge light supports the dominant, unblurred high-contrast core.
        context.strokeStyle = '#e10600'; context.lineWidth = coreWidth * 1.45;
        context.globalAlpha = .1 + pulse * .15; context.stroke();
        context.strokeStyle = '#ff2b12'; context.lineWidth = coreWidth; context.lineCap = 'butt';
        context.globalAlpha = .72 + pulse * .28; context.stroke();
      }
      context.globalAlpha = 1;
      context.globalCompositeOperation = 'destination-in';
      context.drawImage(mask, 0, 0, width, height);
      context.globalCompositeOperation = 'source-over';
    };

    function sync() {
      const shouldRun = alive && !preference.matches && !document.hidden && !blocked && !settling && dark;
      if (shouldRun === running) return;
      running = shouldRun;
      if (running) gsap.ticker.add(draw);
      else { gsap.ticker.remove(draw); clear(); }
      surface.dataset.active = String(running);
    }

    const measure = () => {
      if (!alive || blocked) return;
      width = document.documentElement.clientWidth; height = window.innerHeight;
      ratio = Math.min(window.devicePixelRatio || 1, small.matches ? 1 : 1.5);
      surface.width = Math.round(width * ratio); surface.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      mask.width = width; mask.height = height;
      const scroll = window.scrollY;
      boxes = [];
      const hero = document.querySelector('.hero');
      origin = hero ? hero.getBoundingClientRect().bottom + scroll : 0;
      for (const element of document.querySelectorAll(excluded)) {
        const rect = element.getBoundingClientRect();
        if (!rect.height) continue;
        const section = element.matches('.hero, .academics, .contact-section, .case-intro, .header, .footer, [data-thread-exclude]');
        boxes.push({ x: rect.left - 8, y: rect.top + scroll - (section ? 0 : 12), width: rect.width + 16, height: rect.height + (section ? 0 : 24), section });
      }
      // Cache actual text-line geometry, not full column rectangles. No DOM walks in the draw loop.
      const walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT);
      const range = document.createRange();
      let node: Node | null;
      while ((node = walker.nextNode())) {
        if (!node.textContent?.trim() || node.parentElement?.closest('svg, script, [aria-hidden="true"]')) continue;
        range.selectNodeContents(node);
        const moving = node.parentElement?.closest('[data-reveal]');
        for (const rect of range.getClientRects()) {
          if (!rect.width || !rect.height) continue;
          boxes.push({ x: rect.left - 12, y: rect.top + scroll - (moving ? 55 : 9), width: rect.width + 24, height: rect.height + (moving ? 75 : 18), section: false });
        }
      }
      step = small.matches ? 12 : 8;
      const length = Math.max(main.scrollHeight, document.documentElement.scrollHeight) + padding;
      points = Array.from({ length: Math.ceil((length + padding) / step) + 1 }, (_, i) => threadPoint(i * step - padding, width, small.matches));
      settling = false; dirty = true; makeMask(scroll); sync();
    };

    const queueMeasure = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => { cancelAnimationFrame(frame); frame = requestAnimationFrame(measure); }, 120);
    };
    const layoutChanged = () => {
      // Avoid using old text masks while an accordion, filter, or tab is changing layout.
      settling = true; dark = false; sync(); queueMeasure();
    };
    const scroll = () => {
      dirty = true;
      if (!running && !settling && !blocked && !preference.matches && !document.hidden) { makeMask(window.scrollY); sync(); }
    };
    const visibility = () => { if (!document.hidden) { dirty = true; makeMask(window.scrollY); } sync(); };
    const preferenceChanged = () => { measure(); sync(); };
    const dialogs = new MutationObserver(() => {
      blocked = !!document.querySelector('dialog[open]');
      sync(); layoutChanged();
    });
    dialogs.observe(document.body, { subtree: true, attributes: true, attributeFilter: ['open'] });
    const resize = new ResizeObserver(layoutChanged);
    resize.observe(main);
    const content = new MutationObserver(layoutChanged);
    content.observe(main, { subtree: true, childList: true, characterData: true });
    window.addEventListener('resize', layoutChanged, { passive: true });
    window.addEventListener('scroll', scroll, { passive: true });
    document.addEventListener('visibilitychange', visibility);
    main.addEventListener('load', queueMeasure, true);
    preference.addEventListener('change', preferenceChanged);
    small.addEventListener('change', preferenceChanged);
    document.fonts.ready.then(() => { if (alive) queueMeasure(); });
    rescan.current = () => {
      surface.dataset.active = 'false'; clear();
      // The clock persists, while route geometry is rebuilt after the new content commits.
      boxes = []; settling = true; dark = false; sync(); queueMeasure();
    };
    measure();
    return () => {
      alive = false; rescan.current = null;
      gsap.ticker.remove(draw); resize.disconnect(); dialogs.disconnect(); content.disconnect();
      cancelAnimationFrame(frame); window.clearTimeout(timer);
      window.removeEventListener('resize', layoutChanged); window.removeEventListener('scroll', scroll);
      document.removeEventListener('visibilitychange', visibility); main.removeEventListener('load', queueMeasure, true);
      preference.removeEventListener('change', preferenceChanged); small.removeEventListener('change', preferenceChanged);
      clear();
    };
  }, []);

  useEffect(() => { rescan.current?.(); }, [path]);

  return <canvas ref={canvas} className="crimson-thread" aria-hidden="true" role="presentation" />;
}
