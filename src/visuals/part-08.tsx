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

type OneTabMode = 'trace' | 'client' | 'others' | 'return' | 'next';

// สายต่อแท็บ: server ถือ socket หนึ่งตัวต่อหนึ่งแท็บ (A B C) client.emit ส่งซองในสาย A สายเดียว
//   trace = ตามซองไปถึงแท็บ A, client = เน้น socket A, others = สาย B C ไม่ได้อะไร,
//   return = return แทน emit (สาย A ว่าง), next = บท 09 คำตอบผูกกับคำถาม (ack)
export function OneTab({ mode }: { mode?: OneTabMode }) {
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  const rows = [
    { key: 'A', y: 80 },
    { key: 'B', y: 180 },
    { key: 'C', y: 280 },
  ];
  const lit = mode === 'trace';
  const showEnvelope = mode !== 'return' && mode !== 'next';
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="client.emit ส่งหาแท็บเดียว">
      <SketchRect seedKey="p8/one/server" x={14} y={14} w={140} h={302} rounded stroke={server} strokeWidth={1.8} />
      <Label x={84} y={34} size={16} weight={600} fill={server}>server</Label>
      {rows.map((row, i) => {
        const isA = i === 0;
        const chipLit = isA && (mode === 'client' || mode === 'trace');
        const quiet = !isA && mode === 'others';
        return (
          <g key={row.key}>
            <SketchRect
              seedKey={`p8/one/chip/${row.key}`}
              x={34}
              y={row.y - 20}
              w={100}
              h={40}
              rounded
              stroke={chipLit ? accent : server}
              strokeWidth={chipLit ? 3 : 1.4}
              fill={chipLit ? accent : undefined}
            />
            <Label x={84} y={row.y} size={16} weight={chipLit ? 600 : undefined}>{`socket ${row.key}`}</Label>
            {isA && mode === 'next' ? null : <SketchLine seedKey={`p8/one/wire/${row.key}`} x1={138} y1={row.y} x2={isA && showEnvelope ? 158 : isA && mode === 'return' ? 168 : 338} y2={row.y} stroke={quiet ? MUTED : INK} strokeWidth={1.2} dashed={quiet} />}
            <SketchRect seedKey={`p8/one/tab/${row.key}`} x={340} y={row.y - 30} w={106} h={60} rounded stroke={quiet ? MUTED : browser} strokeWidth={1.8} />
            <Label x={393} y={row.y} weight={600} fill={quiet ? MUTED : INK}>{`แท็บ ${row.key}`}</Label>
            {quiet ? <Label x={240} y={row.y - 18} size={16} fill={MUTED}>ไม่ได้อะไร</Label> : null}
          </g>
        );
      })}
      {showEnvelope ? (
        <>
          <SketchRect seedKey="p8/one/name" x={158} y={57} w={116} h={46} stroke={lit ? accent : INK} strokeWidth={lit ? 3 : 1.6} fill={lit ? accent : undefined} />
          <Label x={216} y={80} size={16} weight={600}>whoami:reply</Label>
          <SketchRect seedKey="p8/one/data" x={278} y={57} w={56} h={46} stroke={lit ? accent : INK} strokeWidth={lit ? 3 : 1.6} fill={lit ? accent : undefined} />
          <Label x={306} y={80} size={16}>{'{ id }'}</Label>
          <Label x={246} y={124} size={16} fill={lit ? accent : MUTED} weight={600}>client.emit →</Label>
        </>
      ) : null}
      {mode === 'return' ? (
        <>
          <SketchRect seedKey="p8/one/ret" x={168} y={58} w={96} h={44} rounded stroke={danger} strokeWidth={2.6} fill={danger} />
          <Label x={216} y={80} size={16} weight={600}>return</Label>
          <SketchLine seedKey="p8/one/ret/rest" x1={266} y1={80} x2={338} y2={80} stroke={MUTED} strokeWidth={1.2} dashed />
          <Label x={246} y={124} size={16} fill={danger} weight={600}>ไม่มี event ในสาย</Label>
        </>
      ) : null}
      {mode === 'next' ? (
        <>
          <SketchArrow seedKey="p8/one/ask" x1={336} y1={68} x2={142} y2={68} stroke={INK} strokeWidth={1.8} />
          <SketchArrow seedKey="p8/one/ack" x1={142} y1={96} x2={336} y2={96} stroke={success} strokeWidth={3} />
          <Label x={240} y={124} size={16} fill={success} weight={600}>บท 09: คำตอบของคำถามนั้น</Label>
        </>
      ) : null}
    </svg>
  );
}

// สองจังหวะ: เส้นเวลาแท็บ A (ซ้าย) กับ server (ขวา)
//   1 connect → ← welcome (handleConnection)   2 hello → ← hello:reply (handler ของ hello)
//   highlight = คู่ที่สไลด์พูดถึง, trace = เน้นสองซองที่ server ส่ง, typo = ซองสุดท้ายชื่อไม่ตรง
export function Moments({ highlight, trace, typo }: { highlight?: 'connect' | 'reply'; trace?: boolean; typo?: boolean }) {
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const tabX = 50;
  const serverX = 280;
  const arrows = [
    { y: 82, label: 'connect', toServer: true, pair: 'connect' },
    { y: 132, label: 'welcome', toServer: false, pair: 'connect' },
    { y: 212, label: 'hello', toServer: true, pair: 'reply' },
    { y: 262, label: typo ? 'hello-reply' : 'hello:reply', toServer: false, pair: 'reply' },
  ];
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="server ส่งได้สองจังหวะ">
      <SketchRect seedKey="p8/mom/tab" x={tabX - 38} y={14} w={76} h={36} rounded stroke={browser} strokeWidth={1.8} />
      <Label x={tabX} y={32} size={16} weight={600}>แท็บ A</Label>
      <SketchRect seedKey="p8/mom/server" x={serverX - 40} y={14} w={80} h={36} rounded stroke={server} strokeWidth={1.8} />
      <Label x={serverX} y={32} size={16} weight={600}>server</Label>
      <SketchLine seedKey="p8/mom/life/tab" x1={tabX} y1={52} x2={tabX} y2={316} stroke={browser} strokeWidth={1.2} dashed />
      <SketchLine seedKey="p8/mom/life/server" x1={serverX} y1={52} x2={serverX} y2={316} stroke={server} strokeWidth={1.2} dashed />
      {arrows.map((arrow, i) => {
        const bad = typo && i === 3;
        const fromServer = !arrow.toServer;
        const lit = (trace && fromServer) || highlight === arrow.pair;
        const stroke = bad ? danger : lit ? accent : fromServer ? INK : MUTED;
        const [x1, x2] = arrow.toServer ? [tabX + 6, serverX - 6] : [serverX - 6, tabX + 6];
        return (
          <g key={arrow.label}>
            <SketchArrow seedKey={`p8/mom/a${i}`} x1={x1} y1={arrow.y} x2={x2} y2={arrow.y} stroke={stroke} strokeWidth={lit || bad ? 3 : 1.6} dashed={bad} />
            <Label x={(tabX + serverX) / 2} y={arrow.y - 16} size={16} fill={bad ? danger : lit ? accent : fromServer ? INK : MUTED} weight={fromServer ? 600 : undefined}>
              {arrow.label}
            </Label>
          </g>
        );
      })}
      <Label x={372} y={107} size={16} fill={highlight === 'connect' ? accent : MUTED} weight={highlight === 'connect' ? 600 : undefined}>handleConnection</Label>
      <Label x={372} y={237} size={16} fill={highlight === 'reply' ? accent : MUTED} weight={highlight === 'reply' ? 600 : undefined}>handler hello</Label>
      {typo ? <Label x={165} y={300} size={16} fill={danger} weight={600}>แท็บฟัง hello:reply: เงียบ</Label> : null}
    </svg>
  );
}

type EarMode = 'trace' | 'on' | 'off' | 'once' | 'late';

// เส้นตาย 2 วินาที: แท็บส่ง hello แล้วได้ hello:reply ทัน (บน) หรือ server เงียบจนครบเวลา (ล่าง)
//   focus = reply เน้นทางที่ได้คำตอบ, timeout เน้นเส้นตายกับทางที่ reject
export function Deadline({ focus }: { focus?: 'reply' | 'timeout' }) {
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  const replyLit = focus === 'reply';
  const timeoutLit = focus === 'timeout';
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="รอ hello:reply ไม่เกิน 2 วินาที">
      <SketchRect seedKey="p8/dead/tab" x={28} y={8} w={84} h={36} rounded stroke={browser} strokeWidth={1.8} />
      <Label x={70} y={27} size={16} weight={600}>แท็บ</Label>
      <SketchRect seedKey="p8/dead/server" x={348} y={8} w={84} h={36} rounded stroke={server} strokeWidth={1.8} />
      <Label x={390} y={27} size={16} weight={600}>server</Label>
      <SketchLine seedKey="p8/dead/life/tab" x1={70} y1={46} x2={70} y2={318} stroke={browser} strokeWidth={1.2} dashed />
      <SketchLine seedKey="p8/dead/life/server" x1={390} y1={46} x2={390} y2={318} stroke={server} strokeWidth={1.2} dashed />
      <SketchLine seedKey="p8/dead/split" x1={16} y1={178} x2={444} y2={178} stroke={MUTED} strokeWidth={1} dashed />
      <SketchArrow seedKey="p8/dead/ask1" x1={76} y1={92} x2={384} y2={92} stroke={INK} strokeWidth={1.6} />
      <Label x={230} y={74} size={16}>hello</Label>
      <SketchArrow seedKey="p8/dead/reply" x1={384} y1={134} x2={76} y2={134} stroke={replyLit ? accent : INK} strokeWidth={replyLit ? 3 : 1.6} />
      <Label x={230} y={116} size={16} fill={replyLit ? accent : INK} weight={replyLit ? 600 : undefined}>hello:reply</Label>
      <Label x={230} y={160} size={16} fill={replyLit ? accent : success} weight={600}>resolve + off</Label>
      <SketchArrow seedKey="p8/dead/ask2" x1={76} y1={216} x2={384} y2={216} stroke={INK} strokeWidth={1.6} />
      <Label x={230} y={198} size={16}>hello</Label>
      <SketchLine seedKey="p8/dead/deadline" x1={70} y1={258} x2={390} y2={258} stroke={danger} strokeWidth={timeoutLit ? 3.5 : 2.2} dashed />
      <Label x={230} y={240} size={16} fill={danger} weight={600}>2 วินาที</Label>
      <SketchLine seedKey="p8/dead/x1" x1={382} y1={250} x2={398} y2={266} stroke={danger} strokeWidth={2.4} />
      <SketchLine seedKey="p8/dead/x2" x1={382} y1={266} x2={398} y2={250} stroke={danger} strokeWidth={2.4} />
      <Label x={230} y={296} size={16} fill={danger} weight={600}>reject + off</Label>
    </svg>
  );
}

// หูฟัง: เส้นเวลาในแท็บ 4 ช่อง กับ welcome ที่ server ส่งลงมา
//   ปกติ: on → connect → welcome ✓ → off,  once: once → connect → welcome ✓ → ถอดเอง,
//   late: connect → welcome หายไป → on (ช้าไป) → รอเปล่า
//   trace = ตาม welcome ไปถึงฟังก์ชัน, on/off = เน้นช่องนั้น
export function Ear({ mode }: { mode?: EarMode }) {
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  const late = mode === 'late';
  const once = mode === 'once';
  type Box = { label: string; note: string; colour?: string; lit?: boolean; dashed?: boolean };
  const boxes: Box[] = late
    ? [
        { label: 'connect', note: 'ต่อติด' },
        { label: 'welcome', note: 'หายไป', colour: danger, lit: true, dashed: true },
        { label: 'on', note: 'ช้าไป', colour: danger },
        { label: '…', note: 'รอเปล่า', colour: MUTED, dashed: true },
      ]
    : [
        { label: once ? 'once' : 'on', note: 'ฝากฟัง', lit: mode === 'on' || once },
        { label: 'connect', note: 'ต่อติด' },
        { label: 'welcome', note: 'มีคนรับ', colour: success, lit: mode === 'trace' },
        { label: once ? 'ถอดเอง' : 'off', note: 'เลิกฟัง', colour: once ? success : undefined, lit: mode === 'off' || once, dashed: once },
      ];
  const welcomeAt = late ? 1 : 2;
  const xs = [14, 128, 242, 356];
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="socket.on ฟังไว้ก่อน event มาถึง">
      <SketchRect seedKey="p8/ear/server" x={xs[welcomeAt] - 4} y={14} w={98} h={44} rounded stroke={server} strokeWidth={1.8} />
      <Label x={xs[welcomeAt] + 45} y={36} size={16} weight={600}>server</Label>
      <SketchArrow seedKey={`p8/ear/drop/${welcomeAt}`} x1={xs[welcomeAt] + 45} y1={62} x2={xs[welcomeAt] + 45} y2={136} stroke={late ? danger : mode === 'trace' ? accent : INK} strokeWidth={mode === 'trace' || late ? 3 : 1.8} />
      <Label x={40} y={108} size={16} fill={browser} weight={600}>แท็บ</Label>
      <SketchRect seedKey="p8/ear/tab" x={6} y={126} w={448} h={86} rounded stroke={browser} strokeWidth={1.4} />
      {boxes.map((box, i) => {
        const colour = box.lit ? (box.colour ?? accent) : (box.colour ?? INK);
        return (
          <g key={`${box.label}-${i}`}>
            <SketchRect seedKey={`p8/ear/b${i}`} x={xs[i]} y={144} w={90} h={50} rounded stroke={colour} strokeWidth={box.lit ? 3 : 1.6} fill={box.lit ? colour : undefined} dashed={box.dashed} />
            <Label x={xs[i] + 45} y={169} size={16} weight={600}>{box.label}</Label>
            <Label x={xs[i] + 45} y={234} size={16} fill={box.colour ?? MUTED}>{box.note}</Label>
            {i < 3 ? <SketchArrow seedKey={`p8/ear/t${i}`} x1={xs[i] + 92} y1={169} x2={xs[i + 1] - 2} y2={169} stroke={MUTED} strokeWidth={1.2} /> : null}
          </g>
        );
      })}
      <Label x={230} y={300} size={16} fill={MUTED}>เวลาในแท็บ →</Label>
    </svg>
  );
}
