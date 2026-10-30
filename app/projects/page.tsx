import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';
import { Engineering } from '@/components/sections/engineering';
import { Contact } from '@/components/sections/contact';
export const metadata: Metadata = pageMetadata('/projects/', 'Selected engineering', 'Explore PII Privacy Engine, PromptShield, Orvio, and AI Interview Assistant.');
export default function Projects() { return <><div className="page-intro shell compact"><span className="eyebrow red">IDEAS / SYSTEMS / IMPLEMENTATION</span><h1>The workbench<span className="red">.</span></h1><p>Software and intelligent systems, approached from the problem outward. A selection of what I’ve been building and exploring.</p></div><Engineering full /><Contact /></>; }
