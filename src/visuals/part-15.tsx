import { roleColour, SketchArrow, SketchEllipse, SketchLine, SketchRect } from '../components';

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

function Cross({ seedKey, x, y, r = 10 }: { seedKey: string; x: number; y: number; r?: number }) {
  const danger = roleColour('danger');
  return (
    <>
      <SketchLine seedKey={`${seedKey}/1`} x1={x - r} y1={y - r} x2={x + r} y2={y + r} stroke={danger} strokeWidth={3} />
      <SketchLine seedKey={`${seedKey}/2`} x1={x + r} y1={y - r} x2={x - r} y2={y + r} stroke={danger} strokeWidth={3} />
    </>
  );
}

export type ChatMapMode = 'rooms' | 'join' | 'system' | 'ack' | 'early' | 'send' | 'stamp' | 'outsider' | 'leak' | 'next';

type Tone = 'accent' | 'success' | 'danger';
type Scene = {
  sender?: number; // 0 Alice, 1 Bob, 2 Carol
  to: number[]; // แท็บที่ได้ chat:message
  toTone?: Tone;
  ack?: Tone; // ลูกศร ack กลับคนส่ง
  missed?: number; // แท็บที่ควรได้แต่ไม่ได้
  lines: (string | null)[]; // บรรทัดที่สองในกล่องแท็บ (สิ่งที่แท็บได้)
  lineTone: Tone[];
  server?: string; // บรรทัดที่สองในกล่อง server
  serverTone?: Tone | 'muted';
  serverLit?: boolean;
};

const SCENES: Record<ChatMapMode, Scene> = {
  rooms: { to: [], lines: [null, null, null], lineTone: ['accent', 'accent', 'accent'] },
  join: { sender: 0, to: [0, 1], lines: ['Alice เข้าห้อง', 'Alice เข้าห้อง', null], lineTone: ['accent', 'accent', 'accent'], server: 'room:join', serverTone: 'muted' },
  system: { sender: 0, to: [0, 1], lines: ['Alice เข้าห้อง', 'Alice เข้าห้อง', null], lineTone: ['accent', 'accent', 'accent'], server: "to('General')", serverTone: 'accent', serverLit: true },
  ack: { sender: 0, to: [], ack: 'success', lines: ['ack { ok }', null, null], lineTone: ['success', 'accent', 'accent'], server: 'room:join', serverTone: 'muted' },
  early: { sender: 0, to: [1], missed: 0, lines: ['(ไม่ได้ข่าว)', 'Alice เข้าห้อง', null], lineTone: ['danger', 'accent', 'accent'], server: 'emit ก่อน join', serverTone: 'danger' },
  send: { sender: 1, to: [0, 1], lines: ['Bob: สวัสดี', 'Bob: สวัสดี', null], lineTone: ['accent', 'accent', 'accent'], server: 'chat:send', serverTone: 'muted' },
  stamp: { sender: 1, to: [0, 1], lines: ['from: Bob', 'from: Bob', null], lineTone: ['accent', 'accent', 'accent'], server: 'data.user = Bob', serverTone: 'accent', serverLit: true },
  outsider: { sender: 2, to: [], ack: 'danger', lines: [null, null, '{ ok: false }'], lineTone: ['accent', 'accent', 'danger'], server: 'chat:send', serverTone: 'muted' },
  leak: { sender: 2, to: [0, 1], toTone: 'danger', lines: ['จาก Carol', 'จาก Carol', null], lineTone: ['danger', 'danger', 'accent'], server: 'ไม่ตรวจห้อง', serverTone: 'danger' },
  next: { to: [], lines: ['Bob: สวัสดี', 'Bob: สวัสดี', null], lineTone: ['accent', 'accent', 'accent'] },
};

// ห้องแชทของบท 15: server ด้านบน แท็บ Alice Bob (ห้อง General) และ Carol (ห้อง Random) ด้านล่าง
// บรรทัดที่สองในกล่องแท็บ = สิ่งที่แท็บนั้นได้, บรรทัดที่สองในกล่อง server = สิ่งที่ server ได้รับหรือทำ
//   join = Alice ขอเข้า General ทั้งห้องได้ 'Alice เข้าห้อง', system = เน้น to('General'), ack = คำตอบกลับ Alice คนเดียว,
//   early = emit ก่อน join (Alice ไม่ได้ข่าว), send = Bob พูดใน General, stamp = from มาจาก data.user,
//   outsider = Carol พูดเข้า General ได้ { ok: false }, leak = ไม่ตรวจห้อง (Carol พูดเข้าได้), next = บท 16 เก็บลงฐานข้อมูล
//   trace = false ซ่อนลูกศร (ใช้กับหน้าแบ่งหัวข้อ)
export function ChatMap({ mode = 'rooms', trace = true }: { mode?: ChatMapMode; trace?: boolean }) {
  const server = roleColour('primary');
  const tab = roleColour('secondary');
  const room = roleColour('success');
  const tone = (t: Tone | 'muted') => (t === 'muted' ? MUTED : roleColour(t));
  const scene = SCENES[mode];
  const tabTop = 206;
  const tabs = [
    { name: 'Alice', x: 20 },
    { name: 'Bob', x: 156 },
    { name: 'Carol', x: 322 },
  ];
  const cx = (i: number) => tabs[i].x + 59;
  const upEnd = [170, 205, 290];
  const downStart = [190, 228, 300];
  const serverLabelY = scene.server ? 32 : 46;
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="ห้องแชท General และ Random ที่ server จัด">
      <SketchRect seedKey="p15/map/server" x={150} y={14} w={160} h={66} rounded stroke={server} strokeWidth={scene.serverLit ? 3 : 2} fill={scene.serverLit ? server : undefined} />
      <Label x={230} y={serverLabelY} weight={600}>server</Label>
      {scene.server ? (
        <Label x={230} y={serverLabelY + 28} size={16} fill={tone(scene.serverTone ?? 'muted')} weight={600}>
          {scene.server}
        </Label>
      ) : null}

      {mode === 'next' ? (
        <>
          <SketchArrow seedKey="p15/map/store" x1={312} y1={47} x2={334} y2={47} stroke={room} strokeWidth={2.4} />
          <SketchRect seedKey="p15/map/db" x={336} y={14} w={112} h={66} rounded stroke={room} strokeWidth={2.4} fill={room} />
          <Label x={392} y={47} size={16} weight={600}>ฐานข้อมูล</Label>
        </>
      ) : null}

      {/* early: ตอน emit Alice ยังไม่อยู่ในห้อง กรอบ General จึงล้อมแค่ Bob */}
      <SketchRect seedKey={`p15/map/general/${mode === 'early' ? 'b' : 'ab'}`} x={mode === 'early' ? 146 : 10} y={190} w={mode === 'early' ? 142 : 278} h={104} rounded stroke={room} strokeWidth={2} dashed />
      <Label x={mode === 'early' ? 156 : 20} y={308} size={16} anchor="start" fill={room} weight={600}>ห้อง General</Label>
      <SketchRect seedKey="p15/map/random" x={312} y={190} w={136} h={104} rounded stroke={room} strokeWidth={2} dashed />
      <Label x={440} y={308} size={16} anchor="end" fill={room} weight={600}>ห้อง Random</Label>

      {tabs.map((t, i) => {
        const line = scene.lines[i];
        const lit = scene.sender === i;
        return (
          <g key={t.name}>
            <SketchRect seedKey={`p15/map/tab/${i}`} x={t.x} y={tabTop} w={118} h={70} rounded stroke={tab} strokeWidth={lit ? 3 : 2} fill={lit ? tab : undefined} />
            <Label x={cx(i)} y={line ? tabTop + 20 : tabTop + 35} weight={600}>{t.name}</Label>
            {line ? (
              <Label x={cx(i)} y={tabTop + 48} size={16} fill={roleColour(scene.lineTone[i])} weight={600}>
                {line}
              </Label>
            ) : null}
          </g>
        );
      })}

      {trace && scene.sender !== undefined ? (
        <SketchArrow seedKey={`p15/map/up/${scene.sender}`} x1={cx(scene.sender) - 22} y1={tabTop - 2} x2={upEnd[scene.sender]} y2={82} stroke={INK} strokeWidth={2.2} />
      ) : null}
      {trace && scene.sender !== undefined && scene.ack ? (
        <SketchArrow seedKey={`p15/map/ack/${scene.sender}`} x1={upEnd[scene.sender] + 16} y1={82} x2={cx(scene.sender) + 4} y2={tabTop - 2} stroke={roleColour(scene.ack)} strokeWidth={2.4} dashed />
      ) : null}
      {trace
        ? scene.to.map((r) => (
            <SketchArrow key={r} seedKey={`p15/map/down/${r}`} x1={downStart[r]} y1={82} x2={cx(r) + 22} y2={tabTop - 2} stroke={roleColour(scene.toTone ?? 'accent')} strokeWidth={2.4} />
          ))
        : null}
      {trace && scene.missed !== undefined ? <Cross seedKey="p15/map/missed" x={cx(scene.missed) + 40} y={tabTop - 24} /> : null}
    </svg>
  );
}

export type SilenceMode = 'plain' | 'trace' | 'deadline' | 'catch' | 'hang';

// ไม่มี ack: เส้นเวลา server (บน) และแท็บ (ล่าง) แท็บส่ง chat:send ที่ text ว่าง DTO ไม่ผ่าน ได้ exception กลับมาแทน ack
//   plain = แค่คำถามกับ exception, trace = ครบ 2000 ms แล้ว reject, deadline = เน้นเส้นตาย,
//   catch = reject ถูกจับเป็น { ok: false, error }, hang = ไม่มีเส้นตาย รอไปเรื่อยๆ
export function Silence({ mode = 'plain' }: { mode?: SilenceMode }) {
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const x = (seconds: number) => 130 + seconds * 100;
  const hasDeadline = mode !== 'plain' && mode !== 'hang';
  const deadlineLit = mode === 'deadline';
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="ส่งแล้วไม่มี ack รอได้ไม่เกินเส้นตาย">
      <Label x={14} y={80} size={16} anchor="start" fill={server} weight={600}>server</Label>
      <SketchLine seedKey="p15/sil/server" x1={x(0)} y1={80} x2={440} y2={80} stroke={server} strokeWidth={1.6} />
      <Label x={14} y={190} size={16} anchor="start" fill={browser} weight={600}>แท็บ</Label>
      <SketchLine seedKey="p15/sil/tab" x1={x(0)} y1={190} x2={440} y2={190} stroke={browser} strokeWidth={1.6} />

      <SketchArrow seedKey="p15/sil/ask" x1={x(0)} y1={186} x2={x(0.15)} y2={86} stroke={INK} strokeWidth={2} />
      <Label x={x(0) - 6} y={135} size={16} anchor="end">chat:send</Label>
      <Cross seedKey="p15/sil/dto" x={x(0.3)} y={80} />
      <Label x={x(0.3)} y={52} size={16} fill={danger} weight={600}>DTO ไม่ผ่าน</Label>
      <SketchArrow seedKey="p15/sil/exception" x1={x(0.5)} y1={84} x2={x(0.65)} y2={184} stroke={MUTED} strokeWidth={2} dashed />
      <Label x={x(0.65) + 12} y={135} size={16} anchor="start" fill={MUTED}>exception</Label>

      {hasDeadline ? (
        <>
          <SketchLine seedKey="p15/sil/line" x1={x(2)} y1={40} x2={x(2)} y2={210} stroke={deadlineLit ? accent : danger} strokeWidth={deadlineLit ? 3.4 : 2} dashed />
          <Label x={x(2)} y={24} size={16} fill={deadlineLit ? accent : danger} weight={600}>รอได้ 2000 ms</Label>
          <SketchEllipse seedKey="p15/sil/reject" cx={x(2)} cy={190} w={22} h={22} stroke={mode === 'catch' ? accent : danger} strokeWidth={2.4} fill={mode === 'catch' ? accent : danger} />
          <SketchRect seedKey="p15/sil/result" x={x(2) - 95} y={222} w={190} h={36} rounded stroke={mode === 'catch' ? accent : danger} strokeWidth={mode === 'catch' ? 3 : 1.6} fill={mode === 'catch' ? accent : undefined} />
          <Label x={x(2)} y={240} size={16} weight={600} fill={mode === 'catch' ? INK : danger}>
            {mode === 'catch' ? '{ ok: false, error }' : 'reject'}
          </Label>
        </>
      ) : null}
      {mode === 'hang' ? (
        <>
          <SketchLine seedKey="p15/sil/wait" x1={x(0.7)} y1={204} x2={440} y2={204} stroke={danger} strokeWidth={2.4} dashed />
          <Label x={x(2.2)} y={232} size={16} fill={danger} weight={600}>รอ ack… ค้าง</Label>
          <Label x={x(2)} y={24} size={16} fill={MUTED}>ไม่มีเส้นตาย</Label>
        </>
      ) : null}

      {[0, 1, 2, 3].map((s) => (
        <Label key={s} x={x(s)} y={300} size={16} fill={MUTED}>{s === 0 ? '0' : `${s} s`}</Label>
      ))}
    </svg>
  );
}
