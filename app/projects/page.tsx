import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';
import { Engineering } from '@/components/sections/engineering';
import { Contact } from '@/components/sections/contact';
export const metadata: Metadata = pageMetadata('/projects/', 'Selected engineering', 'Explore MedRAG, Cadence PII Guard, PromptShield, Orvio, and AI Interview Assistant.');
export default function Projects() { return <><Engineering full /><Contact /></>; }
