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

type StackLayer = 'code' | 'socketio' | 'engineio' | 'wire';

// ชั้นที่ซ้อนกันของ Socket.IO: โค้ดของคุณ / Socket.IO / Engine.IO / HTTP กับ WebSocket
//   highlight = ชั้นที่สไลด์กำลังพูดถึง (ขอบหนาขึ้น พื้น tinted) ชั้นอื่นจางลง
export function Layers(props: { highlight?: StackLayer }) {
  const { highlight } = props;
  const accent = roleColour('accent');
  const primary = roleColour('primary');
  const colours: Record<StackLayer, string> = {
    code: roleColour('secondary'),
    socketio: primary,
    engineio: accent,
    wire: roleColour('neutral'),
  };
  const dim = (key: StackLayer) => (highlight && highlight !== key ? 0.45 : 1);
  const stroke = (key: StackLayer) => (highlight === key ? accent : colours[key]);
  const width = (key: StackLayer) => (highlight === key ? 3 : 1.8);
  const fill = (key: StackLayer) => (highlight === key ? accent : undefined);
  const chips: { label: string; x: number }[] = [
    { label: 'ชื่อ event', x: 36 },
    { label: 'ack', x: 172 },
    { label: 'reconnect', x: 308 },
  ];
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="ชั้นของ Socket.IO: โค้ดของคุณ, Socket.IO, Engine.IO, HTTP และ WebSocket">
      <g opacity={dim('code')}>
        <SketchRect seedKey="p9/layers/code" x={16} y={12} w={428} h={52} rounded stroke={stroke('code')} strokeWidth={width('code')} fill={fill('code')} />
        <Label x={230} y={38} weight={600}>โค้ดของคุณ</Label>
      </g>

      <g opacity={dim('socketio')}>
        <SketchRect seedKey="p9/layers/sio" x={16} y={72} w={428} h={104} rounded stroke={stroke('socketio')} strokeWidth={width('socketio')} fill={fill('socketio')} />
        <Label x={230} y={97} weight={600}>Socket.IO</Label>
        {chips.map((chip) => (
          <g key={chip.label}>
            <SketchRect seedKey={`p9/layers/chip/${chip.label}`} x={chip.x} y={122} w={116} h={40} rounded stroke={highlight === 'socketio' ? accent : primary} strokeWidth={1.6} />
            <Label x={chip.x + 58} y={142} size={16}>{chip.label}</Label>
          </g>
        ))}
      </g>

      <g opacity={dim('engineio')}>
        <SketchRect seedKey="p9/layers/eio" x={16} y={184} w={428} h={66} rounded stroke={stroke('engineio')} strokeWidth={width('engineio')} fill={fill('engineio')} />
        <Label x={230} y={202} weight={600}>Engine.IO</Label>
        <Label x={230} y={234} size={16}>polling ก่อน → WebSocket</Label>
      </g>

      <g opacity={dim('wire')}>
        <SketchRect seedKey="p9/layers/wire" x={16} y={258} w={428} h={60} rounded stroke={stroke('wire')} strokeWidth={width('wire')} fill={fill('wire')} />
        <Label x={230} y={288} size={17}>HTTP / WebSocket</Label>
      </g>
    </svg>
  );
}

// request แรกของ Engine.IO: 1 HTTP polling request → คำตอบ 0{"sid"} → 2 upgrade → 3 WebSocket สายเดียว
//   focus = ช่วงที่สไลด์พูดถึง
export function FirstRequest(props: { focus?: 'request' | 'reply' | 'upgrade' }) {
  const { focus } = props;
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const success = roleColour('success');
  const request = focus === 'request' ? accent : INK;
  const reply = focus === 'reply' ? accent : INK;
  const upgrade = focus === 'upgrade' ? accent : MUTED;
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="request แรกด้วย HTTP polling แล้ว upgrade เป็น WebSocket">
      <SketchRect seedKey="p9/first/browser" x={14} y={44} w={96} h={272} rounded stroke={browser} strokeWidth={1.8} />
      <Label x={62} y={180} size={17} weight={600}>browser</Label>
      <SketchRect seedKey="p9/first/server" x={350} y={44} w={96} h={272} rounded stroke={server} strokeWidth={1.8} />
      <Label x={398} y={180} size={17} weight={600}>server</Label>

      <Label x={230} y={32} size={16} fill={request} weight={600}>1 HTTP request</Label>
      <SketchArrow seedKey="p9/first/req" x1={116} y1={64} x2={344} y2={64} stroke={request} strokeWidth={focus === 'request' ? 2.8 : 1.8} />

      <SketchArrow seedKey="p9/first/res" x1={344} y1={120} x2={116} y2={120} stroke={reply} strokeWidth={focus === 'reply' ? 2.8 : 1.8} />
      <Label x={230} y={148} size={16} fill={reply} weight={focus === 'reply' ? 600 : undefined}>{'0{"sid":"…"}'}</Label>

      <SketchArrow seedKey="p9/first/up" x1={230} y1={178} x2={230} y2={206} stroke={upgrade} strokeWidth={focus === 'upgrade' ? 2.8 : 1.8} />
      <Label x={248} y={192} size={16} anchor="start" fill={upgrade} weight={focus === 'upgrade' ? 600 : undefined}>2 upgrade</Label>

      <SketchRect seedKey="p9/first/pipe" x={116} y={216} w={228} h={34} stroke={success} strokeWidth={2.4} fill={success} />
      <Label x={230} y={233} size={16} weight={600} fill={success}>3 WebSocket</Label>
      <Label x={230} y={282} size={16} fill={MUTED}>เปิดค้างไว้</Label>
    </svg>
  );
}
