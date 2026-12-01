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

function Cross({ seedKey, x, y, r = 7 }: { seedKey: string; x: number; y: number; r?: number }) {
  const danger = roleColour('danger');
  return (
    <>
      <SketchLine seedKey={`${seedKey}/1`} x1={x - r} y1={y - r} x2={x + r} y2={y + r} stroke={danger} strokeWidth={2.6} />
      <SketchLine seedKey={`${seedKey}/2`} x1={x + r} y1={y - r} x2={x - r} y2={y + r} stroke={danger} strokeWidth={2.6} />
    </>
  );
}

/**
 * handshake ของการต่อเข้า namespace: client แนบ auth ไปกับ handshake ครั้งเดียว
 * server เก็บค่านั้นไว้คู่กับ socket ของสายนั้น
 *   mode="overview" = ภาพเต็ม ยังไม่มีอะไรวิ่ง (สไลด์แบ่งหัวข้อ)
 *   mode="trace"    = auth วิ่งไปกับ handshake แล้วถูกเก็บไว้กับ socket
 */
export function HandshakeAuth({ mode = 'overview' }: { mode?: 'overview' | 'trace' }) {
  const tracing = mode === 'trace';
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const success = roleColour('success');
  const flow = tracing ? accent : INK;
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="handshake แนบ auth ไปกับตอนต่อ server เก็บไว้กับ socket">
      <SketchRect seedKey="p40/hs/browser" x={12} y={56} w={104} h={200} rounded stroke={browser} strokeWidth={1.8} />
      <Label x={64} y={156} size={18} weight={600}>browser</Label>

      <SketchRect seedKey="p40/hs/server" x={344} y={56} w={104} h={200} rounded stroke={server} strokeWidth={1.8} />
      <Label x={396} y={82} size={18} weight={600}>server</Label>
      <SketchRect
        seedKey="p40/hs/socket"
        x={352}
        y={104}
        w={88}
        h={88}
        rounded
        stroke={tracing ? success : server}
        strokeWidth={tracing ? 2.8 : 1.6}
        fill={tracing ? success : undefined}
      />
      <Label x={396} y={135} fill={tracing ? INK : server} weight={600}>socket</Label>
      <Label x={396} y={161} fill={accent} weight={600}>auth</Label>

      <Label x={230} y={70} fill={tracing ? accent : MUTED} weight={tracing ? 600 : undefined}>handshake</Label>
      <SketchArrow seedKey="p40/hs/out" x1={120} y1={120} x2={184} y2={120} stroke={flow} strokeWidth={tracing ? 2.6 : 1.8} />
      <SketchArrow seedKey="p40/hs/in" x1={276} y1={120} x2={340} y2={120} stroke={flow} strokeWidth={tracing ? 2.6 : 1.8} />

      <SketchRect
        seedKey="p40/hs/auth"
        x={188}
        y={90}
        w={84}
        h={60}
        rounded
        stroke={accent}
        strokeWidth={tracing ? 3 : 2}
        fill={tracing ? accent : undefined}
      />
      <Label x={230} y={110} fill={accent} weight={600}>auth</Label>
      <Label x={230} y={136} fill={INK}>{'{ name }'}</Label>
    </svg>
  );
}

const ROWS = [
  { key: 'connect', when: 'ตอนต่อ', what: 'แนบ auth', result: 'server เห็นชื่อ' },
  { key: 'change', when: 'หลังต่อ', what: 'แก้ auth', result: 'server ไม่เห็น' },
  { key: 'again', when: 'ต่อใหม่', what: 'แนบ auth ใหม่', result: 'server เห็นชื่อใหม่' },
] as const;

/**
 * auth ไปกับ handshake ครั้งเดียวตอนต่อ: แก้ทีหลังแล้วสายเดิมไม่รู้ ต้องต่อใหม่
 *   สามแถว: ทางที่ถูก (ตอนต่อ) · ที่ผิด (แก้หลังต่อ) · ทางแก้ (ต่อใหม่)
 */
export function AuthWhen() {
  const success = roleColour('success');
  const danger = roleColour('danger');
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="auth ส่งตอนต่อครั้งเดียว แก้หลังต่อไม่ถึง server ต้องต่อใหม่">
      {ROWS.map((row, index) => {
        const y = 24 + index * 110;
        const middle = y + 32;
        const wrong = row.key === 'change';
        const tone = wrong ? danger : success;
        return (
          <g key={row.key}>
            <SketchRect seedKey={`p40/when/${row.key}`} x={14} y={y} w={196} h={64} rounded stroke={tone} strokeWidth={wrong ? 2.2 : 1.8} />
            <Label x={112} y={y + 20} fill={wrong ? danger : MUTED}>{row.when}</Label>
            <Label x={112} y={y + 47} size={17} fill={wrong ? danger : INK} weight={600}>{row.what}</Label>
            <SketchArrow
              seedKey={`p40/when/arrow/${row.key}`}
              x1={216}
              y1={middle}
              x2={wrong ? 248 : 264}
              y2={middle}
              stroke={tone}
              strokeWidth={wrong ? 2 : 2.4}
              dashed={wrong}
            />
            {wrong ? <Cross seedKey={`p40/when/cross`} x={257} y={middle} /> : null}
            <Label x={272} y={middle} size={17} fill={tone} anchor="start" weight={600}>{row.result}</Label>
          </g>
        );
      })}
    </svg>
  );
}
