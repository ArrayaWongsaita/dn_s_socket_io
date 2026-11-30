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

// ชั้นของ Socket.IO: event ของเรา / Socket.IO (ของที่เพิ่มให้) / Engine.IO (สาย)
//   highlight = ชิปของ Socket.IO ที่สไลด์พูดถึง, trace = ลูกศรตาม event 'hello' ลงไปถึงสาย
export function Layers({ highlight, trace }: { highlight?: 'events' | 'reconnect' | 'rooms'; trace?: boolean }) {
  const accent = roleColour('accent');
  const server = roleColour('primary');
  const chips: { key: 'events' | 'reconnect' | 'rooms'; label: string; x: number }[] = [
    { key: 'events', label: 'ชื่อ event', x: 30 },
    { key: 'reconnect', label: 'reconnect', x: 146 },
    { key: 'rooms', label: 'ห้อง + ack', x: 262 },
  ];
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="ชั้นของ Socket.IO">
      <SketchRect seedKey="p4/layers/app" x={16} y={16} w={362} h={58} rounded stroke={accent} strokeWidth={trace ? 2.6 : 1.8} fill={trace ? accent : undefined} />
      <Label x={197} y={45} weight={600}>event ของเรา: hello</Label>
      <SketchRect seedKey="p4/layers/sio" x={16} y={94} w={362} h={118} rounded stroke={server} strokeWidth={2} />
      <Label x={197} y={120} weight={600}>Socket.IO</Label>
      {chips.map((chip) => {
        const on = highlight === chip.key;
        return (
          <g key={chip.key}>
            <SketchRect seedKey={`p4/layers/chip/${chip.key}`} x={chip.x} y={148} w={104} h={46} rounded stroke={on ? accent : server} strokeWidth={on ? 3 : 1.4} fill={on ? accent : undefined} />
            <Label x={chip.x + 52} y={171} size={16} weight={on ? 600 : undefined}>{chip.label}</Label>
          </g>
        );
      })}
      <SketchRect seedKey="p4/layers/eio" x={16} y={232} w={362} h={58} rounded stroke={MUTED} strokeWidth={1.8} />
      <Label x={197} y={261} weight={600}>Engine.IO: polling → websocket</Label>
      <Label x={197} y={310} size={16} fill={MUTED}>สายไปหา server</Label>
      {trace ? (
        <>
          <SketchArrow seedKey="p4/layers/trace" x1={418} y1={40} x2={418} y2={300} stroke={accent} strokeWidth={3} />
          <Label x={418} y={22} size={16} fill={accent} weight={600}>hello</Label>
        </>
      ) : null}
    </svg>
  );
}

// คนละภาษา: new WebSocket() ธรรมดาต่อ server ของ Socket.IO ไม่ได้ แต่ io() ต่อได้
export function TwoClients() {
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const danger = roleColour('danger');
  const success = roleColour('success');
  const row = (y: number, key: string, client: string, ok: boolean) => (
    <g>
      <SketchRect seedKey={`p4/two/${key}/b`} x={14} y={y} w={168} h={76} rounded stroke={ok ? browser : danger} strokeWidth={ok ? 1.8 : 2.4} fill={ok ? undefined : danger} />
      <Label x={98} y={y + 38} size={17} weight={600}>{client}</Label>
      <SketchRect seedKey={`p4/two/${key}/s`} x={300} y={y} w={146} h={76} rounded stroke={server} strokeWidth={1.8} />
      <Label x={373} y={y + 25}>server</Label>
      <Label x={373} y={y + 52} size={16} fill={MUTED}>Socket.IO</Label>
      <SketchArrow seedKey={`p4/two/${key}/a`} x1={188} y1={y + 38} x2={294} y2={y + 38} stroke={ok ? success : danger} strokeWidth={2.4} dashed={!ok} />
      {ok ? null : (
        <>
          <SketchLine seedKey={`p4/two/${key}/x1`} x1={229} y1={y + 26} x2={253} y2={y + 50} stroke={danger} strokeWidth={3} />
          <SketchLine seedKey={`p4/two/${key}/x2`} x1={253} y1={y + 26} x2={229} y2={y + 50} stroke={danger} strokeWidth={3} />
        </>
      )}
      <Label x={241} y={y - 14} size={16} fill={ok ? success : danger} weight={600}>{ok ? 'คุยกันได้' : 'คนละภาษา'}</Label>
    </g>
  );
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="new WebSocket() เทียบกับ io()">
      {row(46, 'ws', 'new WebSocket()', false)}
      {row(212, 'io', 'io()', true)}
    </svg>
  );
}

// ทางต่อของ Engine.IO: 1 polling (HTTP) → 2 upgrade → 3 websocket (สายเดียว)
//   focus = ช่วงที่สไลด์พูดถึง, blocked = proxy บล็อก websocket แต่ polling ยังผ่าน
export function Upgrade({ focus, blocked }: { focus?: 'polling' | 'upgrade' | 'websocket'; blocked?: boolean }) {
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  const pollColour = focus === 'polling' ? accent : INK;
  const upColour = focus === 'upgrade' ? accent : MUTED;
  const pipeColour = blocked ? danger : focus === 'websocket' ? accent : success;
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="ต่อด้วย polling ก่อน แล้ว upgrade เป็น websocket">
      <SketchRect seedKey="p4/up/browser" x={14} y={50} w={96} h={230} rounded stroke={browser} strokeWidth={1.8} />
      <Label x={62} y={165} size={17} weight={600}>browser</Label>
      <SketchRect seedKey="p4/up/server" x={350} y={50} w={96} h={230} rounded stroke={server} strokeWidth={1.8} />
      <Label x={398} y={165} size={17} weight={600}>server</Label>

      <Label x={230} y={30} size={16} fill={pollColour} weight={600}>1 HTTP long-polling</Label>
      <SketchArrow seedKey="p4/up/get" x1={116} y1={74} x2={344} y2={74} stroke={pollColour} strokeWidth={focus === 'polling' ? 2.6 : 1.6} />
      <SketchArrow seedKey="p4/up/res" x1={344} y1={102} x2={116} y2={102} stroke={pollColour} strokeWidth={focus === 'polling' ? 2.6 : 1.6} />

      <SketchArrow seedKey="p4/up/switch" x1={180} y1={124} x2={180} y2={198} stroke={upColour} strokeWidth={focus === 'upgrade' ? 3 : 1.8} />
      <Label x={196} y={161} size={16} fill={upColour} anchor="start" weight={600}>2 upgrade</Label>

      <SketchRect seedKey="p4/up/pipe" x={116} y={212} w={228} h={32} stroke={pipeColour} strokeWidth={focus === 'websocket' || blocked ? 3 : 2.4} fill={blocked ? undefined : pipeColour} dashed={blocked} />
      <Label x={230} y={268} size={16} fill={pipeColour} weight={600}>3 websocket</Label>
      {blocked ? (
        <>
          <SketchRect seedKey="p4/up/wall" x={300} y={196} w={20} h={64} stroke={danger} strokeWidth={2} fill={danger} fillStyle="hachure" />
          <Label x={310} y={300} size={16} fill={danger} weight={600}>proxy บล็อก</Label>
        </>
      ) : null}
    </svg>
  );
}

// คู่เทียบ HTTP กับ Socket.IO ใน Nest: ของที่มาถึง → class → method
//   highlight: 'gateway' | 'handler' | 'namespace', trace = ตาม 'hello' ลงแถว Socket.IO, broken = gateway ไม่อยู่ใน providers
export function GatewayMap({ highlight, trace, broken }: { highlight?: 'gateway' | 'handler' | 'namespace'; trace?: boolean; broken?: boolean }) {
  const accent = roleColour('accent');
  const server = roleColour('primary');
  const danger = roleColour('danger');
  const left = 12;
  const right = 238;
  const w = 210;
  const on = (part: 'gateway' | 'handler' | 'namespace' | 'event') => trace || highlight === part || (part === 'event' && highlight === 'handler');
  const box = (key: string, x: number, y: number, bw: number, label: string, lit: boolean, size = 16) => (
    <g key={key}>
      <SketchRect seedKey={`p4/map/${key}`} x={x} y={y} w={bw} h={50} rounded stroke={lit ? accent : server} strokeWidth={lit ? 3 : 1.6} fill={lit ? accent : undefined} />
      <Label x={x + bw / 2} y={y + 25} size={size} weight={lit ? 600 : undefined}>{label}</Label>
    </g>
  );
  const down = (key: string, x: number, y1: number, y2: number, lit: boolean) => (
    <SketchArrow seedKey={`p4/map/${key}`} x1={x} y1={y1} x2={x} y2={y2} stroke={lit ? accent : MUTED} strokeWidth={lit ? 2.6 : 1.6} />
  );
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="controller เทียบกับ gateway">
      <Label x={left + w / 2} y={24} size={18} weight={600} fill={MUTED}>HTTP</Label>
      <Label x={right + w / 2} y={24} size={18} weight={600} fill={server}>Socket.IO</Label>

      {box('h1a', left, 44, 92, '/lesson01', false)}
      {box('h1b', left + 102, 44, 108, 'GET /notice', false)}
      {down('hd1', left + w / 2, 98, 130, false)}
      {box('h2', left, 134, w, '@Controller', false)}
      {down('hd2', left + w / 2, 188, 220, false)}
      {box('h3', left, 224, w, '@Get', false)}

      {box('s1a', right, 44, 100, '/lesson04', on('namespace'))}
      {box('s1b', right + 110, 44, 100, "'hello'", on('event'))}
      {down('sd1', right + w / 2, 98, 130, Boolean(trace))}
      {broken ? (
        <g>
          <SketchRect seedKey="p4/map/s2broken" x={right} y={134} w={w} h={50} rounded stroke={danger} strokeWidth={2.4} dashed />
          <Label x={right + w / 2} y={159} size={16} fill={danger}>@WebSocketGateway</Label>
        </g>
      ) : (
        box('s2', right, 134, w, '@WebSocketGateway', on('gateway'))
      )}
      <g opacity={broken ? 0.3 : 1}>
        {down('sd2', right + w / 2, 188, 220, Boolean(trace))}
        {box('s3', right, 224, w, '@SubscribeMessage', on('handler'))}
      </g>
      {highlight === 'handler' ? <Label x={right + w / 2} y={302} size={16} fill={accent} weight={600}>return → คำตอบกลับ</Label> : null}
      {broken ? <Label x={right + w / 2} y={302} size={16} fill={danger} weight={600}>ไม่อยู่ใน providers</Label> : null}
    </svg>
  );
}

// คำสั่งฝั่ง client เรียงตามเวลา: 1 io(url) → 2 event open → 3 event connect (ได้ id) → 4 event upgrade → 5 emitWithAck
//   highlight = ขั้นที่สไลด์พูดถึง; ขั้น 2-4 เป็น event ที่ server/สายส่งมาให้เรา (ลูกศรชี้เข้า browser), 1 กับ 5 เราเป็นคนเริ่ม
export function ClientSteps({ highlight }: { highlight?: 1 | 2 | 3 | 4 | 5 }) {
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const rows: { n: 1 | 2 | 3 | 4 | 5; label: string; dir: 'out' | 'in' | 'both' }[] = [
    { n: 1, label: 'io(url)', dir: 'out' },
    { n: 2, label: 'open', dir: 'in' },
    { n: 3, label: 'connect + id', dir: 'in' },
    { n: 4, label: 'upgrade', dir: 'in' },
    { n: 5, label: 'emitWithAck', dir: 'both' },
  ];
  const top = 18;
  const pitch = 60;
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="คำสั่งฝั่ง client เรียงตามเวลา">
      <SketchRect seedKey="p4/steps/server" x={368} y={top} w={78} h={pitch * 4 + 44} rounded stroke={server} strokeWidth={1.8} />
      <Label x={407} y={top + (pitch * 4 + 44) / 2} size={17} weight={600}>server</Label>
      {rows.map((row, i) => {
        const y = top + i * pitch;
        const on = highlight === row.n;
        const colour = on ? accent : browser;
        const arrow = on ? accent : MUTED;
        const mid = y + 22;
        return (
          <g key={row.n}>
            <SketchEllipse seedKey={`p4/steps/badge/${row.n}`} cx={30} cy={mid} w={30} h={30} stroke={colour} strokeWidth={on ? 3 : 1.6} fill={on ? accent : undefined} />
            <Label x={30} y={mid} size={16} weight={600}>{String(row.n)}</Label>
            <SketchRect seedKey={`p4/steps/chip/${row.n}`} x={58} y={y} w={176} h={44} rounded stroke={colour} strokeWidth={on ? 3 : 1.6} fill={on ? accent : undefined} />
            <Label x={146} y={mid} size={16} weight={on ? 600 : undefined}>{row.label}</Label>
            {row.dir === 'out' ? <SketchArrow seedKey={`p4/steps/arrow/${row.n}`} x1={242} y1={mid} x2={360} y2={mid} stroke={arrow} strokeWidth={on ? 2.6 : 1.6} /> : null}
            {row.dir === 'in' ? <SketchArrow seedKey={`p4/steps/arrow/${row.n}`} x1={360} y1={mid} x2={242} y2={mid} stroke={arrow} strokeWidth={on ? 2.6 : 1.6} /> : null}
            {row.dir === 'both' ? (
              <>
                <SketchArrow seedKey={`p4/steps/arrow/${row.n}/out`} x1={242} y1={mid - 8} x2={360} y2={mid - 8} stroke={arrow} strokeWidth={on ? 2.6 : 1.6} />
                <SketchArrow seedKey={`p4/steps/arrow/${row.n}/in`} x1={360} y1={mid + 8} x2={242} y2={mid + 8} stroke={arrow} strokeWidth={on ? 2.6 : 1.6} />
              </>
            ) : null}
          </g>
        );
      })}
    </svg>
  );
}

// ลืมใส่ namespace: io(url) เฉยๆ ต่อเข้า "/" ซึ่งไม่มี gateway รับ event ส่วน gateway อยู่ที่ /lesson04
export function WrongDoor() {
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const danger = roleColour('danger');
  const success = roleColour('success');
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="ต่อเข้า namespace ผิด">
      <SketchRect seedKey="p4/door/browser" x={14} y={110} w={96} h={110} rounded stroke={browser} strokeWidth={1.8} />
      <Label x={62} y={165} size={17} weight={600}>browser</Label>
      <SketchRect seedKey="p4/door/server" x={290} y={30} w={156} h={270} rounded stroke={server} strokeWidth={1.8} />
      <Label x={368} y={56} size={17} weight={600}>server</Label>

      <SketchRect seedKey="p4/door/root" x={306} y={84} w={124} h={74} rounded stroke={danger} strokeWidth={2.4} dashed />
      <Label x={368} y={112} size={17}>"/"</Label>
      <Label x={368} y={138} size={16} fill={danger}>ไม่มี gateway</Label>
      <SketchRect seedKey="p4/door/lesson" x={306} y={186} w={124} h={74} rounded stroke={success} strokeWidth={2.4} />
      <Label x={368} y={214} size={17}>/lesson04</Label>
      <Label x={368} y={240} size={16} fill={success}>gateway</Label>

      <SketchArrow seedKey="p4/door/wrong" x1={116} y1={150} x2={298} y2={121} stroke={danger} strokeWidth={2.6} />
      <Label x={190} y={104} size={16} fill={danger} weight={600}>io(url)</Label>
      <SketchLine seedKey="p4/door/x1" x1={186} y1={160} x2={210} y2={184} stroke={danger} strokeWidth={3} />
      <SketchLine seedKey="p4/door/x2" x1={210} y1={160} x2={186} y2={184} stroke={danger} strokeWidth={3} />
      <Label x={198} y={206} size={16} fill={danger}>ไม่มีใครรับ</Label>
    </svg>
  );
}

// สะพานไปบท 05: เส้นชีวิตของ socket หนึ่งตัว ต่อติด → หลุด → ต่อใหม่
export function Lifeline() {
  const success = roleColour('success');
  const danger = roleColour('danger');
  const y = 170;
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="connect, disconnect, reconnect">
      <Label x={230} y={40} size={18} weight={600}>บท 05: socket หนึ่งตัว</Label>
      <SketchLine seedKey="p4/life/a" x1={30} y1={y} x2={196} y2={y} stroke={success} strokeWidth={3} />
      <SketchLine seedKey="p4/life/gap" x1={204} y1={y} x2={256} y2={y} stroke={danger} strokeWidth={2.4} dashed />
      <SketchArrow seedKey="p4/life/b" x1={264} y1={y} x2={436} y2={y} stroke={success} strokeWidth={3} />
      <SketchLine seedKey="p4/life/m1" x1={60} y1={y - 20} x2={60} y2={y + 20} stroke={success} strokeWidth={3} />
      <Label x={60} y={y - 40} size={16} fill={success} weight={600}>connect</Label>
      <SketchLine seedKey="p4/life/m2" x1={200} y1={y - 20} x2={200} y2={y + 20} stroke={danger} strokeWidth={3} />
      <Label x={200} y={y + 44} size={16} fill={danger} weight={600}>disconnect</Label>
      <SketchLine seedKey="p4/life/m3" x1={260} y1={y - 20} x2={260} y2={y + 20} stroke={success} strokeWidth={3} />
      <Label x={290} y={y - 40} size={16} fill={success} weight={600}>reconnect</Label>
    </svg>
  );
}
