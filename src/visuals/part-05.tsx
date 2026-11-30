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

// กากบาทเล็กๆ ที่จุด (x, y)
function Cross({ seed, x, y, r = 11, stroke }: { seed: string; x: number; y: number; r?: number; stroke: string }) {
  return (
    <>
      <SketchLine seedKey={`${seed}/1`} x1={x - r} y1={y - r} x2={x + r} y2={y + r} stroke={stroke} strokeWidth={3} />
      <SketchLine seedKey={`${seed}/2`} x1={x + r} y1={y - r} x2={x - r} y2={y + r} stroke={stroke} strokeWidth={3} />
    </>
  );
}

// เครื่องหมายถูกเล็กๆ ที่จุด (x, y)
function Tick({ seed, x, y, stroke }: { seed: string; x: number; y: number; stroke: string }) {
  return (
    <>
      <SketchLine seedKey={`${seed}/1`} x1={x - 12} y1={y} x2={x - 3} y2={y + 10} stroke={stroke} strokeWidth={3} />
      <SketchLine seedKey={`${seed}/2`} x1={x - 3} y1={y + 10} x2={x + 13} y2={y - 12} stroke={stroke} strokeWidth={3} />
    </>
  );
}

// ประตูของ gateway: แท็บ A ต่อเข้ามา (handleConnection → online), แท็บ B หลุดออกไป (handleDisconnect → left)
//   trace = ตามแท็บ A เข้าไปถึง online, highlight = กล่องที่สไลด์พูดถึง, broken = สะกดชื่อ method ผิด Nest จึงไม่เรียก
export function Door({ trace, highlight, broken }: { trace?: boolean; highlight?: 'online' | 'left'; broken?: boolean }) {
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const inLit = Boolean(trace);
  const onlineLit = trace || highlight === 'online';
  const leftLit = highlight === 'left';
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="gateway จำว่าใครต่อเข้ามาและใครหลุดออกไป">
      <SketchRect seedKey="p5/door/a" x={14} y={76} w={88} h={56} rounded stroke={browser} strokeWidth={inLit ? 2.6 : 1.8} />
      <Label x={58} y={104} size={17} weight={600}>แท็บ A</Label>
      <SketchRect seedKey="p5/door/b" x={14} y={210} w={88} h={56} rounded stroke={browser} strokeWidth={leftLit ? 2.6 : 1.8} />
      <Label x={58} y={238} size={17} weight={600}>แท็บ B</Label>

      <SketchRect seedKey="p5/door/gw" x={132} y={30} w={184} h={270} rounded stroke={server} strokeWidth={2} />
      <Label x={224} y={54} weight={600} fill={server}>gateway</Label>
      {broken ? (
        <>
          <SketchRect seedKey="p5/door/conn-broken" x={142} y={78} w={164} h={52} rounded stroke={danger} strokeWidth={2.4} dashed />
          <Label x={224} y={104} size={16} fill={danger}>handleConnect</Label>
        </>
      ) : (
        <>
          <SketchRect seedKey="p5/door/conn" x={142} y={78} w={164} h={52} rounded stroke={inLit ? accent : server} strokeWidth={inLit ? 3 : 1.4} fill={inLit ? accent : undefined} />
          <Label x={224} y={104} size={16} weight={inLit ? 600 : undefined}>handleConnection</Label>
        </>
      )}
      <SketchRect seedKey="p5/door/disc" x={142} y={212} w={164} h={52} rounded stroke={leftLit ? accent : server} strokeWidth={leftLit ? 3 : 1.4} fill={leftLit ? accent : undefined} />
      <Label x={224} y={238} size={16} weight={leftLit ? 600 : undefined}>handleDisconnect</Label>

      <SketchArrow seedKey="p5/door/in" x1={104} y1={104} x2={138} y2={104} stroke={inLit ? accent : MUTED} strokeWidth={inLit ? 2.8 : 1.6} />
      <SketchArrow seedKey="p5/door/out" x1={104} y1={238} x2={138} y2={238} stroke={leftLit ? accent : MUTED} strokeWidth={leftLit ? 2.8 : 1.6} dashed />
      <g opacity={broken ? 0.3 : 1}>
        <SketchArrow seedKey="p5/door/to-online" x1={310} y1={104} x2={338} y2={104} stroke={onlineLit ? accent : MUTED} strokeWidth={onlineLit ? 2.8 : 1.6} />
      </g>
      <SketchArrow seedKey="p5/door/to-left" x1={310} y1={238} x2={338} y2={238} stroke={leftLit ? accent : MUTED} strokeWidth={leftLit ? 2.8 : 1.6} />

      <SketchRect seedKey="p5/door/online" x={342} y={62} w={104} h={96} rounded stroke={broken ? danger : onlineLit ? accent : MUTED} strokeWidth={onlineLit || broken ? 3 : 1.6} fill={onlineLit ? accent : undefined} />
      <Label x={394} y={86} size={17} weight={600}>online</Label>
      {broken ? (
        <Label x={394} y={124} size={16} fill={danger} weight={600}>(ว่าง)</Label>
      ) : (
        <Label x={394} y={124} size={16}>id ของ A</Label>
      )}
      <SketchRect seedKey="p5/door/left" x={342} y={196} w={104} h={96} rounded stroke={leftLit ? accent : MUTED} strokeWidth={leftLit ? 3 : 1.6} fill={leftLit ? accent : undefined} />
      <Label x={394} y={220} size={17} weight={600}>left</Label>
      <Label x={394} y={258} size={16}>B + reason</Label>
      {broken ? <Cross seed="p5/door/x" x={224} y={150} stroke={danger} /> : null}
    </svg>
  );
}

// ใครตัด → reason → ต่อใหม่เองไหม (สามแถว: เราตัดเอง, server ตัด, สายขาด)
//   highlight: 'stop' = สองแถวบน (ไม่ต่อใหม่เอง), 'go' = แถวล่าง (ต่อใหม่เอง), 'kick' = แถว server ตัด
//   trace = ตามแถว server ตัด ไปถึง reason, side 'server' = ชื่อ reason ที่ฝั่ง server เห็น, stuck = แถว server ตัด รอเปล่า
export function Reasons({ highlight, trace, side, stuck }: { highlight?: 'stop' | 'go' | 'kick'; trace?: boolean; side?: 'server'; stuck?: boolean }) {
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  const rows = [
    { key: 'client', who: 'เราตัดเอง', whoColour: browser, reason: ['io client disconnect'], serverReason: ['client namespace', 'disconnect'], again: false },
    { key: 'server', who: 'server ตัด', whoColour: server, reason: ['io server disconnect'], serverReason: ['server namespace', 'disconnect'], again: false },
    { key: 'transport', who: 'สายขาด', whoColour: MUTED, reason: ['transport close'], serverReason: ['transport close'], again: true },
  ];
  const lit = (i: number) =>
    (highlight === 'stop' && i < 2) || (highlight === 'go' && i === 2) || ((highlight === 'kick' || trace || stuck) && i === 1) || (side === 'server' && i < 2);
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="ใครตัดสาย reason และการต่อใหม่">
      <Label x={72} y={24} size={16} fill={MUTED} weight={600}>ใครตัด</Label>
      <Label x={258} y={24} size={16} fill={side === 'server' ? server : MUTED} weight={600}>{side === 'server' ? 'reason ฝั่ง server' : 'reason ฝั่ง client'}</Label>
      <Label x={414} y={24} size={16} fill={MUTED} weight={600}>ต่อใหม่</Label>
      {rows.map((row, i) => {
        const y = 46 + i * 94;
        const on = lit(i);
        const bad = stuck && i === 1;
        const colour = bad ? danger : accent;
        const lines = side === 'server' ? row.serverReason : row.reason;
        return (
          <g key={row.key}>
            <SketchRect seedKey={`p5/reasons/who/${row.key}`} x={14} y={y} w={116} h={70} rounded stroke={row.whoColour} strokeWidth={1.8} />
            <Label x={72} y={y + 35} size={17} weight={600}>{row.who}</Label>
            <SketchArrow seedKey={`p5/reasons/a/${row.key}`} x1={134} y1={y + 35} x2={152} y2={y + 35} stroke={on ? colour : MUTED} strokeWidth={on ? 2.6 : 1.4} />
            <SketchRect seedKey={`p5/reasons/r/${row.key}`} x={156} y={y} w={204} h={70} rounded stroke={on ? colour : INK} strokeWidth={on ? 3 : 1.4} fill={on ? colour : undefined} />
            {lines.length === 1 ? (
              <Label x={258} y={y + 35} size={16} weight={on ? 600 : undefined}>{lines[0]}</Label>
            ) : (
              <>
                <Label x={258} y={y + 22} size={16} weight={on ? 600 : undefined}>{lines[0]}</Label>
                <Label x={258} y={y + 48} size={16} weight={on ? 600 : undefined}>{lines[1]}</Label>
              </>
            )}
            <SketchArrow seedKey={`p5/reasons/b/${row.key}`} x1={364} y1={y + 35} x2={382} y2={y + 35} stroke={on ? colour : MUTED} strokeWidth={on ? 2.6 : 1.4} />
            <SketchRect seedKey={`p5/reasons/m/${row.key}`} x={386} y={y + 7} w={56} h={56} rounded stroke={row.again ? success : danger} strokeWidth={on ? 3 : 1.6} fill={bad ? danger : undefined} />
            {row.again ? <Tick seed={`p5/reasons/t/${row.key}`} x={414} y={y + 35} stroke={success} /> : <Cross seed={`p5/reasons/x/${row.key}`} x={414} y={y + 35} stroke={danger} />}
          </g>
        );
      })}
    </svg>
  );
}

// เส้นชีวิตของ socket หนึ่งตัว: connect → disconnect (transport close) → ลอง 1, 2, 3 → connect อีกครั้ง
//   trace = เน้นจุดที่ลองต่อใหม่, highlight 'delay' = ช่วงรอที่ยาวขึ้น, 'id' = id เก่ากับ id ใหม่
export function Life({ trace, highlight }: { trace?: boolean; highlight?: 'delay' | 'id' }) {
  const success = roleColour('success');
  const danger = roleColour('danger');
  const accent = roleColour('accent');
  const y = 160;
  const attempts = [
    { x: 176, label: 'ลอง 1' },
    { x: 244, label: 'ลอง 2' },
    { x: 340, label: 'ลอง 3' },
  ];
  const delays = [
    { x: 152, label: '1s' },
    { x: 210, label: '2s' },
    { x: 292, label: '4s' },
  ];
  const dot = trace ? accent : MUTED;
  const idColour = highlight === 'id' ? accent : MUTED;
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="socket หลุดแล้วต่อใหม่เอง">
      <Label x={230} y={32} size={18} weight={600}>socket หนึ่งตัว</Label>
      <SketchLine seedKey="p5/life/up" x1={24} y1={y} x2={128} y2={y} stroke={success} strokeWidth={3} />
      <SketchLine seedKey="p5/life/down" x1={132} y1={y} x2={396} y2={y} stroke={danger} strokeWidth={2.2} dashed />
      <SketchArrow seedKey="p5/life/back" x1={400} y1={y} x2={446} y2={y} stroke={success} strokeWidth={3} />

      <SketchLine seedKey="p5/life/m1" x1={40} y1={y - 20} x2={40} y2={y + 20} stroke={success} strokeWidth={3} />
      <Label x={48} y={y - 40} size={16} fill={success} weight={600}>connect</Label>
      <SketchLine seedKey="p5/life/m2" x1={130} y1={y - 20} x2={130} y2={y + 20} stroke={danger} strokeWidth={3} />
      <Label x={136} y={y - 40} size={16} fill={danger} weight={600}>disconnect</Label>
      <Label x={268} y={y - 40} size={16} fill={danger}>server ล่ม</Label>
      <SketchLine seedKey="p5/life/m3" x1={404} y1={y - 20} x2={404} y2={y + 20} stroke={success} strokeWidth={3} />
      <Label x={404} y={y - 40} size={16} fill={success} weight={600}>connect</Label>

      {attempts.map((a, i) => (
        <g key={a.label}>
          <SketchEllipse seedKey={`p5/life/dot/${i}`} cx={a.x} cy={y} w={trace ? 18 : 14} h={trace ? 18 : 14} stroke={dot} strokeWidth={trace ? 3 : 2} fill={trace ? accent : undefined} />
          <Label x={a.x} y={y + 36} size={16} fill={trace ? accent : MUTED} weight={trace ? 600 : undefined}>{a.label}</Label>
        </g>
      ))}
      {highlight === 'delay'
        ? delays.map((d) => (
            <Label key={d.label} x={d.x} y={y + 76} size={17} fill={accent} weight={600}>{d.label}</Label>
          ))
        : null}
      <Label x={40} y={y + 120} size={16} fill={idColour} weight={highlight === 'id' ? 600 : undefined}>id เก่า</Label>
      <Label x={404} y={y + 120} size={16} fill={idColour} weight={highlight === 'id' ? 600 : undefined}>id ใหม่</Label>
    </svg>
  );
}

// สองชั้นของ client: socket (connect, disconnect) อยู่บน Manager คือ socket.io (reconnect_attempt, reconnect)
//   highlight = เน้น Manager, wrong = ไปฟัง reconnect ที่ socket ซึ่งไม่เคยมา
export function Stack({ highlight, wrong }: { highlight?: boolean; wrong?: boolean }) {
  const browser = roleColour('secondary');
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  const chip = (key: string, x: number, y: number, w: number, label: string, colour: string, lit = false, dashed = false) => (
    <g key={key}>
      <SketchRect seedKey={`p5/stack/${key}`} x={x} y={y} w={w} h={48} rounded stroke={colour} strokeWidth={lit ? 3 : 1.4} fill={lit ? colour : undefined} dashed={dashed} />
      <Label x={x + w / 2} y={y + 24} size={16} weight={lit ? 600 : undefined} fill={dashed ? danger : INK}>{label}</Label>
    </g>
  );
  const managerLit = Boolean(highlight || wrong);
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="socket กับ Manager (socket.io)">
      <SketchRect seedKey="p5/stack/socket" x={20} y={20} w={420} h={124} rounded stroke={browser} strokeWidth={2} />
      <Label x={230} y={46} weight={600} fill={browser}>socket</Label>
      {wrong ? (
        <>
          {chip('s-connect', 36, 74, 120, 'connect', browser)}
          {chip('s-disconnect', 170, 74, 120, 'disconnect', browser)}
          {chip('s-reconnect', 304, 74, 120, 'reconnect', danger, false, true)}
        </>
      ) : (
        <>
          {chip('s-connect', 36, 74, 186, 'connect', browser)}
          {chip('s-disconnect', 238, 74, 186, 'disconnect', browser)}
        </>
      )}
      <SketchRect seedKey="p5/stack/manager" x={20} y={176} w={420} h={134} rounded stroke={managerLit ? accent : MUTED} strokeWidth={managerLit ? 3 : 1.8} fill={highlight ? accent : undefined} />
      <Label x={230} y={204} weight={600}>socket.io (Manager)</Label>
      {chip('m-attempt', 36, 238, 186, 'reconnect_attempt', wrong ? success : MUTED, Boolean(wrong))}
      {chip('m-reconnect', 238, 238, 186, 'reconnect', wrong ? success : MUTED, Boolean(wrong))}
      <SketchLine seedKey="p5/stack/link" x1={230} y1={146} x2={230} y2={174} stroke={MUTED} strokeWidth={2} />
    </svg>
  );
}

// สะพานไปบท 06: หน้า React ถือ socket ไว้ ต่อตอน mount และตัดตอน unmount
export function ReactBridge() {
  const browser = roleColour('secondary');
  const success = roleColour('success');
  const danger = roleColour('danger');
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="บท 06: socket ใน React">
      <Label x={230} y={24} size={18} weight={600}>บท 06: socket ใน React</Label>
      <SketchRect seedKey="p5/bridge/page" x={30} y={48} w={400} h={262} rounded stroke={browser} strokeWidth={2} />
      <Label x={230} y={80} weight={600} fill={browser}>หน้า React</Label>
      <SketchRect seedKey="p5/bridge/socket" x={160} y={128} w={140} h={54} rounded stroke={browser} strokeWidth={2.4} fill={browser} />
      <Label x={230} y={155} weight={600}>socket</Label>
      <SketchArrow seedKey="p5/bridge/mount" x1={130} y1={240} x2={176} y2={188} stroke={success} strokeWidth={2.6} />
      <Label x={120} y={262} size={16} fill={success} weight={600}>mount: connect()</Label>
      <SketchArrow seedKey="p5/bridge/unmount" x1={284} y1={188} x2={330} y2={240} stroke={danger} strokeWidth={2.6} />
      <Label x={330} y={262} size={16} fill={danger} weight={600}>unmount: disconnect()</Label>
    </svg>
  );
}
