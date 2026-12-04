import { roleColour, SketchArrow, SketchEllipse, SketchLine, SketchRect } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

function Label(props: { x: number; y: number; children: string; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number }) {
  const { x, y, children, size = 17, fill = INK, anchor = 'middle', weight } = props;
  return (
    <text x={x} y={y} fontSize={size} fill={fill} textAnchor={anchor} dominantBaseline="central" fontWeight={weight}>
      {children}
    </text>
  );
}

function Dot(props: { x: number; y: number; n: number }) {
  const accent = roleColour('accent');
  return (
    <g>
      <SketchEllipse seedKey={`p46/dot/${props.n}`} cx={props.x} cy={props.y} w={24} h={24} stroke={accent} strokeWidth={2} fill={accent} />
      <Label x={props.x} y={props.y + 1} size={16} weight={700}>{String(props.n)}</Label>
    </g>
  );
}

export type LedgerStep = 'lost' | 'save' | 'kept' | 'numbered' | 'waiting';
export type LedgerHighlight = 'table' | 'create';
export type LedgerWrong = 'early' | 'partial';

const TABS = [
  { name: 'A', x: 30 },
  { name: 'B', x: 180 },
];

/**
 * One drawing for the whole Part: tab A sends chat:send up to the server, the server writes a row into the Message
 * table (top right) and sends chat:message down into the room (bottom). Every element sits in the same place on every
 * slide. `step` grows the picture: lost (no table, refresh), save (table + row), kept (row stays after refresh),
 * numbered (dots 1–5), waiting (row in progress, emit not yet). `highlight` lights the table or the create arrow.
 * `wrong="early"` draws the emit before the row exists; `wrong="partial"` draws a row with only text.
 */
export function MessageLedger({
  step = 'save',
  highlight,
  wrong,
}: {
  step?: LedgerStep;
  highlight?: LedgerHighlight;
  wrong?: LedgerWrong;
}) {
  const server = roleColour('primary');
  const browser = roleColour('secondary');
  const message = roleColour('accent');
  const success = roleColour('success');
  const danger = roleColour('danger');
  const neutral = roleColour('neutral');

  const lost = step === 'lost' && !wrong;
  const kept = step === 'kept' && !wrong;
  const waiting = step === 'waiting' && !wrong;
  const numbered = step === 'numbered' && !wrong;
  const early = wrong === 'early';
  const partial = wrong === 'partial';

  const tableShown = !lost;
  const saved = !lost && !waiting && !early && !partial;
  const tableTone = early || partial ? danger : saved ? success : message;
  const tableFill = early || partial ? danger : saved ? success : waiting ? message : undefined;
  const roomEmpty = lost || kept || partial;
  const roomTone = roomEmpty ? danger : server;
  const delivered = !roomEmpty && !waiting;
  const requestTone = lost || kept ? neutral : message;
  const messageTone = partial || waiting ? danger : lost || kept ? neutral : message;
  const createTone = early || partial ? danger : message;
  const serverNote = early
    ? 'create ไม่ await'
    : partial
      ? 'data ไม่ครบ'
      : lost
        ? 'ไม่เก็บ'
        : kept
          ? 'บันทึกแล้ว'
          : waiting
            ? 'กำลังเขียน'
            : 'บันทึกก่อนส่ง';
  const serverTone = early || partial || lost ? danger : waiting ? message : success;
  const createNote = early ? 'ค้าง' : partial ? 'ขาด' : '';
  const messageLine = partial ? 'ไม่ถึงห้อง' : waiting ? 'ยังไม่ส่ง' : 'A: สวัสดี';
  const messageLineTone = partial || waiting ? danger : lost || kept ? MUTED : INK;
  const roomNote = delivered ? 'สวัสดี' : waiting ? 'รอ…' : 'ว่าง';
  const roomNoteTone = delivered ? message : danger;

  return (
    <svg
      viewBox="0 0 460 330"
      className="rs-figure"
      role="img"
      aria-label={
        early
          ? 'แท็บได้ chat:message ก่อน create จะเสร็จ ตาราง Message ยังว่าง'
          : partial
            ? 'แถวในตารางขาด user กับ room create error และข้อความไม่ถึงห้อง'
            : lost
              ? 'ข้อความไปถึงห้องแล้วรีเฟรช ห้องว่าง และยังไม่มีตาราง Message'
              : kept
                ? 'หลังรีเฟรชห้องว่าง แต่แถวในตาราง Message ยังอยู่'
                : waiting
                  ? 'เซิร์ฟเวอร์กำลังเขียนแถวลงตารางและยังไม่ส่ง chat:message'
                  : 'เซิร์ฟเวอร์เขียนหนึ่งแถวลงตาราง Message ก่อนส่ง chat:message ให้แท็บ A และ B'
      }
      textAnchor="middle"
      dominantBaseline="central"
      fontSize={17}
    >
      <SketchRect seedKey="p46/server" x={56} y={14} w={164} h={64} rounded stroke={server} strokeWidth={2} />
      <Label x={138} y={34} size={18} weight={600}>server</Label>
      <Label x={138} y={60} size={16} fill={serverTone} weight={600}>{serverNote}</Label>

      {tableShown ? (
        <g>
          <SketchRect
            seedKey="p46/table"
            x={300}
            y={14}
            w={146}
            h={116}
            rounded
            stroke={tableTone}
            strokeWidth={highlight === 'table' ? 2.8 : 2}
            fill={tableFill}
          />
          <Label x={373} y={32} size={16} weight={600} fill={early || partial ? danger : INK}>ตาราง Message</Label>
          {early ? (
            <Label x={373} y={74} size={16} fill={danger}>ยังไม่มีแถว</Label>
          ) : (
            <g>
              <Label x={318} y={58} size={16} anchor="start" fill={INK}>text</Label>
              <Label x={370} y={58} size={16} anchor="start" fill={INK}>สวัสดี</Label>
              <Label x={318} y={82} size={16} anchor="start" fill={partial ? danger : INK}>user</Label>
              <Label x={370} y={82} size={16} anchor="start" fill={partial ? danger : INK}>{partial ? '—' : 'A'}</Label>
              <Label x={318} y={106} size={16} anchor="start" fill={partial ? danger : INK}>room</Label>
              <Label x={370} y={106} size={16} anchor="start" fill={partial ? danger : INK}>{partial ? '—' : 'general'}</Label>
            </g>
          )}
          {kept ? <Label x={373} y={146} size={16} fill={success} weight={600}>ยังอยู่</Label> : null}
        </g>
      ) : null}

      {!lost ? (
        <g>
          <SketchArrow
            seedKey="p46/create"
            x1={224}
            y1={46}
            x2={296}
            y2={46}
            stroke={createTone}
            strokeWidth={highlight === 'create' || early || partial || waiting ? 2.8 : 2}
            dashed={early}
          />
          <Label x={264} y={30} size={16} fill={createTone} weight={600}>create</Label>
          {createNote ? <Label x={260} y={64} size={16} fill={danger} weight={600}>{createNote}</Label> : null}
        </g>
      ) : null}

      {numbered || waiting ? (
        <g>
          <SketchLine seedKey="p46/await" x1={248} y1={58} x2={272} y2={58} stroke={message} strokeWidth={2.4} />
          <Label x={260} y={92} size={16} fill={message} weight={600}>await</Label>
        </g>
      ) : null}

      <SketchLine seedKey="p46/send-up-low" x1={100} y1={232} x2={100} y2={194} stroke={requestTone} strokeWidth={2.2} />
      <SketchArrow seedKey="p46/send-up" x1={100} y1={140} x2={100} y2={82} stroke={requestTone} strokeWidth={2.2} />
      <SketchRect
        seedKey="p46/send"
        x={40}
        y={140}
        w={120}
        h={54}
        rounded
        stroke={requestTone}
        strokeWidth={2}
        fill={requestTone === message ? message : undefined}
      />
      <Label x={100} y={154} size={16} weight={600}>chat:send</Label>
      <Label x={100} y={180} size={16}>A · general</Label>

      <SketchArrow
        seedKey="p46/emit-in"
        x1={226}
        y1={82}
        x2={226}
        y2={108}
        stroke={messageTone}
        strokeWidth={2.2}
        dashed={waiting || partial}
      />
      <SketchRect
        seedKey="p46/message"
        x={164}
        y={110}
        w={124}
        h={52}
        rounded
        stroke={messageTone}
        strokeWidth={2}
        fill={delivered ? message : undefined}
      />
      <Label x={226} y={124} size={16} weight={600}>chat:message</Label>
      <Label x={226} y={150} size={16} fill={messageLineTone}>{messageLine}</Label>
      <SketchArrow
        seedKey="p46/emit-down"
        x1={226}
        y1={162}
        x2={226}
        y2={210}
        stroke={messageTone}
        strokeWidth={2.2}
        dashed={waiting || partial}
      />

      <SketchRect seedKey="p46/room" x={14} y={214} w={336} h={100} rounded dashed stroke={roomTone} strokeWidth={2} />
      <Label x={403} y={306} size={16} fill={roomTone} weight={600}>ห้อง general</Label>
      {TABS.map((tab) => (
        <g key={tab.name}>
          <SketchRect
            seedKey={`p46/tab/${tab.name}`}
            x={tab.x}
            y={232}
            w={130}
            h={60}
            rounded
            stroke={browser}
            strokeWidth={2}
            fill={delivered ? browser : undefined}
          />
          <Label x={tab.x + 65} y={248} size={17} weight={600}>{`แท็บ ${tab.name}`}</Label>
          <Label x={tab.x + 65} y={274} size={16} fill={roomNoteTone}>{roomNote}</Label>
        </g>
      ))}

      {lost || kept ? (
        <g>
          <Label x={403} y={234} size={16} fill={danger} weight={600}>รีเฟรช</Label>
          <SketchArrow seedKey="p46/refresh" x1={403} y1={248} x2={356} y2={274} stroke={danger} strokeWidth={2} />
        </g>
      ) : null}

      {numbered ? (
        <g>
          <Dot x={446} y={16} n={1} />
          <Dot x={232} y={24} n={2} />
          <Dot x={432} y={58} n={3} />
          <Dot x={300} y={82} n={4} />
          <Dot x={300} y={108} n={5} />
          <Dot x={232} y={58} n={6} />
        </g>
      ) : null}
    </svg>
  );
}
