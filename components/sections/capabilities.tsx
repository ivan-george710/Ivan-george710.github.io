'use client';
import { useState } from 'react';
import { skills } from '@/data/portfolio';
import { SectionTitle } from '@/components/ui';

export function Capabilities() {
  const [selected, setSelected] = useState(0);
  return <section className="section shell capabilities"><SectionTitle number="07" eyebrow="TOOLS FOLLOW THE PROBLEM" title={<>A connected<br />set of capabilities<span className="red">.</span></>} /><div className="capability-layout"><div className="capability-selectors" role="tablist" aria-label="Capability categories" aria-orientation="vertical">{skills.map((skill, i) => <button key={skill.title} id={`skill-tab-${i}`} role="tab" aria-controls={`skill-panel-${i}`} aria-selected={i === selected} tabIndex={i === selected ? 0 : -1} onClick={() => setSelected(i)} onKeyDown={e => { if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) { e.preventDefault(); const next = e.key === 'Home' ? 0 : e.key === 'End' ? skills.length - 1 : (selected + (e.key === 'ArrowDown' ? 1 : -1) + skills.length) % skills.length; setSelected(next); document.getElementById(`skill-tab-${next}`)?.focus(); } }}><span>0{i + 1}</span>{skill.title}<span>↗</span></button>)}</div><div>{skills.map((group, groupIndex) => <div key={group.title} className="capability-panel" role="tabpanel" id={`skill-panel-${groupIndex}`} aria-labelledby={`skill-tab-${groupIndex}`} hidden={selected !== groupIndex} tabIndex={0}><span className="eyebrow red">IN PRACTICE / 0{groupIndex + 1}</span><div className="skill-tags">{group.items.map((skill, i) => <span key={skill} style={{ animationDelay: `${i * 35}ms` }}>{skill}</span>)}</div><p>A working toolkit, shaped by the projects.<br />Always room to learn more.</p></div>)}</div></div></section>;
}
