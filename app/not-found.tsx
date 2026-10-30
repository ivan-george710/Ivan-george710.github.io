import { Action } from '@/components/ui';
export default function NotFound() { return <div className="page-intro shell error-page"><span className="eyebrow red">404 / A DIFFERENT DIRECTION</span><h1>No work<br />at this address<span className="red">.</span></h1><p>That page may have moved. The rest of the story is right here.</p><Action href="/" primary>Back to the beginning</Action></div>; }
