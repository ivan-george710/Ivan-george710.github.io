'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Maximize2 } from 'lucide-react';

const views = ['Assistant', 'Architecture', 'Evaluation'];
const descriptions = [
  'Policy assistant with evidence from approved fictional documents',
  'Document admission and retrieval architecture',
  'Evaluation dashboard comparing retrieval methods',
];

export function MedragExhibit() {
  const [active, setActive] = useState(0);
  return <div className="exhibit night">
    <div className="view-switch" role="group" aria-label="MedRAG screenshots">
      {views.map((view, index) => <button key={view} aria-pressed={index === active} onClick={() => setActive(index)}>{view}</button>)}
    </div>
    <div className="screens">
      {views.map((view, index) => {
        const path = `/images/work/medrag-${view.toLowerCase()}.webp`;
        const current = active === index;
        return <a key={view} href={path} target="_blank" rel="noreferrer" data-layer={(index - active + views.length) % views.length}
          aria-hidden={!current} tabIndex={current ? 0 : -1} aria-label={`Open full-size ${view} screenshot in a new tab`}>
          <Image fetchPriority={current ? "auto" : "low"} src={path} alt={descriptions[index]} width={1440} height={900} />
          <Maximize2 size={32} aria-hidden />
        </a>;
      })}
    </div>
    <p aria-live="polite">{descriptions[active]}</p>
    <div className="comparison">
      <div><h3>Historical Hit@3</h3><p>Dense retrieval remains the default. On the harder challenge set all four methods tied at 78.6%.</p></div>
      <div>{[['Dense · default', '92.9%'], ['Hybrid + reranking · experimental', '97.6%']].map(([name, score]) =>
        <div className="reading" key={name}>{name}<strong>{score}</strong><i style={{ width: score }} /></div>)}</div>
    </div>
  </div>;
}

export function ArcScreens() {
  return <div className="arc-screens">{['train','eat','recover'].map(screen =>
    <a href={`/images/work/arc-${screen}.webp`} key={screen}>
      <Image src={`/images/work/arc-${screen}.webp`} width={360} height={779} alt={`ARC ${screen} screen, open full size`} />
    </a>)}</div>;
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
    <div aria-live="polite"><div key={step}><strong>{stages[step][1]}</strong><p>{stages[step][2]}</p></div></div>
  </div>;
}
