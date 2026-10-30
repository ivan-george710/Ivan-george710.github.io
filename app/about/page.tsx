import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';
import { Story } from '@/components/sections/story';
import { Personal } from '@/components/sections/personal';
import { Experience } from '@/components/sections/experience';
import { Academics } from '@/components/sections/academics';
import { Capabilities } from '@/components/sections/capabilities';
import { Contact } from '@/components/sections/contact';
export const metadata: Metadata = pageMetadata('/about/', 'About', 'The person behind the work: Ivan George, founder, engineer, HackClub board member, and VIT Chennai Computer Science undergraduate.');
export default function About() { return <><div className="page-intro shell"><span className="eyebrow red">THE PERSON / THE PERSPECTIVE</span><h1>Curiosity.<br />With follow-through<span className="red">.</span></h1><p>I’m Ivan. A Computer Science undergraduate at VIT Chennai, a co-founder of ARC, and someone who wants to understand what it takes to build things that work.</p></div><Personal /><Story /><Experience /><Academics /><Capabilities /><Contact /></>; }
