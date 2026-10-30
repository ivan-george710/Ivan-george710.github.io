import { Activity, ArrowUpRight, Dumbbell, Fingerprint, Layers, ShieldCheck } from 'lucide-react';
import type { Work } from '@/data/portfolio';

export function WorkVisual({ kind, large = false }: { kind: Work['kind']; large?: boolean }) {
  return <div role="img" className={`work-visual visual-${kind} ${large ? 'visual-large' : ''}`} aria-label={`${kind === 'arc' ? 'ARC fitness product' : kind === 'carbon' ? 'CarbonCTRL energy monitoring' : 'Engineering system'} conceptual illustration`}>
    <div className="visual-orbit orbit-one" /><div className="visual-orbit orbit-two" />
    {kind === 'arc' ? <>
      <div className="arc-word" aria-hidden>arc<span>®</span></div>
      <div className="fitness-interface"><div className="interface-top"><span>arc / TODAY</span><Activity size={16} /></div><div className="interface-greeting">Your pace.<br /><strong>Your progress.</strong></div><div className="fitness-ring"><svg viewBox="0 0 120 120" aria-hidden><circle cx="60" cy="60" r="49" /><circle cx="60" cy="60" r="49" className="ring-fill" /></svg><Dumbbell size={25} /></div><div className="interface-plan"><span>YOUR TRAINING</span><strong>Adapt. Build. Repeat.</strong><ArrowUpRight size={20} /></div><div className="interface-tabs"><span>Train</span><span>Fuel</span><span>Recover</span></div></div>
      <div className="floating-glass"><span className="status-dot" /><span>One connected journey.</span><Activity size={17} /></div>
    </> : kind === 'carbon' ? <>
      <div className="carbon-interface"><div className="interface-top"><span>CARBONCTRL / INTELLIGENCE</span><Activity size={17} /></div><div className="energy-title">See the energy.<br /><strong>Find the opportunity.</strong></div><svg className="energy-chart" viewBox="0 0 500 150" fill="none" aria-hidden><path d="M0 125H500M0 75H500M0 25H500" stroke="white" strokeOpacity=".08" /><path d="M0 130L25 125L45 138L65 90L85 100L105 70L125 100L150 80L175 90L195 45L220 75L245 32L265 55L290 16L315 42L340 26L365 40L390 15L415 30L445 10L470 25L500 5" stroke="#ff2d16" strokeWidth="2.5" /><path d="M0 140L55 132L100 135L160 122L215 127L275 100L325 108L380 90L440 95L500 75" stroke="white" strokeWidth="1" strokeOpacity=".45" strokeDasharray="4 6" /></svg><div className="carbon-nodes"><span>MONITOR</span><span>UNDERSTAND</span><span>ACT</span></div></div>
    </> : <div className="system-visual"><div className="system-symbol">{kind === 'security' ? <Fingerprint size={80} strokeWidth={.75} /> : kind === 'structure' ? <Activity size={80} strokeWidth={.75} /> : kind === 'events' ? <Layers size={80} strokeWidth={.75} /> : <ShieldCheck size={80} strokeWidth={.75} />}</div><span className="eyebrow">{kind === 'security' ? 'INSPECT → ASSESS → PROTECT' : kind === 'events' ? 'CREATE → APPROVE → CONNECT' : kind === 'structure' ? 'SENSE → PROCESS → UNDERSTAND' : 'PRACTICE → REFLECT → IMPROVE'}</span><div className="system-line" /></div>}
    <span className="visual-caption">CONCEPTUAL {kind === 'arc' || kind === 'carbon' ? 'PRODUCT STUDY' : 'SYSTEM ILLUSTRATION'}</span>
  </div>;
}
