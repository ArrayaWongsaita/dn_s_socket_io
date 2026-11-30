import { roleColour, SketchArrow, SketchLine, SketchRect } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

function Label(props: { x: number; y: number; children: string; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number }) {
  const { x, y, children, size = 18, fill = INK, anchor = 'middle', weight } = props;
  return (
    <text x={x} y={y} fontSize={size} fill={fill} textAnchor={anchor} dominantBaseline="middle" fontWeight={weight}>
      {children}
    </text>
  );
}

// กระดานประกาศ: server ตรงกลางถือประกาศ { text, version } และสองแท็บ
// highlight 'post' = แท็บ A ส่งประกาศใหม่, 'blocked' = server ส่งหาแท็บ B เองไม่ได้
export function Board({ highlight }: { highlight?: 'post' | 'blocked' }) {
  const server = roleColour('primary');
  const tab = roleColour('secondary');
  const danger = roleColour('danger');
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="กระดานประกาศ">
      <SketchRect seedKey="p1/board/server" x={140} y={20} w={180} h={110} rounded stroke={server} strokeWidth={2} />
      <Label x={230} y={46} weight={600}>server</Label>
      <SketchRect seedKey="p1/board/notice" x={160} y={68} w={140} h={44} rounded stroke={roleColour('accent')} fill={roleColour('accent')} />
      <Label x={230} y={90} size={16}>{'{ text, version }'}</Label>
      <SketchRect seedKey="p1/board/tabA" x={20} y={230} w={140} h={70} rounded stroke={tab} strokeWidth={highlight === 'post' ? 2.6 : 1.6} fill={highlight === 'post' ? tab : undefined} />
      <Label x={90} y={265}>แท็บ A</Label>
      <SketchRect seedKey="p1/board/tabB" x={300} y={230} w={140} h={70} rounded stroke={tab} />
      <Label x={370} y={265}>แท็บ B</Label>
      {highlight === 'post' || highlight === 'blocked' ? (
        <>
          <SketchArrow seedKey="p1/board/post" x1={100} y1={225} x2={175} y2={136} stroke={INK} strokeWidth={2} />
          <Label x={84} y={178}>POST</Label>
        </>
      ) : null}
      {highlight === 'blocked' ? (
        <>
          <SketchArrow seedKey="p1/board/push" x1={285} y1={136} x2={360} y2={225} stroke={danger} strokeWidth={2} dashed />
          <SketchLine seedKey="p1/board/x1" x1={310} y1={168} x2={336} y2={194} stroke={danger} strokeWidth={3} />
          <SketchLine seedKey="p1/board/x2" x1={336} y1={168} x2={310} y2={194} stroke={danger} strokeWidth={3} />
        </>
      ) : null}
    </svg>
  );
}

// คู่ถาม-ตอบ: browser ซ้าย server ขวา request ไปด้านบน response กลับด้านล่าง
export function AskAnswer(props: {
  focus?: 'request' | 'response' | 'done';
  request?: string;
  response?: string;
  requestNote?: string;
  responseNote?: string;
  broken?: boolean;
  serverNote?: string;
}) {
  const { focus, request = 'GET /lesson01/notice', response = '{ text, version }', requestNote, responseNote, broken, serverNote } = props;
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const reqColour = broken ? roleColour('danger') : focus === 'request' ? roleColour('accent') : INK;
  const resColour = focus === 'response' ? roleColour('accent') : INK;
  const faded = focus === 'done' ? 0.35 : 1;
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="browser ถาม server ตอบ">
      <SketchRect seedKey="p1/ask/browser" x={14} y={60} w={120} h={190} rounded stroke={browser} strokeWidth={1.8} />
      <Label x={74} y={155} weight={600}>browser</Label>
      <SketchRect seedKey="p1/ask/server" x={326} y={60} w={120} h={190} rounded stroke={server} strokeWidth={1.8} fill={serverNote ? roleColour('danger') : undefined} />
      <Label x={386} y={serverNote ? 135 : 155} weight={600}>server</Label>
      {serverNote ? <Label x={386} y={168} size={18} fill={roleColour('danger')}>{serverNote}</Label> : null}
      <g opacity={faded}>
        <SketchArrow seedKey="p1/ask/req" x1={140} y1={115} x2={320} y2={115} stroke={reqColour} strokeWidth={focus === 'request' || broken ? 3 : 1.8} />
        <Label x={230} y={92} size={16} fill={reqColour}>{request}</Label>
        {requestNote ? <Label x={230} y={140} size={16} fill={broken ? roleColour('danger') : MUTED}>{requestNote}</Label> : null}
        <SketchArrow seedKey="p1/ask/res" x1={320} y1={200} x2={140} y2={200} stroke={resColour} strokeWidth={focus === 'response' ? 3 : 1.8} />
        <Label x={230} y={224} size={16} fill={resColour}>{response}</Label>
        {responseNote ? <Label x={230} y={176} size={16} fill={MUTED}>{responseNote}</Label> : null}
      </g>
      {focus === 'done' ? <Label x={230} y={290} size={20} weight={600} fill={roleColour('success')}>จบ: ไม่มีอะไรตามมาอีก</Label> : null}
    </svg>
  );
}

// เส้นเวลา polling: ขีดถามเท่าๆ กัน คำตอบใต้ขีด
//   mode 'answers' (เดิม/ใหม่!), 'changed' (true/false), 'ticks' (เน้นจังหวะ), 'stop', 'double', 'wait'
export function Timeline(props: { mode?: 'answers' | 'changed' | 'ticks' | 'stop' | 'double' | 'wait'; count?: number; newAt?: number; caption?: string }) {
  const { mode = 'answers', count = 6, newAt = 3, caption } = props;
  const left = 40;
  const right = 396;
  const lineY = 160;
  const gap = (right - left) / count;
  const xs = Array.from({ length: count }, (_, i) => left + gap * (i + 0.5));
  const tickColour = mode === 'ticks' ? roleColour('accent') : roleColour('primary');
  const showBelow = count <= 6;
  const stopAfter = 3;
  const eventX = xs[newAt - 1] !== undefined && xs[newAt] !== undefined ? xs[newAt - 1] + gap * 0.25 : xs[0];
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="เส้นเวลา polling">
      <SketchArrow seedKey="p1/time/axis" x1={20} y1={lineY} x2={444} y2={lineY} stroke={MUTED} strokeWidth={1.6} />
      <Label x={436} y={lineY + 26} size={16} fill={MUTED} anchor="end">เวลา</Label>
      {mode === 'wait' ? (
        <>
          <SketchRect seedKey="p1/time/wait" x={eventX} y={lineY - 34} w={xs[newAt] - eventX} h={68} stroke={roleColour('danger')} fill={roleColour('danger')} />
          <Label x={(eventX + xs[newAt]) / 2} y={lineY - 52} size={16} fill={roleColour('danger')}>รอ</Label>
          <SketchLine seedKey="p1/time/event" x1={eventX} y1={lineY - 80} x2={eventX} y2={lineY + 34} stroke={roleColour('danger')} strokeWidth={2.4} />
          <Label x={eventX} y={lineY - 96} size={16} fill={roleColour('danger')}>ประกาศใหม่</Label>
        </>
      ) : null}
      {xs.map((x, i) => {
        const gone = mode === 'stop' && i >= stopAfter;
        const isNew = i + 1 === newAt + (mode === 'wait' ? 1 : 0);
        const below = mode === 'changed' ? (i === 0 || isNew ? 'true' : 'false') : isNew ? 'ใหม่!' : 'เดิม';
        const belowColour = below === 'ใหม่!' || below === 'true' ? roleColour('success') : MUTED;
        return (
          <g key={i} opacity={gone ? 0.15 : 1}>
            <SketchLine seedKey={`p1/time/tick/${i}`} x1={x} y1={lineY - 22} x2={x} y2={lineY + 22} stroke={tickColour} strokeWidth={mode === 'ticks' ? 3 : 2} />
            {mode === 'double' ? <SketchLine seedKey={`p1/time/tick2/${i}`} x1={x + 14} y1={lineY - 22} x2={x + 14} y2={lineY + 22} stroke={roleColour('danger')} strokeWidth={2} /> : null}
            {mode !== 'wait' && count <= 8 ? <Label x={x} y={lineY - 40} size={16}>?</Label> : null}
            {showBelow && !gone ? (
              <Label x={x} y={lineY + 44} size={16} fill={belowColour} weight={below === 'ใหม่!' || below === 'true' ? 600 : undefined}>
                {below}
              </Label>
            ) : null}
          </g>
        );
      })}
      {mode === 'stop' ? (
        <>
          <SketchLine seedKey="p1/time/stop" x1={xs[stopAfter - 1] + gap / 2} y1={lineY - 70} x2={xs[stopAfter - 1] + gap / 2} y2={lineY + 70} stroke={roleColour('danger')} strokeWidth={2.6} />
          <Label x={xs[stopAfter - 1] + gap / 2} y={lineY - 86} size={18} fill={roleColour('danger')} weight={600}>stop()</Label>
        </>
      ) : null}
      {mode === 'ticks' ? <Label x={(xs[0] + xs[1]) / 2} y={lineY + 84} size={16} fill={roleColour('accent')}>ทุก N ms</Label> : null}
      {mode === 'ticks' ? <SketchLine seedKey="p1/time/gap" x1={xs[0]} y1={lineY + 66} x2={xs[1]} y2={lineY + 66} stroke={roleColour('accent')} strokeWidth={2} /> : null}
      {mode === 'double' ? <Label x={230} y={lineY + 90} size={16} fill={roleColour('danger')}>interval ที่สองที่ไม่มีใครหยุด</Label> : null}
      {caption ? <Label x={230} y={300} size={18} weight={600}>{caption}</Label> : null}
    </svg>
  );
}

// สะพานไปบท 02: HTTP (ถามแล้วจบ) กับ WebSocket (สายเปิดค้าง ส่งได้ทั้งสองทาง)
export function Bridge() {
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="HTTP เทียบกับ WebSocket">
      <Label x={230} y={30} size={18} weight={600}>HTTP: ถามแล้วจบ</Label>
      <SketchRect seedKey="p1/bridge/b1" x={20} y={52} w={100} h={60} rounded stroke={roleColour('secondary')} />
      <Label x={70} y={82} size={16}>browser</Label>
      <SketchRect seedKey="p1/bridge/s1" x={340} y={52} w={100} h={60} rounded stroke={roleColour('primary')} />
      <Label x={390} y={82} size={16}>server</Label>
      <SketchArrow seedKey="p1/bridge/a1" x1={126} y1={70} x2={334} y2={70} stroke={INK} strokeWidth={1.6} />
      <SketchArrow seedKey="p1/bridge/a2" x1={334} y1={96} x2={126} y2={96} stroke={INK} strokeWidth={1.6} />
      <Label x={230} y={186} size={18} weight={600} fill={roleColour('success')}>WebSocket: สายเปิดค้าง (บท 02)</Label>
      <SketchRect seedKey="p1/bridge/b2" x={20} y={210} w={100} h={60} rounded stroke={roleColour('secondary')} />
      <Label x={70} y={240} size={16}>browser</Label>
      <SketchRect seedKey="p1/bridge/s2" x={340} y={210} w={100} h={60} rounded stroke={roleColour('primary')} />
      <Label x={390} y={240} size={16}>server</Label>
      <SketchRect seedKey="p1/bridge/pipe" x={126} y={226} w={208} h={28} stroke={roleColour('success')} strokeWidth={2.4} fill={roleColour('success')} />
      <SketchArrow seedKey="p1/bridge/push" x1={300} y1={290} x2={150} y2={290} stroke={roleColour('success')} strokeWidth={2.2} />
      <Label x={225} y={312} size={16} fill={roleColour('success')}>server ส่งเองได้</Label>
    </svg>
  );
}
