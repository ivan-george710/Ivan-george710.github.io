import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';
import { Leadership } from '@/components/sections/leadership';
import { Contact } from '@/components/sections/contact';
export const metadata: Metadata = pageMetadata('/leadership/', 'Community & leadership', 'Ivan George’s journey from member to board member and Co-Secretary at HackClub VIT Chennai.');
export default function LeadershipPage() { return <><div className="page-intro shell compact"><span className="eyebrow red">LEADERSHIP / HACKCLUB VIT CHENNAI</span><h1>Build the room.<br />Then build together<span className="red">.</span></h1></div><Leadership full /><Contact /></>; }
