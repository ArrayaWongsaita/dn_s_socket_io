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

export type ChannelsMode = 'plain' | 'choose' | 'option' | 'missing' | 'event' | 'handler' | 'room' | 'dup';

// server เดียว สองช่อง: กรอบ server บน ช่องข่าว (ซ้าย) กับช่องกีฬา (ขวา) แต่ละช่องมี gateway และ handler 'headline'
//   แท็บ A ต่อช่องข่าว แท็บ B C ต่อช่องกีฬา
//   choose = เส้นต่อของแต่ละแท็บติดสี, option = ป้ายชื่อช่องกีฬาเน้น, missing = แท็บ C ต่อช่องที่ไม่มี (Invalid namespace),
//   event = B ส่ง headline แล้วถึงแค่ B C, handler = ชิป 'headline' สองช่องเน้น, room = ห้องข้างในช่องกีฬา,
//   dup = ก๊อป decorator: สองกรอบชื่อช่องข่าว
export function Channels({ mode = 'plain' }: { mode?: ChannelsMode }) {
  const server = roleColour('primary');
  const tab = roleColour('secondary');
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  const frames = [
    { key: 'news', x: 24, name: '/lesson13-news', gateway: 'NewsGateway' },
    { key: 'sports', x: 238, name: mode === 'dup' ? '/lesson13-news' : '/lesson13-sports', gateway: 'SportsGateway' },
  ];
  const tabs = [
    { name: 'A', x: 30, to: 0 },
    { name: 'B', x: 175, to: 1 },
    { name: 'C', x: 320, to: 1 },
  ];
  const tabTop = 236;
  const footer: Record<ChannelsMode, { text: string; fill: string }> = {
    plain: { text: 'server เดียว สองช่อง', fill: server },
    choose: { text: "io(url + '/lesson13-…')", fill: tab },
    option: { text: "namespace: 'lesson13-sports'", fill: accent },
    missing: { text: 'connect_error: Invalid namespace', fill: danger },
    event: { text: 'headline:new ถึงแค่ช่องกีฬา', fill: accent },
    handler: { text: "ชื่อเดียวกัน คนละ handler", fill: accent },
    room: { text: 'ห้องอยู่ข้างในช่อง', fill: success },
    dup: { text: 'สอง gateway ช่องเดียว', fill: danger },
  };
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="server เดียว มีช่องข่าวและช่องกีฬา">
      <SketchRect seedKey="p13/ch/server" x={12} y={12} w={436} h={160} rounded stroke={server} strokeWidth={2} />
      {frames.map((f, i) => {
        const broken = mode === 'dup' && i === 1;
        const nameLit = mode === 'option' && i === 1;
        const lit = mode === 'event' && i === 1;
        const chipLit = mode === 'handler' || (mode === 'event' && i === 1);
        const cx = f.x + 99;
        return (
          <g key={f.key}>
            <SketchRect
              seedKey={`p13/ch/frame/${f.key}`}
              x={f.x}
              y={26}
              w={198}
              h={134}
              rounded
              dashed
              stroke={broken ? danger : lit ? accent : server}
              strokeWidth={broken || lit ? 2.6 : 1.6}
            />
            {nameLit ? <SketchRect seedKey={`p13/ch/name/${f.key}`} x={f.x + 12} y={34} w={174} h={32} rounded stroke={accent} strokeWidth={2.6} fill={accent} /> : null}
            <Label x={cx} y={50} size={16} weight={600} fill={broken ? danger : nameLit ? INK : server}>{f.name}</Label>
            {mode === 'room' && i === 1 ? (
              <>
                <SketchRect seedKey="p13/ch/room/red" x={f.x + 12} y={82} w={82} h={60} rounded dashed stroke={success} strokeWidth={2} fill={success} />
                <Label x={f.x + 53} y={112} size={16}>ห้อง red</Label>
                <SketchRect seedKey="p13/ch/room/blue" x={f.x + 104} y={82} w={82} h={60} rounded dashed stroke={success} strokeWidth={2} fill={success} />
                <Label x={f.x + 145} y={112} size={16}>ห้อง blue</Label>
              </>
            ) : (
              <>
                <SketchRect seedKey={`p13/ch/gw/${f.key}`} x={f.x + 16} y={74} w={166} h={36} rounded stroke={broken ? danger : server} strokeWidth={1.6} />
                <Label x={cx} y={92} size={16}>{f.gateway}</Label>
                <SketchRect
                  seedKey={`p13/ch/chip/${f.key}`}
                  x={f.x + 44}
                  y={118}
                  w={110}
                  h={32}
                  rounded
                  stroke={chipLit ? accent : MUTED}
                  strokeWidth={chipLit ? 2.6 : 1.4}
                  fill={chipLit ? accent : undefined}
                />
                <Label x={cx} y={134} size={16}>'headline'</Label>
              </>
            )}
          </g>
        );
      })}

      {mode === 'missing' ? (
        <>
          <SketchRect seedKey="p13/ch/weather" x={286} y={182} w={162} h={36} rounded dashed stroke={danger} strokeWidth={2.4} />
          <Label x={367} y={200} size={16} fill={danger} weight={600}>/lesson13-weather</Label>
        </>
      ) : null}

      {tabs.map((t, i) => {
        const cx = t.x + 55;
        const lost = mode === 'missing' && i === 2;
        const dupLost = mode === 'dup' && i > 0;
        const target = frames[t.to];
        const tx = lost ? 367 : target.x + 99 + (i === 2 ? 40 : i === 1 ? -40 : 0);
        const ty = lost ? 222 : 164;
        const chosen = mode === 'choose';
        const gets = mode === 'event' && i > 0;
        const sender = mode === 'event' && i === 1;
        return (
          <g key={t.name}>
            <SketchRect
              seedKey={`p13/ch/tab/${i}`}
              x={t.x}
              y={tabTop}
              w={110}
              h={56}
              rounded
              stroke={lost || dupLost ? danger : tab}
              strokeWidth={chosen || gets ? 2.4 : 1.6}
              fill={gets ? accent : chosen ? tab : undefined}
            />
            <Label x={cx} y={tabTop + 28} weight={600}>{`แท็บ ${t.name}`}</Label>
            {sender ? (
              <SketchArrow seedKey="p13/ch/up" x1={cx - 20} y1={tabTop - 4} x2={277} y2={166} stroke={tab} strokeWidth={2.4} dashed />
            ) : (
            <SketchLine
              seedKey={`p13/ch/link/${i}`}
              x1={cx}
              y1={tabTop - 4}
              x2={tx}
              y2={ty}
              stroke={lost || dupLost ? danger : chosen ? tab : MUTED}
              strokeWidth={chosen ? 2.6 : 1.4}
              dashed={lost || dupLost}
            />
            )}
            {lost ? <Cross seedKey="p13/ch/x" x={(cx + tx) / 2} y={(tabTop - 4 + ty) / 2} /> : null}
            {gets ? (
              <SketchArrow seedKey={`p13/ch/down/${i}`} x1={i === 1 ? 300 : 360} y1={166} x2={i === 1 ? cx + 26 : cx} y2={tabTop - 6} stroke={accent} strokeWidth={2.4} />
            ) : null}
            {sender ? <Label x={225} y={196} size={16} fill={tab} weight={600} anchor="end">headline</Label> : null}
          </g>
        );
      })}
      {mode === 'dup' ? <Cross seedKey="p13/ch/dupx" x={300} y={204} /> : null}

      <Label x={230} y={314} size={16} fill={footer[mode].fill} weight={600}>{footer[mode].text}</Label>
    </svg>
  );
}

export type OneLineMode = 'plain' | 'trace' | 'manager' | 'two' | 'next';

// แท็บเดียว สองช่อง: socket news และ sports ในแท็บ → Manager → สายเส้นเดียว → server
//   trace = headline ของ sports วิ่งผ่าน Manager ลงสาย, manager = กล่อง Manager เน้น (socket.io),
//   two = forceNew / สร้างช่องเดิมซ้ำ: สอง Manager สองสาย, next = บท 14 ด่าน auth บนสาย
export function OneLine({ mode = 'plain' }: { mode?: OneLineMode }) {
  const server = roleColour('primary');
  const tab = roleColour('secondary');
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  const two = mode === 'two';
  const sockets = [
    { key: 'news', y: 80 },
    { key: 'sports', y: 196 },
  ];
  const managers = two ? [{ y: 74 }, { y: 190 }] : [{ y: 124 }];
  const mh = two ? 66 : 82;
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="socket สองช่องบนสายเส้นเดียว">
      <SketchRect seedKey="p13/ol/tab" x={12} y={24} w={140} h={270} rounded stroke={tab} strokeWidth={2} />
      <Label x={82} y={48} weight={600} fill={tab}>แท็บ</Label>
      {sockets.map((s, i) => {
        const lit = mode === 'trace' && i === 1;
        const m = managers[two ? i : 0];
        return (
          <g key={s.key}>
            <SketchRect seedKey={`p13/ol/sock/${s.key}`} x={26} y={s.y} w={112} h={54} rounded stroke={lit ? accent : tab} strokeWidth={lit ? 2.6 : 1.6} fill={lit ? accent : undefined} />
            <Label x={82} y={s.y + 27} size={16}>{s.key}</Label>
            <SketchLine seedKey={`p13/ol/link/${s.key}`} x1={140} y1={s.y + 27} x2={180} y2={m.y + mh / 2} stroke={lit ? accent : MUTED} strokeWidth={lit ? 2.6 : 1.4} />
          </g>
        );
      })}
      {managers.map((m, i) => {
        const lit = mode === 'manager';
        const pipeLit = mode === 'trace';
        const bad = two;
        return (
          <g key={`m${i}`}>
            <SketchRect seedKey={`p13/ol/mgr/${i}`} x={180} y={m.y} w={100} h={mh} rounded stroke={bad ? danger : server} strokeWidth={lit || bad ? 2.8 : 1.8} fill={lit ? server : undefined} />
            <Label x={230} y={m.y + mh / 2} size={16} weight={600}>Manager</Label>
            <SketchLine seedKey={`p13/ol/pipe/${i}`} x1={280} y1={m.y + mh / 2} x2={350} y2={m.y + mh / 2} stroke={bad ? danger : pipeLit ? accent : server} strokeWidth={6} />
          </g>
        );
      })}
      {mode === 'next' ? (
        <>
          <SketchRect seedKey="p13/ol/gate" x={300} y={140} w={30} h={50} rounded stroke={success} strokeWidth={2.6} fill={success} />
          <Label x={315} y={118} size={16} fill={success} weight={600}>auth</Label>
        </>
      ) : null}
      {mode === 'trace' ? <Label x={315} y={192} size={16} fill={accent} weight={600}>headline</Label> : null}
      <SketchRect seedKey="p13/ol/server" x={350} y={two ? 60 : 110} w={98} h={two ? 210 : 110} rounded stroke={server} strokeWidth={2} />
      <Label x={399} y={165} weight={600}>server</Label>
      <Label x={230} y={314} size={16} fill={two ? danger : mode === 'next' ? success : mode === 'manager' ? server : accent} weight={600}>
        {two ? 'สอง Manager = สองสาย' : mode === 'next' ? 'บท 14: ตรวจตอน handshake' : mode === 'manager' ? 'socket.io = Manager ตัวนี้' : 'สองช่อง สายเดียว'}
      </Label>
    </svg>
  );
}
