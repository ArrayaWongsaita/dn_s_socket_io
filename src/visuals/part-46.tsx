import { roleColour, SketchArrow, SketchRect } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

type Tone = 'success' | 'danger' | 'accent' | 'muted';

function Label(props: { x: number; y: number; children: string; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number }) {
  const { x, y, children, size = 18, fill = INK, anchor = 'middle', weight } = props;
  return (
    <text x={x} y={y} fontSize={size} fill={fill} textAnchor={anchor} dominantBaseline="middle" fontWeight={weight}>
      {children}
    </text>
  );
}

const colour = (tone: Tone) => (tone === 'muted' ? MUTED : roleColour(tone));

export type LedgerMode = 'overview' | 'save' | 'lost' | 'early';

type Note = [text: string, tone: Tone];

const SCENES: Record<LedgerMode, { serverNote?: Note; tableNote?: Note; create?: 'accent' | 'danger' | 'muted' }> = {
  overview: { create: 'muted' },
  save: { serverNote: ['บันทึกก่อนส่ง', 'success'], tableNote: ['1 แถว', 'success'], create: 'accent' },
  lost: { serverNote: ['ไม่เก็บ', 'danger'], tableNote: ['ว่าง', 'danger'] },
  early: { serverNote: ['create ไม่ await', 'danger'], tableNote: ['ยังไม่มีแถว', 'danger'], create: 'danger' },
};

const LABELS: Record<LedgerMode, string> = {
  overview: 'แท็บ dao ส่งข้อความขึ้น server แล้ว server เขียนลงตาราง Message และส่งเข้าห้อง',
  save: 'dao ส่งข้อความขึ้น server server เขียนหนึ่งแถวลงตาราง Message ก่อน แล้วส่งเข้าห้อง ทั้ง dao และ bob ได้รับ',
  lost: 'ข้อความไปถึงห้องแต่ไม่ได้ลงตาราง Message ตารางจึงว่าง',
  early: 'server ส่งเข้าห้องทั้งที่ create ยังไม่เสร็จ ตารางจึงยังไม่มีแถว',
};

// ข้อความหนึ่งอัน: แท็บ dao ส่งขึ้น server แล้ว server ทำสองทาง — เขียนแถวลงตาราง Message (ขวาบน) และส่ง chat:message เข้าห้อง (ล่าง)
//   save = เขียนเสร็จก่อนแล้วจึงส่ง, lost = ยังไม่เขียนลงตารางเลย, early = ส่งก่อนที่ create จะเสร็จ
export function MessageLedger({ mode = 'overview' }: { mode?: LedgerMode }) {
  const server = roleColour('primary');
  const browser = roleColour('secondary');
  const message = roleColour('accent');
  const success = roleColour('success');
  const danger = roleColour('danger');
  const scene = SCENES[mode];
  const flow = mode === 'overview' ? MUTED : message;
  const tableTone: Tone = scene.tableNote?.[1] ?? 'success';
  const tableStroke = colour(tableTone);
  const tabs = [
    { name: 'dao', x: 30 },
    { name: 'bob', x: 190 },
  ];
  const delivered = mode !== 'overview';
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label={LABELS[mode]} fontSize={18} fill={INK} textAnchor="middle" dominantBaseline="middle">
      <SketchRect seedKey="p45/server" x={70} y={18} w={170} h={70} rounded stroke={server} strokeWidth={2} />
      <Label x={155} y={scene.serverNote ? 39 : 53} weight={600}>server</Label>
      {scene.serverNote ? (
        <Label x={155} y={69} size={16} fill={colour(scene.serverNote[1])} weight={600}>{scene.serverNote[0]}</Label>
      ) : null}

      <SketchRect
        seedKey="p45/table"
        x={312}
        y={18}
        w={134}
        h={70}
        rounded
        stroke={tableStroke}
        strokeWidth={2}
        fill={tableTone === 'success' && mode === 'save' ? success : mode === 'overview' ? undefined : danger}
      />
      <Label x={379} y={39} size={16} weight={600}>ตาราง Message</Label>
      {scene.tableNote ? (
        <Label x={379} y={69} size={16} fill={colour(scene.tableNote[1])} weight={600}>{scene.tableNote[0]}</Label>
      ) : null}

      {scene.create ? (
        <>
          <SketchArrow
            seedKey="p45/create"
            x1={244}
            y1={40}
            x2={308}
            y2={40}
            stroke={colour(scene.create)}
            strokeWidth={2.4}
            dashed={scene.create === 'danger'}
          />
          <Label x={276} y={24} size={16} fill={colour(scene.create)}>create</Label>
        </>
      ) : null}

      <SketchRect seedKey="p45/room" x={14} y={196} w={336} h={92} rounded dashed stroke={server} strokeWidth={2} />
      <Label x={24} y={308} size={16} anchor="start" fill={server} weight={600}>ห้อง general</Label>

      {tabs.map((tab, index) => (
        <g key={tab.name}>
          <SketchRect
            seedKey={`p45/tab/${tab.name}`}
            x={tab.x}
            y={210}
            w={140}
            h={68}
            rounded
            stroke={browser}
            strokeWidth={delivered && index === 0 ? 2.6 : 1.8}
            fill={delivered && index === 0 ? browser : undefined}
          />
          <Label x={tab.x + 70} y={delivered ? 228 : 244} weight={600}>{tab.name}</Label>
          {delivered ? (
            <Label x={tab.x + 70} y={258} size={16} fill={message} weight={600}>สวัสดี</Label>
          ) : null}
        </g>
      ))}

      <SketchArrow seedKey="p45/up" x1={80} y1={206} x2={140} y2={92} stroke={flow} strokeWidth={mode === 'overview' ? 1.8 : 2.2} />
      <SketchArrow seedKey="p45/down/a" x1={176} y1={92} x2={130} y2={204} stroke={flow} strokeWidth={mode === 'overview' ? 1.8 : 2.2} />
      <SketchArrow seedKey="p45/down/b" x1={216} y1={92} x2={260} y2={204} stroke={flow} strokeWidth={mode === 'overview' ? 1.8 : 2.2} />
    </svg>
  );
}
