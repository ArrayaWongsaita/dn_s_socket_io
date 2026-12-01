import { roleColour, SketchArrow, SketchLine, SketchRect } from '../components';

const channels = [
  { name: 'news', gateway: 'NewsGateway', x: 40 },
  { name: 'sports', gateway: 'SportsGateway', x: 246 },
] as const;

const ink = '#2b2b2b';
const server = roleColour('primary');
const browser = roleColour('secondary');
const event = roleColour('accent');
const danger = roleColour('danger');
const success = roleColour('success');

function Label({ x, y, children, fill = ink }: { x: number; y: number; children: string; fill?: string }) {
  return (
    <text x={x} y={y} fill={fill} fontSize={18} fontWeight={600} textAnchor="middle" dominantBaseline="middle">
      {children}
    </text>
  );
}

export function NamespaceDoors({ mode = 'overview' }: { mode?: 'overview' | 'trace' | 'watchout' }) {
  const description = mode === 'trace'
    ? 'แท็บ news ส่ง who เข้าช่อง news และได้รับคำตอบ news กลับมา'
    : 'server เดียวมีช่อง news และ sports แต่ละช่องมี handler ของ who แยกกัน';

  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label={description}>
      <SketchRect seedKey="p38/server" x={16} y={18} w={428} h={191} rounded stroke={server} strokeWidth={2} />
      <Label x={230} y={42} fill={server}>server</Label>

      {channels.map(({ name, gateway, x }) => {
        const center = x + 87;
        const trace = mode === 'trace' && name === 'news';
        const active = trace || mode === 'watchout';
        return (
          <g key={name}>
            <SketchRect seedKey={`p38/door/${name}`} x={x} y={66} w={174} h={128} rounded stroke={trace ? success : server} strokeWidth={trace ? 2.8 : 1.8} fill={trace ? success : undefined} />
            <Label x={center} y={89}>{`ช่อง ${name}`}</Label>
            <Label x={center} y={119}>{gateway}</Label>
            <SketchRect seedKey={`p38/handler/${name}`} x={center - 42} y={142} w={84} h={34} rounded stroke={active ? event : server} strokeWidth={active ? 2.6 : 1.6} fill={active ? event : undefined} />
            <Label x={center} y={159}>who</Label>

            {trace ? (
              <>
                <SketchArrow seedKey="p38/trace/send" x1={center - 15} y1={260} x2={center - 15} y2={195} stroke={event} strokeWidth={2.8} />
                <Label x={center - 45} y={235}>who</Label>
                <SketchArrow seedKey="p38/trace/reply" x1={center + 15} y1={195} x2={center + 15} y2={260} stroke={success} strokeWidth={2.8} />
                <Label x={center + 51} y={235}>news</Label>
              </>
            ) : (
              <SketchArrow seedKey={`p38/link/${name}`} x1={center} y1={260} x2={center} y2={195} stroke={browser} strokeWidth={1.8} />
            )}

            <SketchRect seedKey={`p38/tab/${name}`} x={center - 69} y={265} w={138} h={45} rounded stroke={browser} strokeWidth={trace ? 2.6 : 1.8} fill={trace ? browser : undefined} />
            <Label x={center} y={288}>{`แท็บ ${name}`}</Label>
          </g>
        );
      })}

      {mode === 'watchout' ? (
        <g>
          <SketchLine seedKey="p38/cross/route" x1={214} y1={159} x2={246} y2={159} stroke={danger} strokeWidth={1.5} dashed />
          <SketchLine seedKey="p38/cross/down" x1={222} y1={151} x2={238} y2={167} stroke={danger} strokeWidth={3} />
          <SketchLine seedKey="p38/cross/up" x1={222} y1={167} x2={238} y2={151} stroke={danger} strokeWidth={3} />
        </g>
      ) : null}
    </svg>
  );
}
