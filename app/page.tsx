import Link from 'next/link';
import { projects } from '@/data/portfolio';
import { Personal } from '@/components/sections/personal';
import { Hero } from '@/components/sections/hero';
import { Ventures } from '@/components/sections/ventures';
import { Engineering } from '@/components/sections/engineering';
import { Leadership } from '@/components/sections/leadership';
import { Contact } from '@/components/sections/contact';

export default function Home() {
  return <><Hero /><Engineering /><Ventures /><Leadership />
    <div className="shell further-work">
      {projects.slice(3).map(project => <Link key={project.slug} href={`/projects/${project.slug}`}>{project.title} ↗</Link>)}
      <Link href="/about#experience">GNX · AI internship ↗</Link>
    </div>
    <Personal /><Contact /></>;
}
