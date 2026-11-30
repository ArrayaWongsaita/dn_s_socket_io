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

type TripMode = 'trace' | 'event' | 'ids' | 'next';

// ไปกลับ: แท็บถาม (บน) server ตอบกลับในคำถามเดิม (ล่าง) พร้อมเลขของคำถาม
//   trace = ตามคำถามไปและคำตอบกลับ, event = แบบบท 08 (event ใหม่ + on รอ),
//   ids = ถาม 3 ข้อ ตอบสลับลำดับแต่เลขตรงกัน, next = บท 10 ข้อมูลผิดได้ error
export function AckTrip({ mode }: { mode?: TripMode }) {
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  const lit = mode === 'trace' || mode === 'ids';
  const goColour = lit ? accent : mode === 'next' ? danger : INK;
  const backColour = mode === 'event' ? danger : mode === 'next' ? success : lit ? accent : INK;
  const labels: Record<string, [string, string, string, string]> = {
    plain: ['math:add { a: 2, b: 3 }', 'เลข #1', 'เลข #1', '{ sum: 5 }'],
    ids: ['ถาม #1, #2, #3', '1+2 · 10+20 · 100+200', 'ตอบ #3, #2, #1', '300 · 30 · 3'],
    event: ['math:add { a: 2, b: 3 }', 'ไม่มีเลข', "emit('add:result')", '{ sum: 5 }'],
    next: ["math:add { a: '2' }", 'ข้อมูลผิด', 'บท 10', 'error ของ Nest'],
  };
  const [goTop, goBottom, backTop, backBottom] = labels[mode === 'trace' || !mode ? 'plain' : mode];
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="ack: คำตอบกลับมาในคำถามเดิม">
      <SketchRect seedKey="p9/trip/tab" x={14} y={70} w={104} h={190} rounded stroke={browser} strokeWidth={1.8} />
      <Label x={66} y={165} weight={600}>แท็บ</Label>
      <SketchRect seedKey="p9/trip/server" x={342} y={70} w={104} h={190} rounded stroke={server} strokeWidth={1.8} />
      <Label x={394} y={150} weight={600}>server</Label>
      <Label x={394} y={180} size={16} fill={MUTED}>gateway</Label>

      <Label x={230} y={96} size={16} fill={lit ? accent : INK} weight={600}>{goTop}</Label>
      <SketchArrow seedKey="p9/trip/go" x1={124} y1={120} x2={336} y2={120} stroke={goColour} strokeWidth={lit || mode === 'next' ? 3 : 2} />
      <Label x={230} y={144} size={16} fill={MUTED}>{goBottom}</Label>

      <Label x={230} y={186} size={16} fill={mode === 'event' ? danger : MUTED}>{backTop}</Label>
      <SketchArrow seedKey="p9/trip/back" x1={336} y1={210} x2={124} y2={210} stroke={backColour} strokeWidth={lit || mode === 'next' ? 3 : 2} dashed={mode === 'event'} />
      <Label x={230} y={234} size={16} fill={mode === 'next' ? success : lit ? accent : INK} weight={600}>{backBottom}</Label>

      {mode === 'event' ? <Label x={66} y={290} size={16} fill={danger} weight={600}>ต้อง on รอ</Label> : null}
      {mode === 'ids' ? <Label x={230} y={290} size={16} fill={success} weight={600}>เลขตรงกัน ไม่ปนกัน</Label> : null}
    </svg>
  );
}

type ReturnMode = 'trace' | 'value' | 'error' | 'nothing';

// กล่อง handler: คนถามส่งข้อมูลเข้า method แล้วค่าที่ return เดินกลับไปเป็นคำตอบ
//   trace = ตามข้อมูลเข้าและคำตอบออก, value = เน้น return, error = ข้อมูลผิดตอบ { error },
//   nothing = ไม่ return อะไร คนถามรอเก้อ
export function ReturnBox({ mode }: { mode?: ReturnMode }) {
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const nothing = mode === 'nothing';
  const error = mode === 'error';
  const flow = mode === 'trace' ? accent : INK;
  const returnLit = mode === 'value' || mode === 'trace' || error;
  const input = error ? "'เจ็ด'" : '7';
  const returned = nothing ? 'ไม่ return' : error ? 'return { error }' : 'return { result }';
  const output = nothing ? 'ไม่มีคำตอบ' : error ? '{ error }' : '{ result: 49 }';
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="ค่าที่ return คือคำตอบ">
      <SketchRect seedKey="p9/ret/asker" x={14} y={115} w={92} h={100} rounded stroke={browser} strokeWidth={1.8} />
      <Label x={60} y={165} weight={600}>คนถาม</Label>
      <SketchRect seedKey="p9/ret/gateway" x={226} y={60} w={220} h={210} rounded stroke={server} strokeWidth={1.8} />
      <Label x={336} y={92} size={16} fill={MUTED}>gateway</Label>
      <Label x={336} y={140} weight={600}>square(n)</Label>
      <SketchRect
        seedKey="p9/ret/return"
        x={244}
        y={180}
        w={184}
        h={46}
        rounded
        stroke={nothing ? danger : returnLit ? accent : INK}
        strokeWidth={returnLit || nothing ? 3 : 1.6}
        fill={nothing ? danger : returnLit ? accent : undefined}
        dashed={nothing}
      />
      <Label x={336} y={203} size={16} weight={600}>{returned}</Label>

      <Label x={166} y={112} size={16} fill={error ? danger : flow} weight={600}>{input}</Label>
      <SketchArrow seedKey="p9/ret/in" x1={110} y1={135} x2={222} y2={135} stroke={flow} strokeWidth={mode === 'trace' ? 3 : 2} />
      <SketchArrow seedKey="p9/ret/out" x1={240} y1={250} x2={110} y2={200} stroke={nothing ? danger : flow} strokeWidth={mode === 'trace' || nothing ? 3 : 2} dashed={nothing} />
      <Label x={150} y={262} size={16} fill={nothing ? danger : mode === 'trace' ? accent : INK} weight={600}>{output}</Label>
      {nothing ? <Label x={60} y={92} size={16} fill={danger} weight={600}>รอ...</Label> : null}
    </svg>
  );
}

type WaysMode = 'trace' | 'callback' | 'promise' | 'wrong';

// สองทาง: ขอ ack แบบ callback (บน) หรือแบบ Promise (ล่าง)
//   trace = ทั้งสองทาง, callback/promise = เน้นทางเดียว, wrong = รอด้วย socket.on ไม่มีวันมา
export function TwoWays({ mode }: { mode?: WaysMode }) {
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const wrong = mode === 'wrong';
  const lanes = [
    { key: 'callback', title: 'callback', ask: 'emit(…, onReply)', got: 'onReply(คำตอบ)', y: 30 },
    { key: 'promise', title: wrong ? 'ไม่มีวันมา' : 'Promise', ask: wrong ? "emit('math:square', 7)" : 'await emitWithAck(…)', got: wrong ? "on('math:square')" : 'ได้คำตอบ', y: 180 },
  ];
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="ขอ ack แบบ callback หรือแบบ Promise">
      <SketchRect seedKey="p9/ways/server" x={342} y={20} w={104} h={290} rounded stroke={server} strokeWidth={1.8} />
      <Label x={394} y={165} weight={600}>server</Label>
      {lanes.map((lane) => {
        const lit = mode === 'trace' || mode === lane.key;
        const bad = wrong && lane.key === 'promise';
        const faded = wrong && lane.key === 'callback';
        const stroke = bad ? danger : lit ? accent : INK;
        return (
          <g key={lane.key} opacity={faded ? 0.35 : 1}>
            <SketchRect seedKey={`p9/ways/${lane.key}/ask`} x={14} y={lane.y} w={196} h={50} rounded stroke={lit ? accent : browser} strokeWidth={lit ? 3 : 1.6} fill={lit ? accent : undefined} />
            <Label x={112} y={lane.y + 25} size={16} weight={600}>{lane.ask}</Label>
            <SketchArrow seedKey={`p9/ways/${lane.key}/go`} x1={214} y1={lane.y + 25} x2={336} y2={lane.y + 25} stroke={stroke} strokeWidth={lit || bad ? 2.6 : 1.6} />
            <Label x={274} y={lane.y + 55} size={16} fill={bad ? danger : lit ? accent : MUTED} weight={600}>{lane.title}</Label>
            <SketchArrow seedKey={`p9/ways/${lane.key}/back`} x1={336} y1={lane.y + 88} x2={214} y2={lane.y + 88} stroke={stroke} strokeWidth={lit || bad ? 2.6 : 1.6} dashed={bad} />
            <SketchRect seedKey={`p9/ways/${lane.key}/got`} x={14} y={lane.y + 64} w={196} h={48} rounded stroke={bad ? danger : lit ? accent : browser} strokeWidth={lit || bad ? 3 : 1.6} fill={bad ? danger : undefined} dashed={bad} />
            <Label x={112} y={lane.y + 88} size={16}>{lane.got}</Label>
          </g>
        );
      })}
    </svg>
  );
}

type DeadlineMode = 'trace' | 'timeout' | 'catch' | 'uncaught';

// เส้นตาย: เส้นเวลา server (บน) และแท็บ (ล่าง) ถามที่ 0, math:slow ตอบที่ 1.5 วินาที, รอได้ 1 วินาที
//   trace = ถึงเส้นตายแล้ว reject คำตอบมาช้าถูกทิ้ง, timeout = เน้นเส้นตาย,
//   catch = reject ถูกจับกลายเป็น 'timeout', uncaught = reject ไม่มีใครจับ
export function Deadline({ mode }: { mode?: DeadlineMode }) {
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  const x = (seconds: number) => 90 + seconds * 110;
  const late = mode === 'trace' || mode === 'catch' || mode === 'uncaught';
  const deadlineLit = mode === 'timeout';
  const rejectColour = mode === 'catch' ? accent : danger;
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="รอ ack ได้ไม่เกินเส้นตาย">
      <Label x={14} y={80} size={16} anchor="start" fill={server} weight={600}>server</Label>
      <SketchLine seedKey="p9/dead/server" x1={x(0)} y1={80} x2={440} y2={80} stroke={server} strokeWidth={1.6} />
      <Label x={14} y={190} size={16} anchor="start" fill={browser} weight={600}>แท็บ</Label>
      <SketchLine seedKey="p9/dead/tab" x1={x(0)} y1={190} x2={440} y2={190} stroke={browser} strokeWidth={1.6} />

      <SketchArrow seedKey="p9/dead/ask" x1={x(0)} y1={186} x2={x(0.12)} y2={86} stroke={INK} strokeWidth={2} />
      <SketchArrow seedKey="p9/dead/answer" x1={x(1.5)} y1={84} x2={x(1.62)} y2={184} stroke={late ? MUTED : success} strokeWidth={2} dashed={late} />
      <Label x={x(1.5)} y={56} size={16} fill={MUTED}>ตอบที่ 1.5 s</Label>
      {late ? <Label x={x(2.35)} y={135} size={16} fill={MUTED}>มาช้า ถูกทิ้ง</Label> : null}

      <SketchLine seedKey="p9/dead/line" x1={x(1)} y1={40} x2={x(1)} y2={210} stroke={deadlineLit ? accent : danger} strokeWidth={deadlineLit ? 3.4 : 2} dashed />
      <Label x={x(1)} y={26} size={16} fill={deadlineLit ? accent : danger} weight={600}>รอได้ 1000 ms</Label>

      {late ? (
        <>
          <SketchEllipse seedKey="p9/dead/reject" cx={x(1)} cy={190} w={22} h={22} stroke={rejectColour} strokeWidth={2.4} fill={rejectColour} />
          <SketchRect seedKey="p9/dead/result" x={x(1) - 90} y={222} w={180} h={36} rounded stroke={rejectColour} strokeWidth={mode === 'trace' ? 1.6 : 3} fill={mode === 'trace' ? undefined : rejectColour} />
          <Label x={x(1)} y={240} size={16} weight={600} fill={mode === 'trace' ? danger : INK}>
            {mode === 'catch' ? "catch → 'timeout'" : mode === 'uncaught' ? 'error ไม่มีใครจับ' : 'reject'}
          </Label>
        </>
      ) : null}

      {[0, 1, 2, 3].map((s) => (
        <Label key={s} x={x(s)} y={300} size={16} fill={MUTED}>{s === 0 ? '0' : `${s} s`}</Label>
      ))}
    </svg>
  );
}
