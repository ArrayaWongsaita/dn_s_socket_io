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

function Cross({ seedKey, x, y, r = 10 }: { seedKey: string; x: number; y: number; r?: number }) {
  const danger = roleColour('danger');
  return (
    <>
      <SketchLine seedKey={`${seedKey}/1`} x1={x - r} y1={y - r} x2={x + r} y2={y + r} stroke={danger} strokeWidth={3} />
      <SketchLine seedKey={`${seedKey}/2`} x1={x + r} y1={y - r} x2={x - r} y2={y + r} stroke={danger} strokeWidth={3} />
    </>
  );
}

type Tone = 'accent' | 'success' | 'danger' | 'muted';
const colour = (t: Tone) => (t === 'muted' ? MUTED : roleColour(t));

export type LedgerMode = 'plain' | 'save' | 'connect' | 'row' | 'early' | 'next';

type LedgerScene = {
  up?: boolean; // Alice ส่ง chat:send ขึ้น server
  toDb?: boolean; // server → ฐานข้อมูล (create)
  fromDb?: boolean; // ฐานข้อมูล → server (แถวกลับมา)
  down?: Tone; // server → แท็บในห้อง
  server?: [string, Tone];
  db: [string, Tone];
  tabs: [string | null, string | null];
  tabTone: Tone;
  serverLit?: boolean;
  dbLit?: boolean;
};

const LEDGER: Record<LedgerMode, LedgerScene> = {
  plain: { db: ['ตาราง Message', 'muted'], tabs: [null, null], tabTone: 'accent' },
  save: { up: true, toDb: true, fromDb: true, down: 'accent', server: ['chat:send', 'muted'], db: ['id 1', 'success'], tabs: ['#1 สวัสดี', '#1 สวัสดี'], tabTone: 'accent' },
  connect: { up: true, toDb: true, server: ['create', 'accent'], serverLit: true, db: ['Alice, General', 'accent'], tabs: ['สวัสดี', null], tabTone: 'muted' },
  row: { up: true, toDb: true, fromDb: true, server: ['await', 'success'], db: ['id 1 · เวลา', 'success'], dbLit: true, tabs: [null, null], tabTone: 'accent' },
  early: { up: true, toDb: true, down: 'danger', server: ['emit ก่อน', 'danger'], db: ['ยังเก็บไม่เสร็จ', 'danger'], tabs: ['ไม่มี id', 'ไม่มี id'], tabTone: 'danger' },
  next: { server: ['ใครอยู่ในห้อง?', 'accent'], db: ['ตาราง Message', 'muted'], tabs: ['ออนไลน์', 'ออนไลน์'], tabTone: 'success' },
};

// เก็บก่อนส่ง: server กลางบน ฐานข้อมูลขวาบน แท็บ Alice กับ Bob ในห้อง General ด้านล่าง
//   save = ครบทุกขั้น (ส่งขึ้น, create, แถวกลับมา, ส่งเข้าห้อง), connect = เน้น create, row = แถวกลับมาพร้อม id,
//   early = ส่งเข้าห้องก่อนเก็บเสร็จ (ไม่มี id), next = บท 17 ใครอยู่ในห้อง
export function Ledger({ mode = 'plain' }: { mode?: LedgerMode }) {
  const server = roleColour('primary');
  const tab = roleColour('secondary');
  const room = roleColour('success');
  const data = roleColour('accent');
  const s = LEDGER[mode];
  const tabs = [
    { name: 'Alice', x: 30 },
    { name: 'Bob', x: 190 },
  ];
  const tabTop = 212;
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="server เก็บข้อความลงฐานข้อมูลก่อน แล้วค่อยส่งเข้าห้อง">
      <SketchRect seedKey="p16/led/server" x={100} y={18} w={170} h={70} rounded stroke={server} strokeWidth={s.serverLit ? 3 : 2} fill={s.serverLit ? server : undefined} />
      <Label x={185} y={s.server ? 38 : 53} weight={600}>server</Label>
      {s.server ? (
        <Label x={185} y={67} size={16} fill={colour(s.server[1])} weight={600}>
          {s.server[0]}
        </Label>
      ) : null}

      <SketchRect seedKey="p16/led/db" x={304} y={18} w={144} h={70} rounded stroke={room} strokeWidth={s.dbLit ? 3 : 2} fill={s.dbLit ? room : undefined} />
      <Label x={376} y={38} weight={600}>ฐานข้อมูล</Label>
      <Label x={376} y={67} size={16} fill={colour(s.db[1])} weight={600}>
        {s.db[0]}
      </Label>

      {s.toDb ? <SketchArrow seedKey="p16/led/todb" x1={272} y1={40} x2={302} y2={40} stroke={data} strokeWidth={2.4} /> : null}
      {s.fromDb ? <SketchArrow seedKey="p16/led/fromdb" x1={302} y1={70} x2={272} y2={70} stroke={roleColour('success')} strokeWidth={2.4} dashed /> : null}

      <SketchRect seedKey="p16/led/room" x={14} y={196} w={336} h={98} rounded stroke={room} strokeWidth={2} dashed />
      <Label x={24} y={310} size={16} anchor="start" fill={room} weight={600}>ห้อง General</Label>

      {tabs.map((t, i) => {
        const line = s.tabs[i];
        const lit = mode !== 'plain' && mode !== 'next' && i === 0;
        return (
          <g key={t.name}>
            <SketchRect seedKey={`p16/led/tab/${i}`} x={t.x} y={tabTop} w={140} h={68} rounded stroke={tab} strokeWidth={lit ? 3 : 2} fill={lit ? tab : undefined} />
            <Label x={t.x + 70} y={line ? tabTop + 20 : tabTop + 34} weight={600}>{t.name}</Label>
            {line ? (
              <Label x={t.x + 70} y={tabTop + 48} size={16} fill={colour(s.tabTone)} weight={600}>
                {line}
              </Label>
            ) : null}
          </g>
        );
      })}

      {s.up ? <SketchArrow seedKey="p16/led/up" x1={80} y1={210} x2={140} y2={90} stroke={INK} strokeWidth={2.2} /> : null}
      {s.down ? (
        <>
          <SketchArrow seedKey="p16/led/down/a" x1={176} y1={90} x2={130} y2={210} stroke={colour(s.down)} strokeWidth={2.4} />
          <SketchArrow seedKey="p16/led/down/b" x1={226} y1={90} x2={262} y2={210} stroke={colour(s.down)} strokeWidth={2.4} />
        </>
      ) : null}
    </svg>
  );
}

export type ShelfMode = 'plain' | 'goal' | 'desc' | 'take' | 'reverse' | 'oldest';

type ShelfScene = { left: number[]; lit: number[]; litTone: Tone; right: number[]; rightTone: Tone; head: string; rightHead: string; bracket?: boolean };

const SHELF: Record<ShelfMode, ShelfScene> = {
  plain: { left: [1, 2, 3, 4, 5], lit: [], litTone: 'accent', right: [3, 4, 5], rightTone: 'success', head: 'เรียงตามเวลา', rightHead: 'ส่งกลับ' },
  goal: { left: [1, 2, 3, 4, 5], lit: [3, 4, 5], litTone: 'accent', right: [3, 4, 5], rightTone: 'success', head: 'เรียงตามเวลา', rightHead: 'limit=3', bracket: true },
  desc: { left: [5, 4, 3, 2, 1], lit: [], litTone: 'accent', right: [], rightTone: 'accent', head: 'orderBy desc', rightHead: 'ส่งกลับ' },
  take: { left: [5, 4, 3, 2, 1], lit: [5, 4, 3], litTone: 'accent', right: [5, 4, 3], rightTone: 'accent', head: 'orderBy desc', rightHead: 'take: 3' },
  reverse: { left: [5, 4, 3, 2, 1], lit: [5, 4, 3], litTone: 'accent', right: [3, 4, 5], rightTone: 'success', head: 'orderBy desc', rightHead: 'กลับลำดับ' },
  oldest: { left: [1, 2, 3, 4, 5], lit: [1, 2, 3], litTone: 'danger', right: [1, 2, 3], rightTone: 'danger', head: 'เรียงเก่าก่อน', rightHead: 'take: 3' },
};

// ประวัติของห้อง: ซ้าย = ข้อความ 5 อันในตาราง (เลขคือลำดับเวลา 1 เก่าสุด 5 ใหม่สุด) ตามที่ query เรียง, ขวา = สิ่งที่ส่งกลับ
//   goal = ล่าสุด 3 อัน เรียงเก่าไปใหม่, desc = เรียงใหม่ก่อน, take = หยิบ 3 อันแรก, reverse = กลับเป็นเก่าไปใหม่,
//   oldest = เรียงเก่าก่อนแล้ว take ได้อันเก่าสุด
export function Shelf({ mode = 'plain' }: { mode?: ShelfMode }) {
  const s = SHELF[mode];
  const data = roleColour('accent');
  const rowY = (i: number) => 52 + i * 52;
  const box = (key: string, x: number, i: number, n: number, tone: Tone | null) => (
    <g key={key}>
      <SketchRect seedKey={`p16/shelf/${key}`} x={x} y={rowY(i)} w={170} h={40} rounded stroke={tone ? colour(tone) : MUTED} strokeWidth={tone ? 2.6 : 1.6} fill={tone ? colour(tone) : undefined} />
      <Label x={x + 85} y={rowY(i) + 20} size={16} weight={tone ? 600 : undefined}>{`ข้อความที่ ${n}`}</Label>
    </g>
  );
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="ข้อความในตารางเรียงแล้วหยิบล่าสุด">
      <Label x={105} y={26} size={16} fill={mode === 'plain' || mode === 'goal' ? MUTED : data} weight={600}>{s.head}</Label>
      <Label x={355} y={26} size={16} fill={colour(s.rightTone)} weight={600}>{s.rightHead}</Label>
      {s.left.map((n, i) => box(`l/${n}`, 20, i, n, s.lit.includes(n) ? s.litTone : null))}
      {s.right.length ? <SketchArrow seedKey={`p16/shelf/arrow/${mode}`} x1={196} y1={156} x2={264} y2={156} stroke={INK} strokeWidth={2.2} /> : null}
      {s.right.map((n, i) => box(`r/${mode}/${n}`, 270, i + 1, n, s.rightTone))}
      {s.bracket ? <SketchLine seedKey="p16/shelf/bracket" x1={10} y1={rowY(2)} x2={10} y2={rowY(4) + 40} stroke={data} strokeWidth={3} /> : null}
    </svg>
  );
}

export type TwoRoadsMode = 'plain' | 'trace' | 'error' | 'gap';

// หน้าเว็บเข้าห้อง: เส้นเวลา socket (บน) และ fetch (กลาง) ไปทางขวา กล่องหน้าจอด้านล่าง
//   trace = join ก่อน #6 มาสด แล้วประวัติได้ #1-#6 หน้าจอตัด #6 ที่ซ้ำ, error = server ตอบ 500 ต้อง throw,
//   gap = โหลดประวัติก่อน join: #6 มาระหว่างนั้น ไม่มาทั้งสองทาง
export function TwoRoads({ mode = 'plain' }: { mode?: TwoRoadsMode }) {
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const data = roleColour('accent');
  const success = roleColour('success');
  const danger = roleColour('danger');
  const gap = mode === 'gap';
  const socketY = 80;
  const fetchY = 170;
  const joinX = gap ? 330 : 120;
  const fetchFrom = gap ? 120 : 210;
  const fetchTo = gap ? 230 : 330;
  const liveX = gap ? 270 : 260;
  const screen = mode === 'error' ? 'throw → แสดงใน log' : gap ? '#1 … #5 (#6 หาย)' : '#1 … #6 (ตัด #6 ซ้ำ)';
  const screenTone = mode === 'error' || gap ? danger : success;
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="ประวัติมาทาง fetch ข้อความสดมาทาง socket">
      <Label x={14} y={socketY} size={16} anchor="start" fill={browser} weight={600}>socket</Label>
      <SketchLine seedKey={`p16/road/socket/a/${gap}`} x1={84} y1={socketY} x2={joinX - 38} y2={socketY} stroke={browser} strokeWidth={1.6} />
      <SketchLine seedKey={`p16/road/socket/b/${gap}`} x1={joinX + 38} y1={socketY} x2={446} y2={socketY} stroke={browser} strokeWidth={1.6} />
      <Label x={14} y={fetchY} size={16} anchor="start" fill={server} weight={600}>fetch</Label>
      <SketchLine seedKey="p16/road/fetch" x1={84} y1={fetchY} x2={446} y2={fetchY} stroke={server} strokeWidth={1.6} />

      <SketchRect seedKey={`p16/road/join/${gap ? 'late' : 'early'}`} x={joinX - 36} y={socketY - 20} w={72} h={40} rounded stroke={browser} strokeWidth={2.4} fill={browser} />
      <Label x={joinX} y={socketY} size={16} weight={600}>join</Label>

      {mode !== 'error' ? (
        <>
          <SketchArrow seedKey={`p16/road/live/${mode}`} x1={liveX} y1={24} x2={liveX} y2={socketY - 4} stroke={gap ? danger : data} strokeWidth={2.4} />
          <Label x={liveX + 26} y={30} size={16} fill={gap ? danger : data} weight={600}>#6</Label>
          {gap ? <Cross seedKey="p16/road/miss" x={liveX} y={socketY} /> : null}
        </>
      ) : null}

      <SketchArrow seedKey={`p16/road/get/${mode}`} x1={fetchFrom} y1={fetchY} x2={fetchTo} y2={fetchY} stroke={mode === 'error' ? danger : server} strokeWidth={2.6} />
      <Label x={(fetchFrom + fetchTo) / 2} y={fetchY - 22} size={16} fill={server} weight={600}>GET ประวัติ</Label>
      <Label x={fetchTo} y={fetchY + 26} size={16} fill={mode === 'error' ? danger : data} weight={600}>
        {mode === 'error' ? '500' : gap ? '#1–#5' : '#1–#6'}
      </Label>

      <SketchRect seedKey={`p16/road/screen/${mode}`} x={84} y={238} w={362} h={64} rounded stroke={screenTone} strokeWidth={mode === 'plain' ? 2 : 2.6} fill={mode === 'plain' ? undefined : screenTone} />
      <Label x={265} y={270} size={16} weight={600}>{mode === 'plain' ? 'หน้าจอ' : screen}</Label>
      <Label x={14} y={270} size={16} anchor="start" fill={browser} weight={600}>แท็บ</Label>
    </svg>
  );
}
