import { roleColour, SketchArrow, SketchLine, SketchPath, SketchRect } from '../components';

export function BroadcastNotice({ mode = 'overview' }: { mode?: 'overview' | 'trace' | 'mistake' }) {
  const trace = mode === 'trace';
  const mistake = mode === 'mistake';
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const message = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  const gateway = mistake ? danger : server;
  const arrowWidth = trace ? 3 : 2;
  const caption = mistake
    ? 'แท็บ A ส่ง shout เข้า gateway แต่ this.server ไม่มี broadcast'
    : 'แท็บ A ส่ง shout เข้า gateway แล้วแท็บ B เป็นแท็บเดียวที่ได้รับ shout:notice';

  return (
    <svg viewBox="0 0 460 302" className="rs-figure" role="img" aria-label={caption}>
      <SketchRect seedKey="p35/server" x={138} y={22} w={184} h={72} rounded stroke={gateway} strokeWidth={mistake ? 3 : 2} fill={mistake ? danger : undefined} />
      <text x={230} y={48} textAnchor="middle" fontSize={22} fontWeight={600}>{mistake ? 'this.server' : 'server'}</text>
      <text x={230} y={77} textAnchor="middle" fontSize={17}>{mistake ? 'ไม่มี broadcast' : '/lesson35'}</text>

      <SketchArrow seedKey="p35/shout" x1={104} y1={195} x2={180} y2={101} stroke={message} strokeWidth={arrowWidth} />
      {mode !== 'overview' && <text x={95} y={139} textAnchor="middle" fontSize={18} fontWeight={600}>shout</text>}

      {mistake ? (
        <g>
          <SketchLine seedKey="p35/stop-path" x1={283} y1={103} x2={309} y2={138} stroke={danger} strokeWidth={2} dashed />
          <SketchLine seedKey="p35/stop-a" x1={303} y1={138} x2={319} y2={154} stroke={danger} strokeWidth={3} />
          <SketchLine seedKey="p35/stop-b" x1={319} y1={138} x2={303} y2={154} stroke={danger} strokeWidth={3} />
        </g>
      ) : (
        <SketchArrow seedKey="p35/notice" x1={280} y1={101} x2={354} y2={195} stroke={message} strokeWidth={arrowWidth} />
      )}
      {trace && <text x={329} y={125} textAnchor="start" fontSize={18} fontWeight={600}>shout:notice</text>}

      <SketchRect seedKey="p35/tab-a" x={21} y={203} w={172} h={63} rounded stroke={browser} strokeWidth={2} />
      <g transform="translate(34 221)">
        <SketchPath seedKey="p35/megaphone" d="M 0 8 H 8 L 23 1 V 23 L 8 16 H 0 Z M 6 16 L 9 24 H 14 L 11 18" stroke={browser} strokeWidth={2} fill={browser} />
      </g>
      <text x={103} y={235} dominantBaseline="middle" textAnchor="middle" fontSize={22} fontWeight={600}>แท็บ A</text>
      {!mistake && (
        <g transform="translate(153 220)">
          <SketchPath seedKey="p35/ear" d="M 0 12 C 0 -1 24 -3 24 11 C 24 20 16 19 16 26 C 16 34 6 32 6 26 M 6 12 C 6 5 17 4 17 11 C 17 16 10 14 10 20" stroke={browser} strokeWidth={2} />
          <SketchLine seedKey="p35/mute" x1={-3} y1={28} x2={28} y2={0} stroke={danger} strokeWidth={3.5} />
        </g>
      )}
      <text x={107} y={287} textAnchor="middle" fontSize={17}>คนส่ง</text>

      <SketchRect seedKey="p35/tab-b" x={287} y={203} w={151} h={63} rounded stroke={browser} strokeWidth={2} fill={trace ? success : undefined} />
      <text x={362} y={235} dominantBaseline="middle" textAnchor="middle" fontSize={22} fontWeight={600}>แท็บ B</text>
      {trace && <text x={362} y={287} textAnchor="middle" fontSize={17}>ผู้รับแจ้งเตือน</text>}
    </svg>
  );
}
