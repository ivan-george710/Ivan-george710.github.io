import { ImageResponse } from 'next/og';

export const dynamic = 'force-static';

export function GET() {
  return new ImageResponse(
    <div style={{ height: '100%', width: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: '#f3f0e8', padding: '64px', color: '#252a26', fontFamily: 'serif' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 26 }}><span>Ivan George.</span><span>Founder · Engineer · Builder</span></div>
      <div style={{ display: 'flex', flexDirection: 'column', fontSize: 112, lineHeight: 1.02, letterSpacing: -3 }}><span>Ideas become</span><span style={{ color: '#315845', fontStyle: 'italic' }}>things that work.</span></div>
      <div style={{ display: 'flex', fontSize: 24 }}>Products, ventures, and the systems behind them.</div>
    </div>,
    { width: 1200, height: 630 },
  );
}
