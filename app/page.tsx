import { Personal } from '@/components/sections/personal';
import { Hero } from '@/components/sections/hero';
import { Ventures } from '@/components/sections/ventures';
import { Engineering } from '@/components/sections/engineering';
import { Leadership } from '@/components/sections/leadership';
import { Contact } from '@/components/sections/contact';

export default function Home() {
  return <><Hero /><Engineering /><Ventures /><Leadership /><Personal /><Contact /></>;
}
