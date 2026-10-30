import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';
import { Contact } from '@/components/sections/contact';
export const metadata: Metadata = pageMetadata('/contact/', 'Let’s build something real', 'Get in touch with Ivan George about ideas, engineering, ventures, and collaboration.');
export default function ContactPage() { return <Contact standalone />; }
