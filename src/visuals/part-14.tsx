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

export type CheckinMode = 'plain' | 'trace' | 'auth' | 'query' | 'gate' | 'both' | 'pass' | 'reject' | 'hang';

// ด่านหน้า namespace: แท็บ (บน) ต่อพร้อม token → ด่าน server.use (กลาง) → /lesson14 (ล่าง)
//   plain = ภาพรวม, trace = Alice ผ่านเข้า, auth = token ใน auth เน้น, query = token ใน url (ผิด),
//   gate = ด่านเน้น, both = Alice ผ่าน Mallory ถูกตีกลับ, pass = next() เน้น, reject = connect_error เน้น,
//   hang = ด่านไม่เรียก next (ค้าง)
export function Checkin({ mode = 'plain' }: { mode?: CheckinMode }) {
  const tab = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  const two = mode === 'both' || mode === 'reject';
  const passed = mode !== 'plain' && mode !== 'query' && mode !== 'hang' && mode !== 'gate';
  const gateLit = mode === 'gate' || mode === 'hang';
  const tokenTone = mode === 'query' ? danger : mode === 'auth' ? accent : MUTED;
  const aliceX = 95;
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="แท็บต่อพร้อม token ผ่านด่านก่อนเข้า namespace">
      <SketchRect seedKey="p14/in/alice" x={30} y={14} w={130} h={72} rounded stroke={tab} strokeWidth={mode === 'auth' ? 3 : 2} fill={mode === 'auth' ? tab : undefined} />
      <Label x={aliceX} y={36} weight={600}>Alice</Label>
      <Label x={aliceX} y={64} size={16} fill={tokenTone} weight={mode === 'auth' || mode === 'query' ? 600 : undefined}>
        {mode === 'query' ? '?token=…' : 'token-alice'}
      </Label>

      <SketchArrow seedKey="p14/in/alice/down" x1={aliceX} y1={92} x2={aliceX} y2={134} stroke={mode === 'query' ? danger : mode === 'auth' || mode === 'trace' ? accent : tab} strokeWidth={mode === 'auth' || mode === 'query' ? 3 : 2} dashed={mode === 'plain'} />
      {!two ? (
        <Label x={112} y={113} size={16} anchor="start" fill={mode === 'query' ? danger : mode === 'auth' ? accent : MUTED} weight={mode === 'auth' || mode === 'query' ? 600 : undefined}>
          {mode === 'query' ? 'url: /lesson14?token=token-alice' : mode === 'auth' ? 'handshake + auth: { token }' : 'handshake'}
        </Label>
      ) : null}

      {two ? (
        <>
          <SketchRect seedKey="p14/in/mallory" x={300} y={14} w={130} h={72} rounded stroke={mode === 'reject' ? danger : tab} strokeWidth={mode === 'reject' ? 3 : 2} fill={mode === 'reject' ? danger : undefined} />
          <Label x={365} y={36} weight={600}>Mallory</Label>
          <Label x={365} y={64} size={16} fill={MUTED}>token-mallory</Label>
          <SketchArrow seedKey="p14/in/mallory/down" x1={340} y1={92} x2={340} y2={134} stroke={tab} strokeWidth={2} />
          <SketchArrow seedKey="p14/in/mallory/back" x1={392} y1={134} x2={392} y2={92} stroke={danger} strokeWidth={mode === 'reject' ? 3 : 2} />
          <Label x={330} y={113} size={16} anchor="end" fill={danger} weight={600}>connect_error</Label>
          <Cross seedKey="p14/in/x" x={366} y={164} />
        </>
      ) : null}

      <SketchRect seedKey="p14/in/gate" x={20} y={140} w={420} h={48} rounded stroke={mode === 'hang' ? danger : server} strokeWidth={gateLit ? 3 : 2} fill={mode === 'hang' ? danger : gateLit ? server : undefined} />
      <Label x={two ? 230 : 300} y={164} weight={600} fill={mode === 'hang' ? danger : INK}>
        {mode === 'hang' ? 'ด่าน: …' : gateLit ? 'ด่าน: server.use' : 'ด่าน'}
      </Label>

      {passed ? (
        <>
          <SketchArrow seedKey="p14/in/next" x1={aliceX} y1={194} x2={aliceX} y2={256} stroke={success} strokeWidth={mode === 'pass' ? 3 : 2} />
          <Label x={112} y={222} size={16} anchor="start" fill={success} weight={600}>next()</Label>
        </>
      ) : null}
      {mode === 'hang' ? <Label x={112} y={222} size={16} anchor="start" fill={danger} weight={600}>ไม่มี next: รอ…</Label> : null}
      {mode === 'query' ? <Label x={112} y={222} size={16} anchor="start" fill={danger} weight={600}>token ไปอยู่ใน url</Label> : null}

      <SketchRect seedKey="p14/in/ns" x={20} y={250} w={420} h={66} rounded stroke={server} strokeWidth={1.6} dashed />
      <Label x={428} y={283} size={16} anchor="end" fill={server} weight={600}>/lesson14</Label>
      {passed ? (
        <>
          <SketchRect seedKey="p14/in/sock" x={40} y={262} w={110} h={42} rounded stroke={success} strokeWidth={mode === 'pass' ? 3 : 2} fill={success} />
          <Label x={aliceX} y={283} size={16} weight={600}>Alice</Label>
        </>
      ) : null}
    </svg>
  );
}

export type StampMode = 'plain' | 'trace' | 'data' | 'spoof' | 'next';

// ป้ายชื่อของ socket: แท็บ Bob ส่ง 'say' → server ดู data.user ของ socket → 'said' ถึงทุกแท็บพร้อม from
//   trace = เส้นทางของข้อความ, data = ป้าย data.user เน้น, spoof = เชื่อ from ใน body (ผิด), next = บท 15 ห้องแชท
export function Stamp({ mode = 'plain' }: { mode?: StampMode }) {
  const tab = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  const spoof = mode === 'spoof';
  const lit = mode === 'trace' || spoof || mode === 'next';
  const flow = spoof ? danger : lit ? accent : MUTED;
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="server ประทับชื่อคนส่งจาก socket.data.user">
      <SketchRect seedKey="p14/st/bob" x={150} y={12} w={160} h={44} rounded stroke={tab} strokeWidth={2} />
      <Label x={230} y={34} weight={600}>แท็บ Bob</Label>
      <SketchArrow seedKey="p14/st/say" x1={230} y1={60} x2={230} y2={104} stroke={flow} strokeWidth={lit ? 2.6 : 1.8} />
      <Label x={216} y={82} size={16} anchor="end" fill={flow} weight={lit ? 600 : undefined}>
        {spoof ? "{ text, from: 'Alice' }" : 'say { text }'}
      </Label>

      <SketchRect seedKey="p14/st/server" x={20} y={108} w={420} h={120} rounded stroke={server} strokeWidth={2} />
      <Label x={36} y={128} size={16} anchor="start" fill={server} weight={600}>server</Label>
      <SketchRect
        seedKey="p14/st/sock"
        x={140}
        y={134}
        w={180}
        h={80}
        rounded
        stroke={mode === 'data' ? success : spoof ? MUTED : tab}
        strokeWidth={mode === 'data' ? 3 : 1.8}
        fill={mode === 'data' ? success : undefined}
        dashed={spoof}
      />
      <Label x={230} y={156} size={16}>socket ของ Bob</Label>
      <Label x={230} y={190} size={16} weight={600} fill={spoof ? MUTED : mode === 'data' ? INK : success}>data.user: Bob</Label>

      <SketchArrow seedKey="p14/st/said" x1={230} y1={232} x2={230} y2={268} stroke={spoof ? danger : lit ? success : MUTED} strokeWidth={lit ? 2.6 : 1.8} />
      <Label x={244} y={250} size={16} anchor="start" fill={spoof ? danger : lit ? success : MUTED} weight={lit ? 600 : undefined}>said</Label>
      <SketchRect seedKey="p14/st/all" x={20} y={272} w={420} h={46} rounded stroke={spoof ? danger : mode === 'next' ? success : tab} strokeWidth={spoof ? 3 : 1.8} fill={spoof ? danger : undefined} dashed={mode === 'next'} />
      <Label x={230} y={295} size={16} weight={600} fill={spoof ? danger : INK}>
        {spoof ? 'ทุกแท็บเห็น: Alice พูด' : mode === 'next' ? 'บท 15: ห้องแชท ชื่อจริงทุกข้อความ' : 'ทุกแท็บเห็น: Bob พูด'}
      </Label>
      {spoof ? <Cross seedKey="p14/st/x" x={340} y={174} /> : null}
    </svg>
  );
}
