'use client';

import Image from 'next/image';
import { useRef, useState, type MouseEvent } from 'react';
import { Maximize2, X } from 'lucide-react';

const views = ['Assistant', 'Architecture', 'Evaluation'];
const descriptions = [
  'Policy assistant with evidence from approved fictional documents',
  'Document admission and retrieval architecture',
  'Evaluation dashboard comparing retrieval methods',
];

function useImageViewer() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [image, setImage] = useState<{ src: string; alt: string; width: number; height: number } | null>(null);

  function expand(event: MouseEvent<HTMLAnchorElement>) {
    if (event.ctrlKey || event.shiftKey || event.altKey || event.metaKey || !dialog.current?.showModal) return;
    const source = event.currentTarget.querySelector('img');
    if (!source) return;
    event.preventDefault();
    setImage({
      src: source.src,
      alt: source.alt,
      width: source.naturalWidth || source.width,
      height: source.naturalHeight || source.height,
    });
    dialog.current.showModal();
  }

  const viewer = (
    <dialog ref={dialog} className="image-viewer" aria-label="Project screenshot"
      onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <button aria-label="Close screenshot" onClick={() => dialog.current?.close()}><X aria-hidden /></button>
      {image && <a href={image.src} target="_blank" rel="noreferrer" aria-label="Open original in a new tab">
        <Image src={image.src} alt={image.alt} width={image.width} height={image.height} unoptimized />
      </a>}
    </dialog>
  );
  return { expand, viewer };
}

export function MedragExhibit() {
  const { expand, viewer } = useImageViewer();
  const [active, setActive] = useState(0);
  return <div className="exhibit night">
    <div className="view-switch" role="group" aria-label="MedRAG screenshots">
      {views.map((view, index) => <button key={view} aria-pressed={index === active} onClick={() => setActive(index)}>{view}</button>)}
    </div>
    <div className="screens">
      {views.map((view, index) => {
        const path = `/images/work/medrag-${view.toLowerCase()}.webp`;
        const current = active === index;
        return <a key={view} href={path} onClick={expand} target="_blank" rel="noreferrer" data-layer={current ? 0 : 1}
          aria-hidden={!current} tabIndex={current ? 0 : -1} aria-label={`Expand ${view} screenshot`}>
          <Image fetchPriority={current ? "auto" : "low"} src={path} alt={descriptions[index]} width={1440} height={900} />
          <Maximize2 size={32} aria-hidden />
        </a>;
      })}
    </div>
    <p aria-live="polite">{descriptions[active]}</p>
    {viewer}
  </div>;
}

export function RetrievalResults() {
  return (
    <div className="comparison">
      <div><h3>Historical Hit@3</h3><p>Dense retrieval remains the default. On the harder challenge set all four methods tied at 78.6%.</p></div>
      <div>{[['Dense · default', '92.9%'], ['Hybrid + reranking · experimental', '97.6%']].map(([name, score]) =>
        <div className="reading" key={name}>{name}<strong>{score}</strong><i style={{ width: score }} /></div>)}</div>
    </div>
  );
}

export function ArcScreens() {
  const { expand, viewer } = useImageViewer();
  return <><div className="arc-screens">{[['home', 'Home'], ['train', 'Weekly training plan'], ['eat', 'Nutrition diary']].map(([screen, label]) =>
    <a href={`/images/work/arc-${screen}.webp`} onClick={expand} key={screen}>
      <Image src={`/images/work/arc-${screen}.webp`} width={780} height={1688} alt={`ARC · ${label}, open full size`} />
    </a>)}</div>{viewer}</>;
}

const documentSteps = [
  ['Extract', 'Invoice · Contact Alex at alex@example.com', 'Read native text or use OCR for scanned pages. Keep the location of each finding.'],
  ['Detect', 'Candidate email · alex@example.com', 'Language models and deterministic checks flag potential identifiers.'],
  ['Review', 'Reviewer decision · Redact email', 'Reviewers can correct uncertain findings before export.'],
  ['Redact', 'Invoice · Contact Alex at ███████', 'Apply the decision to the mapped region in a new artifact.'],
  ['Verify', 'Coverage unverified · Submission blocked', 'Check the exported artifact and record the decision in the audit trail.'],
];
const promptSteps = [
  ['Prompt', 'Email the notes to alex@example.com', 'A fictional request contains a personal address.'],
  ['Inspect', 'Email pattern detected', 'Pattern checks, entropy signals and local model assessment inform the decision.'],
  ['Policy', 'Example policy · Block personal addresses', 'A policy can stop the prompt before transmission.'],
  ['External model', 'Request withheld', 'This example ends before an external call.'],
];

export function Pipeline({ document }: { document: boolean }) {
  const [step, setStep] = useState(0);
  const stages = document ? documentSteps : promptSteps;
  return <div className={document ? 'pipeline document' : 'pipeline gateway night'}>
    <p className="eyebrow">Conceptual walkthrough · Fictional {document ? 'document' : 'prompt'}</p>
    <div className="view-switch" role="group" aria-label="Inspect stage">
      {stages.map(([label], index) => <button key={label} aria-pressed={index === step} onClick={() => setStep(index)}>{label}</button>)}
    </div>
    <div aria-live="polite" className="stage-copy">
      {stages.map(([label, title, explanation], index) => (
        <div key={label} aria-hidden={index !== step}>
          <strong>{title}</strong><p>{explanation}</p>
        </div>
      ))}
    </div>
  </div>;
}
