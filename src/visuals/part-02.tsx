import { roleColour, SketchArrow, SketchLine, SketchRect } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

function Label(props: { x: number; y: number; children: string; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number; opacity?: number }) {
  const { x, y, children, size = 18, fill = INK, anchor = 'middle', weight, opacity } = props;
  return (
    <text x={x} y={y} fontSize={size} fill={fill} textAnchor={anchor} dominantBaseline="middle" fontWeight={weight} opacity={opacity}>
      {children}
    </text>
  );
}

// browser ซ้าย server ขวา (ใช้ร่วมกันทุกภาพของบทนี้)
function Ends({ seed }: { seed: string }) {
  return (
    <>
      <SketchRect seedKey={`${seed}/browser`} x={12} y={40} w={96} h={250} rounded stroke={roleColour('secondary')} strokeWidth={1.8} />
      <Label x={60} y={165} size={17} weight={600}>browser</Label>
      <SketchRect seedKey={`${seed}/server`} x={352} y={40} w={96} h={250} rounded stroke={roleColour('primary')} strokeWidth={1.8} />
      <Label x={400} y={165} size={17} weight={600}>server</Label>
    </>
  );
}

// Handshake: request ขอ Upgrade → response 101 → สายเปิดค้าง
//   focus 'request' | 'response' | 'pipe' เน้นส่วนนั้น, 'early' = ส่งก่อนได้ 101 (ผิด)
export function Handshake({ focus }: { focus?: 'request' | 'response' | 'pipe' | 'early' }) {
  const accent = roleColour('accent');
  const success = roleColour('success');
  const danger = roleColour('danger');
  const req = focus === 'request' ? accent : INK;
  const res = focus === 'response' ? accent : INK;
  const dim = (on: boolean) => (focus && focus !== 'early' && !on ? 0.4 : 1);
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="handshake ของ WebSocket">
      <Ends seed="p2/hs" />
      <g opacity={dim(focus === 'request')}>
        <Label x={230} y={54} size={16} fill={req} weight={600}>GET /</Label>
        <SketchArrow seedKey="p2/hs/req" x1={114} y1={78} x2={346} y2={78} stroke={req} strokeWidth={focus === 'request' ? 3 : 1.8} />
        <Label x={230} y={102} size={16} fill={focus === 'request' ? accent : MUTED}>Upgrade: websocket</Label>
      </g>
      <g opacity={dim(focus === 'response')} display={focus === 'early' ? 'none' : undefined}>
        <Label x={230} y={140} size={16} fill={res} weight={600}>101 Switching Protocols</Label>
        <SketchArrow seedKey="p2/hs/res" x1={346} y1={164} x2={114} y2={164} stroke={res} strokeWidth={focus === 'response' ? 3 : 1.8} />
      </g>
      {focus === 'early' ? (
        <>
          <Label x={230} y={140} size={16} fill={MUTED}>(ยังไม่ได้ 101)</Label>
          <Label x={230} y={186} size={17} fill={danger} weight={600}>send()</Label>
          <SketchArrow seedKey="p2/hs/early" x1={114} y1={212} x2={346} y2={212} stroke={danger} strokeWidth={2.6} dashed />
          <SketchLine seedKey="p2/hs/x1" x1={218} y1={200} x2={242} y2={224} stroke={danger} strokeWidth={3} />
          <SketchLine seedKey="p2/hs/x2" x1={242} y1={200} x2={218} y2={224} stroke={danger} strokeWidth={3} />
          <Label x={230} y={250} size={16} fill={danger}>InvalidStateError</Label>
        </>
      ) : (
        <g opacity={dim(focus === 'pipe')}>
          <SketchRect seedKey="p2/hs/pipe" x={114} y={214} w={232} h={44} stroke={success} strokeWidth={focus === 'pipe' ? 3 : 2} fill={success} />
          <Label x={230} y={236} size={17} fill={success} weight={600}>สายเปิดค้าง</Label>
        </g>
      )}
    </svg>
  );
}

type Row = { dir: 'in' | 'out'; text: string; tone?: 'accent' | 'danger' | 'muted' };

const PIPE_ROWS: Record<string, { rows: Row[]; caption?: string; captionTone?: 'danger' | 'success' | 'accent' }> = {
  all: { rows: [{ dir: 'in', text: 'welcome' }, { dir: 'out', text: 'สวัสดี' }, { dir: 'in', text: 'echo: สวัสดี' }, { dir: 'in', text: 'tick 1' }] },
  echo: { rows: [{ dir: 'in', text: 'welcome', tone: 'muted' }, { dir: 'out', text: 'สวัสดี', tone: 'accent' }, { dir: 'in', text: 'echo: สวัสดี', tone: 'accent' }, { dir: 'in', text: 'tick 1', tone: 'muted' }] },
  send: { rows: [{ dir: 'in', text: 'welcome', tone: 'muted' }, { dir: 'out', text: 'สวัสดี', tone: 'accent' }, { dir: 'in', text: 'echo: สวัสดี', tone: 'muted' }, { dir: 'in', text: 'tick 1', tone: 'muted' }], caption: 'send()', captionTone: 'accent' },
  message: { rows: [{ dir: 'in', text: 'welcome', tone: 'accent' }, { dir: 'out', text: 'สวัสดี', tone: 'muted' }, { dir: 'in', text: 'echo: สวัสดี', tone: 'accent' }, { dir: 'in', text: 'tick 1', tone: 'accent' }], caption: 'event message ×3', captionTone: 'accent' },
  race: { rows: [{ dir: 'out', text: 'สวัสดี' }, { dir: 'in', text: 'tick 1', tone: 'danger' }, { dir: 'in', text: 'echo: สวัสดี', tone: 'muted' }], caption: 'ข้อความถัดไป = tick', captionTone: 'danger' },
  close: { rows: [{ dir: 'out', text: 'close: 1000 เลิกแล้ว' }, { dir: 'in', text: 'close: ตอบรับ' }], caption: 'event close' , captionTone: 'success' },
  closeAck: { rows: [{ dir: 'out', text: 'close: 1000 เลิกแล้ว', tone: 'muted' }, { dir: 'in', text: 'close: ตอบรับ', tone: 'accent' }], caption: 'event close', captionTone: 'success' },
  closeCode: { rows: [{ dir: 'out', text: 'close: 1000 เลิกแล้ว', tone: 'accent' }, { dir: 'in', text: 'close: ตอบรับ', tone: 'muted' }], caption: 'code + reason', captionTone: 'accent' },
  closeBroken: { rows: [{ dir: 'out', text: 'close: (ไม่มี code)', tone: 'danger' }, { dir: 'in', text: 'close: ตอบรับ', tone: 'muted' }], caption: 'server ได้ 1005', captionTone: 'danger' },
  mixed: { rows: [{ dir: 'in', text: 'welcome: ...' }, { dir: 'in', text: 'tick 3' }, { dir: 'out', text: 'hi' }, { dir: 'in', text: 'echo: hi' }], caption: 'ทุกอันเป็นแค่ string', captionTone: 'accent' },
};

// ท่อ: สายที่เปิดค้างระหว่าง browser กับ server มีข้อความวิ่งทั้งสองทาง
//   mode เลือกชุดข้อความและอันที่เน้น (ดู PIPE_ROWS)
export function Pipe({ mode = 'all' }: { mode?: keyof typeof PIPE_ROWS }) {
  const { rows, caption, captionTone } = PIPE_ROWS[mode];
  const success = roleColour('success');
  const top = 62;
  const height = 212;
  const step = height / (rows.length + 1);
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="สาย WebSocket ระหว่าง browser กับ server">
      <Ends seed="p2/pipe" />
      <SketchRect seedKey="p2/pipe/pipe" x={108} y={top} w={244} h={height} stroke={success} strokeWidth={2} fill={success} fillOpacity={0.08} />
      {rows.map((row, i) => {
        const y = top + step * (i + 1) + 8;
        const colour = row.tone === 'danger' ? roleColour('danger') : row.tone === 'accent' ? roleColour('accent') : row.tone === 'muted' ? MUTED : INK;
        const opacity = row.tone === 'muted' ? 0.45 : 1;
        const strong = row.tone === 'accent' || row.tone === 'danger';
        const [x1, x2] = row.dir === 'out' ? [122, 338] : [338, 122];
        return (
          <g key={i} opacity={opacity}>
            <Label x={230} y={y - 17} size={16} fill={colour} weight={strong ? 600 : undefined}>{row.text}</Label>
            <SketchArrow seedKey={`p2/pipe/${mode}/${i}`} x1={x1} y1={y} x2={x2} y2={y} stroke={colour} strokeWidth={strong ? 2.8 : 1.6} />
          </g>
        );
      })}
      {caption ? <Label x={230} y={306} size={17} weight={600} fill={captionTone ? roleColour(captionTone) : INK}>{caption}</Label> : null}
    </svg>
  );
}

// readyState: 4 ขั้นของสาย เรียงจากบนลงล่าง พร้อมสิ่งที่ทำให้เปลี่ยนขั้น
export function States({ current = [] }: { current?: number[] }) {
  const names = ['0 CONNECTING', '1 OPEN', '2 CLOSING', '3 CLOSED'];
  const causes = ['ได้ 101', 'close()', 'event close'];
  const accent = roleColour('accent');
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="readyState ทั้ง 4 ขั้น">
      {names.map((name, i) => {
        const y = 16 + i * 78;
        const on = current.includes(i);
        return (
          <g key={name}>
            <SketchRect seedKey={`p2/state/${i}`} x={40} y={y} w={210} h={50} rounded stroke={on ? accent : roleColour('primary')} strokeWidth={on ? 3 : 1.6} fill={on ? accent : undefined} />
            <Label x={145} y={y + 25} size={18} weight={on ? 700 : 500}>{name}</Label>
            {i < 3 ? (
              <>
                <SketchArrow seedKey={`p2/state/arrow/${i}`} x1={145} y1={y + 52} x2={145} y2={y + 76} stroke={MUTED} strokeWidth={1.6} />
                <Label x={170} y={y + 64} size={16} fill={MUTED} anchor="start">{causes[i]}</Label>
              </>
            ) : null}
          </g>
        );
      })}
    </svg>
  );
}

// แผง Network ของ DevTools (จำลอง): ตัวกรอง WS, request ที่ได้ 101 และแท็บ Messages
export function DevTools() {
  const success = roleColour('success');
  const accent = roleColour('accent');
  const rows: { text: string; out?: boolean }[] = [
    { text: '↓ welcome: ยินดีต้อนรับ...' },
    { text: '↑ สวัสดี', out: true },
    { text: '↓ echo: สวัสดี' },
    { text: '↓ tick 1' },
  ];
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="แท็บ Messages ใน DevTools">
      <SketchRect seedKey="p2/dev/frame" x={12} y={12} w={436} h={306} stroke={MUTED} strokeWidth={1.6} />
      <Label x={30} y={36} size={17} weight={600} anchor="start">Network</Label>
      <SketchRect seedKey="p2/dev/ws" x={330} y={20} w={60} h={32} rounded stroke={accent} strokeWidth={2.6} fill={accent} />
      <Label x={360} y={36} size={16} weight={700}>WS</Label>
      <SketchLine seedKey="p2/dev/sep1" x1={12} y1={60} x2={448} y2={60} stroke={MUTED} strokeWidth={1} />
      <Label x={30} y={84} size={16} anchor="start">localhost:3002</Label>
      <Label x={420} y={84} size={17} weight={700} fill={success} anchor="end">101</Label>
      <SketchLine seedKey="p2/dev/sep2" x1={12} y1={108} x2={448} y2={108} stroke={MUTED} strokeWidth={1} />
      <Label x={30} y={132} size={17} weight={600} anchor="start">Messages</Label>
      <SketchLine seedKey="p2/dev/tab" x1={28} y1={148} x2={118} y2={148} stroke={accent} strokeWidth={2.6} />
      {rows.map((row, i) => {
        const y = 160 + i * 38;
        return (
          <g key={row.text}>
            {row.out ? <SketchRect seedKey={`p2/dev/row/${i}`} x={24} y={y} w={412} h={34} stroke={success} strokeWidth={1.2} fill={success} /> : null}
            <Label x={36} y={y + 17} size={16} anchor="start" weight={row.out ? 600 : undefined}>{row.text}</Label>
          </g>
        );
      })}
    </svg>
  );
}
