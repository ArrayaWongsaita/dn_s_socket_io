import { roleColour, SketchArrow, SketchRect } from '../components';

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

/**
 * ด่านสองชั้น: คำขอจากแท็บไหลลงด่านแรก (StandardSchemaValidationPipe) ผ่านไปด่านสอง (กฎของเราใน handler) แล้วจึงถึงสิ่งที่แท็บได้
 *   ไม่ส่ง mode    = ภาพเต็ม: { a: 1, b: 0 } ผ่าน pipe ได้ แต่กฎของเราจับไว้ แท็บได้ exception พร้อมข้อความ
 *   mode="blind"  = เน้นด่านแรก: 0 ก็เป็นตัวเลข pipe จึงปล่อยผ่าน ผลยังไม่เกิด (จาง)
 *   mode="throw"  = เน้นด่านสอง: โยน WsException แท็บได้ exception ไม่ใช่ ack
 *   mode="error"  = ระวัง: โยน Error ธรรมดา แท็บได้แค่ Internal server error
 *   mode="ok"     = { a: 6, b: 3 } ผ่านทั้งสองด่าน ได้ ack 2
 */
export function Gates(props: { mode?: 'blind' | 'throw' | 'error' | 'ok' }) {
  const { mode } = props;
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  const blind = mode === 'blind';
  const ok = mode === 'ok';
  const plain = mode === 'error';
  const throwing = mode === 'throw';
  const data = ok ? '{ a: 6, b: 3 }' : '{ a: 1, b: 0 }';
  const firstStroke = blind ? accent : server;
  const secondStroke = throwing ? accent : plain ? danger : server;
  const outcome = ok ? success : danger;
  return (
    <svg
      viewBox="0 0 460 330"
      className="rs-figure"
      role="img"
      aria-label={`แท็บส่ง math:div ${data} ผ่านด่าน StandardSchemaValidationPipe แล้วด่านกฎของเราใน handler`}
    >
      <Label x={102} y={20} fill={browser} weight={600}>แท็บส่ง math:div</Label>
      <Label x={102} y={52} size={17} fill={accent} weight={600}>{data}</Label>
      <SketchArrow seedKey="p32/gates/in" x1={102} y1={66} x2={102} y2={96} stroke={accent} strokeWidth={2.4} />

      <SketchRect
        seedKey="p32/gates/pipe"
        x={14}
        y={98}
        w={176}
        h={92}
        rounded
        stroke={firstStroke}
        strokeWidth={blind ? 3.2 : 1.8}
        fill={blind ? accent : undefined}
      />
      <Label x={102} y={118} size={15} weight={600} fill={blind ? accent : INK}>StandardSchema</Label>
      <Label x={102} y={138} size={15} weight={600} fill={blind ? accent : INK}>ValidationPipe</Label>
      <Label x={102} y={166} fill={blind ? accent : MUTED}>กฎจาก schema</Label>

      <SketchArrow seedKey="p32/gates/pass" x1={190} y1={144} x2={256} y2={144} stroke={blind ? accent : INK} strokeWidth={blind ? 3 : 2} />
      {blind ? <Label x={223} y={118} weight={600}>ผ่าน</Label> : null}

      <SketchRect
        seedKey="p32/gates/rule"
        x={256}
        y={98}
        w={190}
        h={92}
        rounded
        stroke={secondStroke}
        strokeWidth={throwing || plain ? 3.2 : 1.8}
        fill={throwing ? accent : plain ? danger : undefined}
        dashed={plain}
      />
      <Label x={351} y={126} size={17} weight={600} fill={throwing ? accent : plain ? danger : INK}>
        {plain ? 'Error ธรรมดา' : 'กฎของเรา'}
      </Label>
      <Label x={351} y={158} fill={plain ? danger : MUTED}>{plain ? 'ไม่ใช่ WsException' : 'ใน handler'}</Label>

      <g opacity={blind ? 0.3 : 1}>
        <SketchArrow seedKey="p32/gates/out" x1={351} y1={190} x2={351} y2={220} stroke={outcome} strokeWidth={2.4} />
        <Label x={361} y={205} anchor="start" fill={outcome} weight={600}>{ok ? 'return' : 'throw'}</Label>
        <SketchRect seedKey="p32/gates/result" x={256} y={224} w={190} h={64} rounded stroke={outcome} strokeWidth={2.2} />
        {ok ? (
          <Label x={351} y={256} size={17} fill={success} weight={600}>ack: 2</Label>
        ) : plain ? (
          <Label x={351} y={256} fill={danger} weight={600}>Internal server error</Label>
        ) : (
          <>
            <Label x={351} y={242} size={17} fill={danger} weight={600}>exception</Label>
            <Label x={351} y={272} fill={MUTED}>'ข้อความ'</Label>
          </>
        )}
      </g>
      <Label x={351} y={308} fill={MUTED}>แท็บได้</Label>
    </svg>
  );
}
