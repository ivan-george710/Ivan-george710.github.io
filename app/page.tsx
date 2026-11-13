import { Hero } from '@/components/sections/hero';
import { Ventures } from '@/components/sections/ventures';
import { Engineering } from '@/components/sections/engineering';
import { Leadership } from '@/components/sections/leadership';
import { Experience } from '@/components/sections/experience';
import { Academics } from '@/components/sections/academics';
import { Capabilities } from '@/components/sections/capabilities';
import { Personal } from '@/components/sections/personal';
import { Contact } from '@/components/sections/contact';

export default function Home() {
  return <><Hero /><Ventures /><Engineering /><Leadership /><Experience /><Academics /><Capabilities /><Personal /><Contact /></>;
}
