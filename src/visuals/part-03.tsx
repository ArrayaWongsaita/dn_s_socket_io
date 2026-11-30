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

function Cross({ seedKey, x, y, r = 13 }: { seedKey: string; x: number; y: number; r?: number }) {
  const danger = roleColour('danger');
  return (
    <>
      <SketchLine seedKey={`${seedKey}/1`} x1={x - r} y1={y - r} x2={x + r} y2={y + r} stroke={danger} strokeWidth={3} />
      <SketchLine seedKey={`${seedKey}/2`} x1={x + r} y1={y - r} x2={x - r} y2={y + r} stroke={danger} strokeWidth={3} />
    </>
  );
}

// สาย: browser กับ server ต่อกันด้วยสายเปิดค้าง (บท 02) สิ่งที่วิ่งในสายเป็น string
//   mode 'plain' (ข้อความหนึ่งก้อนในสาย), 'trace' (object -> stringify -> string -> parse -> object),
//   'type' (ผู้รับแยกทางตามช่อง type), 'bad' (string ที่ไม่ใช่ JSON ทำ server ล่ม)
export function Wire({ mode = 'plain' }: { mode?: 'plain' | 'trace' | 'type' | 'bad' }) {
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="ข้อความในสาย WebSocket">
      <SketchRect seedKey="p3/wire/browser" x={12} y={24} w={120} h={60} rounded stroke={browser} strokeWidth={1.8} />
      <Label x={72} y={54} weight={600}>browser</Label>
      <SketchRect seedKey="p3/wire/server" x={328} y={24} w={120} h={60} rounded stroke={server} strokeWidth={mode === 'bad' ? 2.6 : 1.8} fill={mode === 'bad' ? danger : undefined} />
      <Label x={388} y={54} weight={600}>server</Label>
      <SketchRect seedKey="p3/wire/pipe" x={138} y={42} w={184} h={24} stroke={success} strokeWidth={2} fill={success} />

      {mode === 'plain' ? (
        <>
          <SketchRect seedKey="p3/wire/msg" x={150} y={140} w={160} h={56} rounded stroke={accent} strokeWidth={2.4} fill={accent} />
          <Label x={230} y={168}>{'"{ … }"'}</Label>
          <SketchArrow seedKey="p3/wire/msg-up" x1={230} y1={134} x2={230} y2={74} stroke={accent} strokeWidth={2} />
          <Label x={230} y={250} size={18} weight={600} fill={accent}>ในสายมีแต่ string</Label>
        </>
      ) : null}

      {mode === 'trace' ? (
        <>
          <SketchRect seedKey="p3/wire/objL" x={12} y={130} w={120} h={50} rounded stroke={accent} />
          <Label x={72} y={155} size={16}>{'{ type, text }'}</Label>
          <SketchRect seedKey="p3/wire/str" x={170} y={130} w={120} h={50} rounded stroke={accent} strokeWidth={2.6} fill={accent} />
          <Label x={230} y={155} size={16}>{'\'{"type":…}\''}</Label>
          <SketchRect seedKey="p3/wire/objR" x={328} y={130} w={120} h={50} rounded stroke={accent} />
          <Label x={388} y={155} size={16}>{'{ type, text }'}</Label>
          <SketchArrow seedKey="p3/wire/a1" x1={134} y1={155} x2={166} y2={155} stroke={INK} strokeWidth={2} />
          <SketchArrow seedKey="p3/wire/a2" x1={292} y1={155} x2={324} y2={155} stroke={INK} strokeWidth={2} />
          <Label x={140} y={212} size={16} fill={MUTED}>JSON.stringify</Label>
          <Label x={320} y={212} size={16} fill={MUTED}>JSON.parse</Label>
          <Label x={72} y={110} size={16} fill={MUTED}>ส่ง</Label>
          <Label x={388} y={110} size={16} fill={MUTED}>รับ</Label>
          <Label x={230} y={280} size={18} weight={600} fill={accent}>ในสายมีแต่ string</Label>
        </>
      ) : null}

      {mode === 'type' ? (
        <>
          <SketchRect seedKey="p3/wire/tmsg" x={12} y={150} w={220} h={56} rounded stroke={accent} strokeWidth={2.6} fill={accent} />
          <Label x={122} y={178} size={16}>{"{ type: 'chat', text }"}</Label>
          <SketchArrow seedKey="p3/wire/t-in" x1={122} y1={144} x2={340} y2={90} stroke={accent} strokeWidth={2} />
          <SketchRect seedKey="p3/wire/nick" x={290} y={140} w={158} h={44} rounded stroke={MUTED} />
          <Label x={369} y={162} size={16} fill={MUTED}>nick: ตั้งชื่อ</Label>
          <SketchRect seedKey="p3/wire/chat" x={290} y={210} w={158} h={44} rounded stroke={success} strokeWidth={2.6} fill={success} />
          <Label x={369} y={232} size={16}>chat: ส่งทุกคน</Label>
          <SketchArrow seedKey="p3/wire/t-chat" x1={420} y1={90} x2={420} y2={206} stroke={success} strokeWidth={2.2} />
          <Label x={150} y={290} size={18} weight={600}>อ่าน type แล้วแยกทาง</Label>
        </>
      ) : null}

      {mode === 'bad' ? (
        <>
          <SketchRect seedKey="p3/wire/bmsg" x={150} y={140} w={160} h={56} rounded stroke={danger} strokeWidth={2.4} fill={danger} />
          <Label x={230} y={168}>{"'สวัสดี'"}</Label>
          <SketchArrow seedKey="p3/wire/b-in" x1={290} y1={136} x2={360} y2={90} stroke={danger} strokeWidth={2.2} />
          <Cross seedKey="p3/wire/bx" x={388} y={110} />
          <Label x={388} y={150} size={18} weight={600} fill={danger}>SyntaxError</Label>
          <Label x={230} y={290} size={18} weight={600} fill={danger}>JSON.parse อ่านไม่ออก</Label>
        </>
      ) : null}
    </svg>
  );
}

// ห้องแชท: server ด้านบน แท็บ A B C ด้านล่าง
//   mode 'all' (ส่งทุกแท็บ), 'loop' (ส่งทีละแท็บ 1 2 3), 'closed' (แท็บ C หลุดแล้ว ข้าม),
//   'one' (ส่งหาแท็บ A คนเดียว), 'chat' (A ส่ง chat แล้วทุกแท็บได้), 'oops' (ข้อความถึงคนเดียวไปถึงทุกคน)
export function ChatRoom({ mode }: { mode?: 'all' | 'loop' | 'closed' | 'one' | 'chat' | 'oops' }) {
  const server = roleColour('primary');
  const tab = roleColour('secondary');
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const tabs = [
    { name: 'แท็บ A', x: 20 },
    { name: 'แท็บ B', x: 170 },
    { name: 'แท็บ C', x: 320 },
  ];
  const arrowColour = mode === 'oops' ? danger : accent;
  const sendTo = (i: number) => {
    if (!mode) return false;
    if (mode === 'one') return i === 0;
    if (mode === 'closed') return i < 2;
    return true;
  };
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="ห้องแชท: server กับสามแท็บ">
      <SketchRect seedKey="p3/room/server" x={160} y={20} w={140} h={60} rounded stroke={server} strokeWidth={2} />
      <Label x={230} y={50} weight={600}>server</Label>
      {tabs.map((t, i) => {
        const closed = mode === 'closed' && i === 2;
        const cx = t.x + 60;
        return (
          <g key={t.name}>
            <SketchRect
              seedKey={`p3/room/tab/${i}`}
              x={t.x}
              y={236}
              w={120}
              h={60}
              rounded
              stroke={closed ? danger : tab}
              strokeWidth={closed ? 2.4 : 1.6}
              fill={closed ? danger : mode === 'chat' && i === 0 ? tab : undefined}
            />
            <Label x={cx} y={266}>{t.name}</Label>
            {!mode ? <SketchLine seedKey={`p3/room/link/${i}`} x1={230} y1={84} x2={cx} y2={230} stroke={MUTED} strokeWidth={1.4} dashed /> : null}
            {sendTo(i) ? <SketchArrow seedKey={`p3/room/send/${i}`} x1={230 + (i - 1) * 20} y1={84} x2={cx + (mode === 'chat' && i === 0 ? 22 : 0)} y2={230} stroke={arrowColour} strokeWidth={2.2} /> : null}
            {closed ? (
              <>
                <SketchArrow seedKey="p3/room/dead" x1={250} y1={84} x2={cx} y2={230} stroke={danger} strokeWidth={2} dashed />
                <Cross seedKey="p3/room/deadx" x={316} y={157} />
                <Label x={cx} y={316} size={16} fill={danger} weight={600}>CLOSED</Label>
              </>
            ) : null}
          </g>
        );
      })}
      {mode === 'loop' ? (
        <>
          <Label x={128} y={150} weight={600} fill={accent}>1</Label>
          <Label x={246} y={160} weight={600} fill={accent}>2</Label>
          <Label x={332} y={150} weight={600} fill={accent}>3</Label>
        </>
      ) : null}
      {mode === 'one' ? <Label x={96} y={150} size={16} fill={accent} weight={600}>system</Label> : null}
      {mode === 'chat' ? (
        <>
          <SketchArrow seedKey="p3/room/up" x1={50} y1={230} x2={170} y2={84} stroke={tab} strokeWidth={2.2} dashed />
          <Label x={56} y={150} size={16} fill={tab} weight={600}>chat</Label>
          <Label x={384} y={50} size={16} fill={accent} weight={600}>{"from: 'ต้น'"}</Label>
        </>
      ) : null}
      {mode === 'oops' ? <Label x={384} y={50} size={16} fill={danger} weight={600}>ชื่อ ต้น</Label> : null}
    </svg>
  );
}

// เส้นสถานะ: server ด้านบน (ขึ้น, ล่ม, กลับมา) browser ด้านล่าง (open แล้ว closed ไปตลอด)
//   mode 'trace' (ชี้ว่ายังหลุดหลัง server กลับมา), 'manual' (กดต่อใหม่เอง ได้ชื่อใหม่), 'lost' (ข้อความที่ส่งตอนหลุดหาย)
export function StatusLine({ mode }: { mode?: 'trace' | 'manual' | 'lost' }) {
  const server = roleColour('primary');
  const danger = roleColour('danger');
  const success = roleColour('success');
  const down = 170;
  const back = 270;
  const reopen = 350;
  const sY = 100;
  const bY = 210;
  const closedEnd = mode === 'manual' ? reopen : 444;
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="สถานะของ server และ browser ตามเวลา">
      <Label x={14} y={sY - 36} size={16} anchor="start" weight={600} fill={server}>server</Label>
      <SketchLine seedKey="p3/status/s1" x1={20} y1={sY} x2={down} y2={sY} stroke={server} strokeWidth={4} />
      <SketchLine seedKey="p3/status/s2" x1={down} y1={sY} x2={back} y2={sY} stroke={danger} strokeWidth={2} dashed />
      <Label x={(down + back) / 2} y={sY - 22} size={16} fill={danger}>ล่ม</Label>
      <SketchLine seedKey="p3/status/s3" x1={back} y1={sY} x2={444} y2={sY} stroke={server} strokeWidth={4} />
      <Label x={(back + 444) / 2} y={sY - 22} size={16} fill={server}>กลับมา</Label>

      <Label x={14} y={bY - 36} size={16} anchor="start" weight={600} fill={roleColour('secondary')}>browser</Label>
      <SketchLine seedKey="p3/status/b1" x1={20} y1={bY} x2={down} y2={bY} stroke={success} strokeWidth={4} />
      <Label x={(20 + down) / 2 + 20} y={bY + 26} size={16} fill={success}>open</Label>
      <SketchLine seedKey="p3/status/b2" x1={down} y1={bY} x2={closedEnd} y2={bY} stroke={danger} strokeWidth={mode === 'trace' ? 6 : 4} />
      <Label x={(down + closedEnd) / 2} y={bY + 26} size={16} fill={danger} weight={mode === 'trace' ? 600 : undefined}>closed</Label>
      <SketchLine seedKey="p3/status/back" x1={back} y1={sY + 12} x2={back} y2={bY - 12} stroke={MUTED} strokeWidth={1.4} dashed />

      {mode === 'trace' ? <Label x={back + 60} y={bY + 70} size={18} weight={600} fill={danger}>ยังหลุดอยู่</Label> : null}
      {mode === 'manual' ? (
        <>
          <SketchLine seedKey="p3/status/b3" x1={reopen} y1={bY} x2={444} y2={bY} stroke={success} strokeWidth={4} />
          <Label x={(reopen + 444) / 2} y={bY + 26} size={16} fill={success}>guest-2</Label>
          <SketchLine seedKey="p3/status/click" x1={reopen} y1={bY - 20} x2={reopen} y2={bY + 50} stroke={INK} strokeWidth={2} />
          <Label x={reopen} y={bY + 70} size={16} weight={600}>กดต่อใหม่</Label>
        </>
      ) : null}
      {mode === 'lost' ? (
        <>
          <SketchRect seedKey="p3/status/msg" x={186} y={136} w={84} h={36} rounded stroke={danger} fill={danger} />
          <Label x={228} y={154} size={16}>สวัสดี</Label>
          <Cross seedKey="p3/status/msgx" x={290} y={154} />
          <Label x={228} y={bY + 70} size={18} weight={600} fill={danger}>ส่งตอนหลุด: หายเงียบ</Label>
        </>
      ) : null}
    </svg>
  );
}

// งานมือ: สิ่งที่บทนี้เขียนเอง (ซ้าย) กับสิ่งที่ Socket.IO ให้มา (ขวา, บท 04)
export function HandMade() {
  const rows: [string, string, boolean][] = [
    ['ช่อง type เอง', 'ชื่อ event', false],
    ['JSON.stringify / parse', 'แปลงให้', false],
    ['วนลูป wss.clients', 'broadcast', false],
    ['ห้อง: ไม่มี', 'rooms', true],
    ['ack: ไม่มี', 'acknowledgement', true],
    ['reconnect: ไม่มี', 'ต่อใหม่ให้อัตโนมัติ', true],
  ];
  const danger = roleColour('danger');
  const success = roleColour('success');
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="สิ่งที่เขียนเอง เทียบกับสิ่งที่ Socket.IO ให้">
      <Label x={14} y={24} size={18} anchor="start" weight={600}>บทนี้: เขียนเอง</Label>
      <Label x={446} y={24} size={18} anchor="end" weight={600} fill={success}>บท 04: Socket.IO</Label>
      <SketchLine seedKey="p3/hand/rule" x1={14} y1={44} x2={446} y2={44} stroke={MUTED} strokeWidth={1.2} />
      {rows.map(([mine, given, missing], i) => {
        const y = 72 + i * 44;
        return (
          <g key={mine}>
            <Label x={14} y={y} size={16} anchor="start" fill={missing ? danger : INK}>{mine}</Label>
            <SketchArrow seedKey={`p3/hand/arrow/${i}`} x1={236} y1={y} x2={284} y2={y} stroke={MUTED} strokeWidth={1.4} />
            <Label x={446} y={y} size={16} anchor="end" fill={success}>{given}</Label>
          </g>
        );
      })}
    </svg>
  );
}
