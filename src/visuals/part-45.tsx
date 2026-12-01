import { roleColour, SketchArrow, SketchLine, SketchRect } from '../components';

const tabs = [
  { name: 'A', x: 29, receives: true },
  { name: 'B', x: 166, receives: true },
  { name: 'C', x: 329, receives: false },
];

export function ChatRoomFlow({ mode = 'overview' }: { mode?: 'overview' | 'trace' | 'watchout' }) {
  const server = roleColour('primary');
  const browser = roleColour('secondary');
  const message = roleColour('accent');
  const delivered = roleColour('success');
  const danger = roleColour('danger');
  const neutral = roleColour('neutral');
  const traced = mode !== 'overview';
  const watchout = mode === 'watchout';
  const incoming = watchout ? danger : traced ? message : neutral;
  const outgoing = traced ? message : neutral;
  const requestLabel = watchout ? 'from: b' : traced ? 'general · hi' : '{ room, text }';

  return (
    <svg
      viewBox="0 0 460 330"
      className="rs-figure"
      role="img"
      aria-label={watchout ? 'แท็บ A ใส่ชื่อ b แต่ server ส่งข้อความด้วยชื่อ a ที่เก็บไว้' : 'แท็บ A ส่งข้อความผ่าน server ไปถึงแท็บ A และ B ในห้อง general'}
      textAnchor="middle"
      dominantBaseline="central"
      fontSize={17}
    >
      <SketchRect seedKey="p44/server" x={172} y={16} w={140} h={59} rounded stroke={server} strokeWidth={2} fill={server} />
      <text x={242} y={45} fontSize={20} fontWeight={600}>server</text>

      <SketchLine seedKey="p44/request-up" x1={50} y1={244} x2={50} y2={168} stroke={incoming} strokeWidth={2} />
      <SketchLine seedKey="p44/request-up-top" x1={50} y1={97} x2={50} y2={45} stroke={incoming} strokeWidth={2} />
      <SketchArrow seedKey="p44/request-right" x1={50} y1={45} x2={168} y2={45} stroke={incoming} strokeWidth={2} />
      <SketchRect seedKey="p44/request" x={23} y={100} w={131} h={65} rounded stroke={incoming} strokeWidth={2} fill={incoming} />
      <text x={88} y={118} fontWeight={600}>chat:send</text>
      <text x={88} y={145} fill={watchout ? danger : undefined}>{requestLabel}</text>

      <SketchArrow seedKey="p44/emit" x1={242} y1={78} x2={242} y2={99} stroke={outgoing} strokeWidth={2} />
      <SketchRect seedKey="p44/message" x={169} y={103} w={146} h={62} rounded stroke={outgoing} strokeWidth={traced ? 2.7 : 1.8} fill={traced ? message : undefined} />
      <text x={242} y={119} fontWeight={600}>chat:message</text>
      <text x={242} y={146}>{traced ? 'a: hi' : '{ from, text }'}</text>

      <SketchLine seedKey="p44/delivery-down" x1={242} y1={168} x2={242} y2={197} stroke={outgoing} strokeWidth={2} />
      <SketchLine seedKey="p44/delivery-fan" x1={108} y1={197} x2={242} y2={197} stroke={outgoing} strokeWidth={2} />
      <SketchArrow seedKey="p44/delivery-A" x1={108} y1={197} x2={108} y2={242} stroke={outgoing} strokeWidth={2} />
      <SketchArrow seedKey="p44/delivery-B" x1={242} y1={197} x2={242} y2={242} stroke={outgoing} strokeWidth={2} />

      <SketchRect seedKey="p44/general" x={14} y={217} w={283} h={99} rounded dashed stroke={traced ? delivered : server} strokeWidth={2} />
      <SketchRect seedKey="p44/other" x={316} y={217} w={130} h={99} rounded dashed stroke={neutral} strokeWidth={2} />
      <text x={156} y={298} fontWeight={600}>ห้อง general</text>
      <text x={381} y={298} fontWeight={600}>ห้อง other</text>

      {tabs.map(({ name, x, receives }) => (
        <g key={name}>
          <SketchRect seedKey={`p44/tab-${name}`} x={x} y={246} w={104} h={35} rounded stroke={browser} strokeWidth={2} fill={traced && receives ? browser : undefined} />
          <text x={x + 52} y={263} fontWeight={600}>{`แท็บ ${name}`}</text>
        </g>
      ))}
    </svg>
  );
}
