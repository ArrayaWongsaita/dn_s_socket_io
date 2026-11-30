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

function Cross({ seedKey, x, y, r = 11 }: { seedKey: string; x: number; y: number; r?: number }) {
  const danger = roleColour('danger');
  return (
    <>
      <SketchLine seedKey={`${seedKey}/1`} x1={x - r} y1={y - r} x2={x + r} y2={y + r} stroke={danger} strokeWidth={3} />
      <SketchLine seedKey={`${seedKey}/2`} x1={x + r} y1={y - r} x2={x - r} y2={y + r} stroke={danger} strokeWidth={3} />
    </>
  );
}

export type RoomsMode = 'rooms' | 'join' | 'own' | 'leave' | 'forgot' | 'say' | 'others' | 'outsider';

// ห้องที่ server จด: server ด้านบน แท็บ A B C ด้านล่าง กรอบห้อง red รอบ A B กรอบห้อง blue รอบ C
//   join = A ขอเข้า red, own = ทุกแท็บอยู่ห้อง id ของตัวเอง, leave = B ออกจาก red,
//   forgot = B ไป blue แต่ไม่ leave red (ยังได้ของ red), say = ส่งเข้าห้อง red (A B ได้ C ไม่ได้),
//   others = client.to('red') ข้ามคนส่ง (B ได้คนเดียว), outsider = C ไม่ได้อยู่ red แต่พูดเข้า red
//   trace = ลูกศรของคนส่งขึ้นไปหา server, highlight = 'server' (this.server)
export function Rooms({ mode = 'rooms', trace, highlight }: { mode?: RoomsMode; trace?: boolean; highlight?: 'server' }) {
  const server = roleColour('primary');
  const tab = roleColour('secondary');
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  const tabTop = 230;
  const tabs = [
    { name: 'A', x: 24 },
    { name: 'B', x: 170 },
    { name: 'C', x: 330 },
  ];
  const sender = mode === 'leave' || mode === 'forgot' ? 1 : mode === 'outsider' ? 2 : 0;
  const showSender = trace || mode === 'join' || mode === 'leave' || mode === 'outsider';
  const gets = (i: number) => {
    if (mode === 'say' || mode === 'forgot' || mode === 'outsider') return i < 2;
    if (mode === 'others') return i === 1;
    return false;
  };
  const skipped = (i: number) => (mode === 'say' && i === 2) || (mode === 'others' && i === 0);
  const call: Record<RoomsMode, string> = {
    rooms: '',
    join: 'A เข้าห้อง red',
    own: 'ทุกแท็บมีห้อง id ของตัวเอง',
    leave: 'B ออกจากห้อง red',
    forgot: 'B ยังได้ของห้อง red',
    say: "to('red')",
    others: "client.to('red')",
    outsider: 'C ไม่ได้อยู่ห้อง red',
  };
  const serverLit = highlight === 'server';
  const upLabel: Record<number, string> = { 0: mode === 'join' || mode === 'others' ? 'room:join' : 'room:say', 1: 'room:leave', 2: 'room:say red' };
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="ห้อง red และ blue ที่ server จัด">
      <SketchRect seedKey="p12/rooms/server" x={150} y={16} w={160} h={60} rounded stroke={server} strokeWidth={serverLit ? 3 : 2} fill={serverLit ? server : undefined} />
      <Label x={230} y={46} weight={600}>{serverLit ? 'this.server' : 'server'}</Label>

      {mode === 'own' ? (
        tabs.map((t, i) => (
          <g key={t.name}>
            <SketchRect seedKey={`p12/rooms/own/${i}`} x={t.x - 10} y={196} w={126} h={100} rounded stroke={success} strokeWidth={1.8} dashed />
            <Label x={t.x + 53} y={212} size={16} fill={success} weight={600}>{`id ของ ${t.name}`}</Label>
          </g>
        ))
      ) : (
        <>
          <SketchRect seedKey={`p12/rooms/red/${mode === 'leave' ? 'a' : 'ab'}`} x={12} y={200} w={mode === 'leave' ? 130 : 276} h={96} rounded stroke={success} strokeWidth={2} dashed />
          <Label x={22} y={312} size={16} anchor="start" fill={success} weight={600}>ห้อง red</Label>
          {mode === 'forgot' ? (
            <SketchRect seedKey="p12/rooms/blue/bc" x={160} y={208} w={292} h={80} rounded stroke={danger} strokeWidth={2} dashed />
          ) : (
            <SketchRect seedKey="p12/rooms/blue/c" x={318} y={200} w={130} h={96} rounded stroke={success} strokeWidth={2} dashed />
          )}
          <Label x={440} y={312} size={16} anchor="end" fill={mode === 'forgot' ? danger : success} weight={600}>ห้อง blue</Label>
        </>
      )}

      {tabs.map((t, i) => {
        const cx = t.x + 53;
        const received = gets(i);
        const wrong = (mode === 'forgot' && i === 1) || mode === 'outsider';
        const isSender = showSender && i === sender;
        const lit = (mode === 'join' && i === 0) || (mode === 'leave' && i === 1);
        const arrowX = 210 + i * 20;
        const end = cx + (i === 0 && showSender ? 22 : 0);
        return (
          <g key={t.name}>
            <SketchRect
              seedKey={`p12/rooms/tab/${i}`}
              x={t.x}
              y={tabTop}
              w={106}
              h={54}
              rounded
              stroke={wrong && i === sender ? danger : tab}
              strokeWidth={lit || (isSender && wrong) ? 3 : received ? 2.2 : 1.6}
              fill={lit ? (mode === 'join' ? success : tab) : received ? (wrong ? danger : accent) : undefined}
            />
            <Label x={cx} y={tabTop + 27} weight={600}>{`แท็บ ${t.name}`}</Label>
            {received ? (
              <SketchArrow seedKey={`p12/rooms/down/${mode}/${i}`} x1={arrowX} y1={82} x2={end} y2={tabTop - 6} stroke={wrong ? danger : accent} strokeWidth={2.4} />
            ) : null}
            {skipped(i) ? (
              <>
                <SketchArrow seedKey={`p12/rooms/skip/${i}`} x1={arrowX} y1={82} x2={end} y2={tabTop - 6} stroke={MUTED} strokeWidth={1.4} dashed />
                <Cross seedKey={`p12/rooms/x/${i}`} x={(arrowX + end) / 2} y={(82 + tabTop - 6) / 2} />
              </>
            ) : null}
          </g>
        );
      })}

      {showSender ? (
        <>
          {sender === 0 ? (
            <SketchArrow seedKey="p12/rooms/up/0" x1={46} y1={tabTop - 6} x2={152} y2={70} stroke={tab} strokeWidth={2.4} dashed />
          ) : sender === 1 ? (
            <SketchArrow seedKey="p12/rooms/up/1" x1={223} y1={tabTop - 6} x2={223} y2={82} stroke={tab} strokeWidth={2.4} dashed />
          ) : (
            <SketchArrow seedKey="p12/rooms/up/2" x1={363} y1={tabTop - 6} x2={308} y2={70} stroke={danger} strokeWidth={2.4} dashed />
          )}
          <Label
            x={sender === 0 ? 50 : sender === 1 ? 234 : 400}
            y={sender === 0 ? 140 : 140}
            size={16}
            anchor={sender === 1 ? 'start' : 'middle'}
            fill={sender === 2 ? danger : tab}
            weight={600}
          >
            {upLabel[sender]}
          </Label>
        </>
      ) : null}

      {call[mode] ? (
        <Label x={230} y={312} size={16} fill={mode === 'forgot' || mode === 'outsider' ? danger : mode === 'say' || mode === 'others' ? accent : success} weight={600}>
          {call[mode]}
        </Label>
      ) : null}
    </svg>
  );
}

export type AskMode = 'trace' | 'ask' | 'filter' | 'nojoin';

// ขอเข้าห้องจาก browser: แท็บ A (ซ้าย) ไม่เห็นห้อง server (ขวา) ถือ client.rooms
//   ส่ง 'room:join' ไป แล้ว ack กลับมาพร้อมรายชื่อห้อง
//   trace = ไปและกลับติดสี, ask = เน้นขาไปกับขากลับ (emitWithAck), filter = ฝั่งแท็บตัดห้อง id ของตัวเองออก,
//   nojoin = เรียก socket.join ในแท็บ ไม่มีคำสั่งนี้
export function AskRooms({ mode }: { mode?: AskMode }) {
  const server = roleColour('primary');
  const tab = roleColour('secondary');
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  const lit = mode === 'trace' || mode === 'ask' || mode === 'filter';
  const strong = mode === 'ask';
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="แท็บขอเข้าห้องจาก server แล้วได้ ack">
      <SketchRect seedKey="p12/ask/tab" x={16} y={30} w={150} h={270} rounded stroke={tab} strokeWidth={2} />
      <Label x={91} y={56} weight={600} fill={tab}>แท็บ A</Label>
      <SketchRect seedKey="p12/ask/server" x={294} y={30} w={150} h={270} rounded stroke={server} strokeWidth={2} />
      <Label x={369} y={56} weight={600} fill={server}>server</Label>

      <Label x={369} y={110} size={16} weight={600}>client.rooms</Label>
      <SketchRect seedKey="p12/ask/s-id" x={309} y={136} w={120} h={40} rounded stroke={MUTED} strokeWidth={1.4} />
      <Label x={369} y={156} size={16}>id ของ A</Label>
      <SketchRect seedKey="p12/ask/s-red" x={309} y={190} w={120} h={40} rounded stroke={success} strokeWidth={2.2} fill={success} />
      <Label x={369} y={210} size={16}>red</Label>

      <SketchArrow seedKey="p12/ask/go" x1={170} y1={120} x2={288} y2={120} stroke={lit ? tab : MUTED} strokeWidth={strong ? 3.2 : lit ? 2.4 : 1.4} dashed={!lit} />
      <Label x={229} y={100} size={16} fill={lit ? tab : MUTED} weight={600}>room:join</Label>
      <SketchArrow seedKey="p12/ask/back" x1={290} y1={250} x2={172} y2={250} stroke={lit ? accent : MUTED} strokeWidth={strong ? 3.2 : lit ? 2.4 : 1.4} dashed={!lit} />
      <Label x={231} y={272} size={16} fill={lit ? accent : MUTED} weight={600}>ack</Label>

      {mode === 'filter' ? (
        <>
          <SketchRect seedKey="p12/ask/t-id" x={31} y={136} w={120} h={40} rounded stroke={MUTED} strokeWidth={1.4} dashed />
          <Label x={91} y={156} size={16} fill={MUTED}>id ของ A</Label>
          <SketchLine seedKey="p12/ask/t-strike" x1={36} y1={156} x2={146} y2={156} stroke={danger} strokeWidth={2.6} />
          <SketchRect seedKey="p12/ask/t-red" x={31} y={190} w={120} h={40} rounded stroke={accent} strokeWidth={2.4} fill={accent} />
          <Label x={91} y={210} size={16}>red</Label>
        </>
      ) : mode === 'nojoin' ? (
        <>
          <SketchRect seedKey="p12/ask/t-join" x={31} y={150} w={120} h={44} rounded stroke={danger} strokeWidth={2.6} fill={danger} />
          <Label x={91} y={172} size={16}>socket.join</Label>
          <Cross seedKey="p12/ask/t-x" x={91} y={226} r={13} />
        </>
      ) : (
        <Label x={91} y={180} size={16} fill={MUTED}>ห้องของฉัน ?</Label>
      )}
    </svg>
  );
}
