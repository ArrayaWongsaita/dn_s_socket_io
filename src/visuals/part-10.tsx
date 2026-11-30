import { roleColour, SketchArrow, SketchLine, SketchRect } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

function Label(props: { x: number; y: number; children: string; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number }) {
  const { x, y, children, size = 16, fill = INK, anchor = 'middle', weight } = props;
  return (
    <text x={x} y={y} fontSize={size} fill={fill} textAnchor={anchor} dominantBaseline="middle" fontWeight={weight}>
      {children}
    </text>
  );
}

// ด่าน: แท็บ → ValidationPipe (อ่านกฎจากการ์ด DTO) → handler
//   ผ่าน: ack กลับแท็บ (เส้นบน), ไม่ผ่าน: exception กลับแท็บ (เส้นล่าง)
//   trace = ตามซองเสีย { id: 'abc' }, highlight = ส่วนที่สไลด์พูดถึง, plain = pipe ไม่มี exceptionFactory
export function Checkpoint({ trace, highlight, plain }: { trace?: boolean; highlight?: 'dto' | 'pipe' | 'exception'; plain?: boolean }) {
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  const dtoLit = highlight === 'dto';
  const pipeLit = highlight === 'pipe' || trace;
  const excLit = highlight === 'exception' || trace || plain;
  const quiet = trace || plain; // ซองเสีย: ทางไป handler และ ack ไม่ได้ใช้
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="ValidationPipe ตรวจซองตามกฎใน DTO ก่อนถึง handler">
      {/* ack: handler → แท็บ (เส้นบน) */}
      <g opacity={quiet ? 0.3 : 1}>
        <SketchLine seedKey="p10/cp/ack-up" x1={396} y1={106} x2={396} y2={56} stroke={success} strokeWidth={2} />
        <SketchLine seedKey="p10/cp/ack-across" x1={396} y1={56} x2={69} y2={56} stroke={success} strokeWidth={2} />
        <SketchArrow seedKey="p10/cp/ack-down" x1={69} y1={56} x2={69} y2={106} stroke={success} strokeWidth={2} />
        <Label x={232} y={36} fill={success} weight={600}>ผ่าน: ack</Label>
      </g>

      <SketchRect seedKey="p10/cp/tab" x={14} y={112} w={110} h={110} rounded stroke={browser} strokeWidth={1.8} />
      <Label x={69} y={trace ? 148 : 167} weight={600}>แท็บ</Label>
      {trace ? <Label x={69} y={186} fill={accent} weight={600}>{"{ id: 'abc' }"}</Label> : null}

      <SketchArrow seedKey="p10/cp/emit" x1={128} y1={140} x2={164} y2={140} stroke={trace ? accent : INK} strokeWidth={trace ? 3 : 2} />

      <SketchRect seedKey="p10/cp/pipe" x={168} y={112} w={134} h={110} rounded stroke={plain ? danger : pipeLit ? accent : server} strokeWidth={pipeLit || plain ? 3 : 1.8} fill={pipeLit ? accent : undefined} />
      <Label x={235} y={152} weight={600}>{plain ? 'ValidationPipe()' : 'ValidationPipe'}</Label>
      <Label x={235} y={182} fill={plain ? danger : MUTED}>{plain ? 'BadRequest' : 'ตรวจตามกฎ'}</Label>

      <g opacity={quiet ? 0.3 : 1}>
        <SketchArrow seedKey="p10/cp/pass" x1={306} y1={140} x2={342} y2={140} stroke={success} strokeWidth={2} />
        <SketchRect seedKey="p10/cp/handler" x={346} y={112} w={100} h={110} rounded stroke={server} strokeWidth={1.8} />
        <Label x={396} y={167} weight={600}>handler</Label>
      </g>

      {/* การ์ดกฎ DTO ใต้ pipe */}
      <SketchLine seedKey="p10/cp/dto-link" x1={235} y1={226} x2={235} y2={252} stroke={dtoLit ? accent : MUTED} strokeWidth={dtoLit ? 2.6 : 1.4} dashed />
      <SketchRect seedKey="p10/cp/dto" x={168} y={256} w={134} h={60} rounded stroke={dtoLit ? accent : INK} strokeWidth={dtoLit ? 3 : 1.6} fill={dtoLit ? accent : undefined} />
      <Label x={235} y={286} weight={600}>กฎใน DTO</Label>

      {/* ไม่ผ่าน: pipe → แท็บ (เส้นล่าง) */}
      <SketchArrow seedKey="p10/cp/exc" x1={164} y1={200} x2={128} y2={200} stroke={danger} strokeWidth={excLit ? 3 : 2} />
      <Label x={69} y={248} fill={danger} weight={excLit ? 600 : undefined}>{plain ? 'Internal' : 'exception'}</Label>
      {plain ? <Label x={69} y={274} fill={danger} weight={600}>server error</Label> : null}
    </svg>
  );
}

// โยน: ใน handler addNote: assertNew → store.add; คอลัมน์ขวา = สิ่งที่แท็บได้
//   trace = ตามโน้ตซ้ำไปถึง exception, stop = throw หยุด handler (store.add จาง), error = โยน Error ธรรมดา
export function Thrower({ mode }: { mode?: 'trace' | 'stop' | 'error' }) {
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  const thrown = mode !== undefined;
  const faded = mode === 'stop' || mode === 'error' || mode === 'trace';
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="handler โยน WsException แทนการ return">
      <SketchRect seedKey="p10/th/handler" x={14} y={20} w={250} h={290} rounded stroke={server} strokeWidth={1.8} />
      <Label x={139} y={44} weight={600} fill={server}>handler addNote</Label>

      <SketchRect seedKey="p10/th/assert" x={44} y={76} w={190} h={60} rounded stroke={thrown ? accent : INK} strokeWidth={thrown ? 3 : 1.6} fill={thrown ? accent : undefined} />
      <Label x={139} y={106} weight={600}>assertNew</Label>

      <g opacity={faded ? 0.3 : 1}>
        <SketchArrow seedKey="p10/th/ok" x1={139} y1={140} x2={139} y2={212} stroke={success} strokeWidth={2} dashed={faded} />
        <Label x={190} y={176} fill={success}>ไม่ซ้ำ</Label>
        <SketchRect seedKey="p10/th/add" x={44} y={216} w={190} h={60} rounded stroke={INK} strokeWidth={1.6} />
        <Label x={139} y={246} weight={600}>store.add</Label>
        <SketchArrow seedKey="p10/th/ack" x1={238} y1={246} x2={334} y2={246} stroke={success} strokeWidth={2} />
        <SketchRect seedKey="p10/th/ackbox" x={338} y={216} w={108} h={60} rounded stroke={success} strokeWidth={1.8} />
        <Label x={392} y={246} weight={600}>ack</Label>
      </g>

      <Label x={392} y={44} weight={600} fill={browser}>แท็บได้</Label>
      <SketchArrow seedKey="p10/th/throw" x1={238} y1={106} x2={334} y2={106} stroke={danger} strokeWidth={thrown ? 3 : 2} />
      <Label x={298} y={86} fill={danger} weight={600}>throw</Label>
      <SketchRect seedKey="p10/th/excbox" x={338} y={66} w={108} h={mode === 'error' ? 90 : 80} rounded stroke={danger} strokeWidth={thrown ? 3 : 1.8} fill={thrown ? danger : undefined} />
      {mode === 'error' ? (
        <>
          <Label x={392} y={88} weight={600}>Internal</Label>
          <Label x={392} y={114} weight={600}>server</Label>
          <Label x={392} y={140} weight={600}>error</Label>
        </>
      ) : mode === 'trace' || mode === 'stop' ? (
        <>
          <Label x={392} y={92} weight={600}>exception</Label>
          <Label x={392} y={120}>มีโน้ตนี้แล้ว</Label>
        </>
      ) : (
        <Label x={392} y={106} weight={600}>exception</Label>
      )}
    </svg>
  );
}

// สองทาง: แท็บส่ง note:add แล้วรอ ack (สำเร็จ) หรือ exception ของ note:add (ผิด)
//   exception ของ event อื่น (note:like) มาที่ตัวฟังเดียวกัน: ต้องไม่หยิบ
//   trace = ตามทั้งสองทาง, cause = เน้นชื่อ event ใน cause, off = เอาตัวฟังออก, stray = หยิบผิดตัว
export function TwoWays({ mode }: { mode?: 'trace' | 'cause' | 'off' | 'stray' }) {
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  const lanes = [
    { key: 'emit', y: 70, label: 'note:add', dir: 'out', colour: accent },
    { key: 'ack', y: 140, label: 'ack', dir: 'in', colour: success },
    { key: 'exc', y: 210, label: 'exception: note:add', dir: 'in', colour: danger },
    { key: 'stray', y: 280, label: 'exception: note:like', dir: 'in', colour: MUTED },
  ] as const;
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="client รอทั้ง ack และ exception">
      <SketchRect seedKey="p10/tw/tab" x={14} y={20} w={110} h={290} rounded stroke={browser} strokeWidth={mode === 'off' ? 3 : 1.8} fill={mode === 'off' ? success : undefined} />
      <Label x={69} y={mode === 'off' || mode === 'stray' ? 150 : 165} weight={600}>แท็บ</Label>
      {mode === 'off' ? <Label x={69} y={180} weight={600}>socket.off</Label> : null}
      {mode === 'stray' ? <Label x={69} y={180} weight={600} fill={danger}>หยิบผิดตัว</Label> : null}
      <SketchRect seedKey="p10/tw/server" x={336} y={20} w={110} h={290} rounded stroke={server} strokeWidth={1.8} />
      <Label x={391} y={165} weight={600}>server</Label>
      {lanes.map((lane) => {
        const isStray = lane.key === 'stray';
        const strayBad = mode === 'stray' && isStray;
        const lit =
          strayBad ||
          (mode === 'trace' && !isStray) ||
          (mode === 'cause' && (lane.key === 'exc' || isStray));
        const dim = (mode === 'stray' && lane.key === 'exc') || (isStray && mode !== 'cause' && mode !== 'stray');
        const colour = strayBad ? danger : mode === 'cause' && lane.key === 'exc' ? accent : lane.colour;
        const [x1, x2] = lane.dir === 'out' ? [130, 330] : [330, 130];
        return (
          <g key={lane.key} opacity={dim ? 0.4 : 1}>
            <SketchArrow seedKey={`p10/tw/${lane.key}`} x1={x1} y1={lane.y} x2={x2} y2={lane.y} stroke={colour} strokeWidth={lit ? 3 : 1.8} dashed={isStray && !strayBad} />
            <Label x={230} y={lane.y - 18} fill={colour} weight={lit ? 600 : undefined}>{lane.label}</Label>
          </g>
        );
      })}
    </svg>
  );
}
