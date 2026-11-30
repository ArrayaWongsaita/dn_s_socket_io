import { roleColour, SketchArrow, SketchRect } from '../components';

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

type EnvelopeMode = 'trace' | 'name' | 'data' | 'noreply' | 'typo' | 'next';

// ซอง: แท็บ emit ซอง [ชื่อ event | ข้อมูล] ไปหา server
//   trace = ตามซองโน้ตไปถึง server, name/data = เน้นส่วนของซอง, noreply = ทางกลับว่าง,
//   typo = ชื่อสะกดผิด ไม่มีใครรับ, next = บท 08 server ส่งกลับ
export function Envelope({ mode }: { mode?: EnvelopeMode }) {
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  const nameLit = mode === 'name' || mode === 'trace';
  const dataLit = mode === 'data' || mode === 'trace';
  const typo = mode === 'typo';
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="socket.emit ส่งซองไปหา server">
      <SketchRect seedKey="p7/env/browser" x={14} y={110} w={104} h={110} rounded stroke={browser} strokeWidth={1.8} />
      <Label x={66} y={165} weight={600}>แท็บ</Label>
      <SketchRect seedKey="p7/env/server" x={342} y={90} w={104} h={150} rounded stroke={server} strokeWidth={1.8} />
      <Label x={394} y={150} weight={600}>server</Label>
      <Label x={394} y={180} size={16} fill={MUTED}>gateway</Label>

      {nameLit || mode === 'data' ? (
        <>
          <Label x={181} y={104} size={16} fill={nameLit ? accent : MUTED} weight={600}>ชื่อ event</Label>
          <Label x={278} y={104} size={16} fill={dataLit ? accent : MUTED} weight={600}>ข้อมูล</Label>
        </>
      ) : null}
      <SketchRect seedKey="p7/env/name" x={134} y={126} w={94} h={56} stroke={typo ? danger : nameLit ? accent : INK} strokeWidth={nameLit || typo ? 3 : 1.6} fill={typo ? danger : nameLit ? accent : undefined} />
      <Label x={181} y={154} size={16} weight={600}>{typo ? 'note:sned' : 'note:send'}</Label>
      <SketchRect seedKey="p7/env/data" x={232} y={126} w={92} h={56} stroke={dataLit ? accent : INK} strokeWidth={dataLit ? 3 : 1.6} fill={dataLit ? accent : undefined} />
      <Label x={278} y={154} size={16}>{'{ text }'}</Label>

      <SketchArrow seedKey="p7/env/go" x1={124} y1={206} x2={336} y2={206} stroke={typo ? danger : mode === 'trace' ? accent : INK} strokeWidth={mode === 'trace' ? 3 : 2} />
      <Label x={230} y={226} size={16} fill={MUTED}>emit</Label>

      {mode === 'noreply' ? (
        <>
          <SketchArrow seedKey="p7/env/back" x1={336} y1={262} x2={124} y2={262} stroke={danger} strokeWidth={2.2} dashed />
          <Label x={230} y={290} size={16} fill={danger} weight={600}>ไม่มีอะไรกลับ</Label>
        </>
      ) : null}
      {typo ? <Label x={394} y={270} size={16} fill={danger} weight={600}>ไม่มีใครรับ</Label> : null}
      {mode === 'next' ? (
        <>
          <SketchArrow seedKey="p7/env/next" x1={336} y1={262} x2={124} y2={262} stroke={success} strokeWidth={3} />
          <Label x={230} y={290} size={16} fill={success} weight={600}>บท 08: server ส่งกลับ</Label>
        </>
      ) : null}
    </svg>
  );
}

type UnpackPart = 'name' | 'data' | 'socket';

// แกะซอง: ซองที่มาถึงแตกเป็น 3 ส่วน แต่ละส่วนไปที่ decorator ของมันใน gateway
//   highlight = ส่วนที่สไลด์พูดถึง, trace = ทุกส่วน, broken = ลืม @MessageBody (body ได้ socket แทน)
export function Unpack({ highlight, trace, broken }: { highlight?: UnpackPart; trace?: boolean; broken?: boolean }) {
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const rows: { key: UnpackPart; from: string; to: string; y: number }[] = [
    { key: 'name', from: 'note:send', to: '@SubscribeMessage', y: 58 },
    { key: 'data', from: '{ text }', to: '@MessageBody', y: 148 },
    { key: 'socket', from: 'socket คนส่ง', to: '@ConnectedSocket', y: 238 },
  ];
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="gateway แกะซองด้วย decorator 3 ตัว">
      <Label x={89} y={26} size={16} fill={browser} weight={600}>ซองที่มาถึง</Label>
      <Label x={343} y={26} size={16} fill={server} weight={600}>ใน gateway</Label>
      {rows.map((row) => {
        const lit = trace || highlight === row.key;
        const bad = broken && row.key === 'data';
        const stroke = bad ? danger : lit ? accent : INK;
        return (
          <g key={row.key}>
            <SketchRect seedKey={`p7/unpack/${row.key}/from`} x={14} y={row.y} w={150} h={56} rounded stroke={lit ? accent : browser} strokeWidth={lit ? 3 : 1.6} fill={lit ? accent : undefined} />
            <Label x={89} y={row.y + 28} size={16} weight={lit ? 600 : undefined}>{row.from}</Label>
            <SketchArrow seedKey={`p7/unpack/${row.key}/arrow`} x1={170} y1={row.y + 28} x2={234} y2={row.y + 28} stroke={stroke} strokeWidth={lit || bad ? 2.6 : 1.6} dashed={bad} />
            <SketchRect seedKey={`p7/unpack/${row.key}/to`} x={240} y={row.y} w={206} h={56} rounded stroke={bad ? danger : lit ? accent : server} strokeWidth={lit || bad ? 3 : 1.6} fill={bad ? danger : lit ? accent : undefined} dashed={bad} />
            <Label x={343} y={row.y + 28} size={16} weight={lit || bad ? 600 : undefined} fill={bad ? danger : INK}>{bad ? 'body ได้ socket' : row.to}</Label>
          </g>
        );
      })}
      {highlight === 'socket' ? <Label x={343} y={312} size={16} fill={accent} weight={600}>client.id = ใครส่ง</Label> : null}
    </svg>
  );
}

// ด่านตรวจ: ซอง 4 ใบมาถึง store.add ผ่านได้ใบเดียว ที่เหลือเตือนใน log
//   highlight = 'check' (ด่าน) | 'log', trace = ตามซองดีถึงกล่องโน้ต, broken = ไม่มีด่าน ซองว่างทำ handler พัง
export function Gate({ highlight, trace, broken }: { highlight?: 'check' | 'log'; trace?: boolean; broken?: boolean }) {
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  const warning = roleColour('warning');
  const chips = [
    { label: 'ไม่มี body', y: 24, good: false },
    { label: '{ text: 42 }', y: 92, good: false },
    { label: "'ข้อความ'", y: 160, good: false },
    { label: "{ text: 'ล้างจาน' }", y: 228, good: true },
  ];
  const gateLit = highlight === 'check';
  const logLit = highlight === 'log';
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="store.add ตรวจข้อมูลก่อนเก็บ">
      {chips.map((chip, i) => {
        const faded = broken && i > 0;
        const lit = (trace && chip.good) || (broken && i === 0);
        const edge = broken && i === 0 ? danger : lit ? accent : browser;
        return (
          <g key={chip.label} opacity={faded ? 0.3 : 1}>
            <SketchRect seedKey={`p7/gate/chip/${i}`} x={14} y={chip.y} w={168} h={46} rounded stroke={edge} strokeWidth={lit ? 3 : 1.6} fill={lit ? (broken ? danger : accent) : undefined} />
            <Label x={98} y={chip.y + 23} size={16} weight={lit ? 600 : undefined}>{chip.label}</Label>
            {broken ? null : chip.good ? (
              <SketchArrow seedKey={`p7/gate/go/${i}`} x1={188} y1={chip.y + 23} x2={302} y2={chip.y + 23} stroke={success} strokeWidth={trace ? 3 : 2} />
            ) : (
              <SketchArrow seedKey={`p7/gate/stop/${i}`} x1={188} y1={chip.y + 23} x2={214} y2={chip.y + 23} stroke={danger} strokeWidth={1.8} dashed />
            )}
          </g>
        );
      })}
      {broken ? (
        <>
          <SketchArrow seedKey="p7/gate/crash" x1={188} y1={47} x2={302} y2={66} stroke={danger} strokeWidth={3} />
          <SketchRect seedKey="p7/gate/missing" x={220} y={20} w={30} h={264} stroke={danger} strokeWidth={1.8} dashed />
          <Label x={235} y={308} size={16} fill={danger} weight={600}>ไม่มีด่าน</Label>
        </>
      ) : (
        <>
          <SketchRect seedKey="p7/gate/bar" x={220} y={20} w={30} h={264} stroke={gateLit ? accent : server} strokeWidth={gateLit ? 3.2 : 2} fill={gateLit ? accent : server} fillStyle="hachure" />
          <Label x={235} y={308} size={16} fill={gateLit ? accent : server} weight={600}>ด่าน store.add</Label>
          <SketchArrow seedKey="p7/gate/warn" x1={254} y1={66} x2={302} y2={66} stroke={logLit ? accent : warning} strokeWidth={logLit ? 3 : 1.8} />
        </>
      )}
      <SketchRect seedKey="p7/gate/log" x={308} y={30} w={138} h={72} rounded stroke={broken ? danger : logLit ? accent : warning} strokeWidth={logLit || broken ? 3 : 1.6} fill={broken ? danger : logLit ? accent : undefined} />
      <Label x={377} y={66} size={16} weight={600} fill={broken ? danger : INK}>{broken ? 'exception' : 'log: เตือน'}</Label>
      <g opacity={broken ? 0.3 : 1}>
        <SketchRect seedKey="p7/gate/notes" x={308} y={200} w={138} h={78} rounded stroke={trace ? accent : success} strokeWidth={trace ? 3 : 1.8} fill={trace ? accent : undefined} />
        <Label x={377} y={239} size={16} weight={600}>โน้ตที่เก็บ</Label>
      </g>
    </svg>
  );
}
