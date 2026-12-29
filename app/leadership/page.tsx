import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';
import { Ventures } from '@/components/sections/ventures';
import { Leadership } from '@/components/sections/leadership';
import { Contact } from '@/components/sections/contact';
export const metadata: Metadata = pageMetadata('/leadership/', 'Ventures & leadership', 'Ivan George’s journey from member to board member at HackClub VIT Chennai.');
export default function LeadershipPage() { return <><Ventures standalone /><Leadership full /><Contact /></>; }
