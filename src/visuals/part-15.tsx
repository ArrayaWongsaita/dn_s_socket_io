import { roleColour, SketchArrow, SketchEllipse, SketchLine, SketchRect } from '../components';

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

function Dot(props: { x: number; y: number; n: number }) {
  const accent = roleColour('accent');
  return (
    <g>
      <SketchEllipse seedKey={`p15/dot/${props.n}`} cx={props.x} cy={props.y} w={26} h={26} stroke={accent} strokeWidth={2} fill={accent} />
      <Label x={props.x} y={props.y + 1} size={16} weight={700} fill={accent}>{String(props.n)}</Label>
    </g>
  );
}

export type GatewayDoorStep = 'known' | 'arrive' | 'all' | 'numbered' | 'reconnect';
export type GatewayDoorHighlight = 'id' | 'list';
export type GatewayDoorWrong = 'once' | 'user';

/**
 * One drawing for the whole Part: a browser line on the left and the gateway on the right. Every new socket walks through the
 * gateway's door (`handleConnection`), gets an id, and the gateway can keep that id in `ids`; `who` reads how many it kept.
 * Every element sits in the same place on every slide.
 * - known: the open websocket line and the client's socket.id, the gateway's door still empty
 * - arrive: one socket through the door, labelled client, with its id
 * - all: a second tab and its own id, the ids list and the who count
 * - numbered: all with dots 1–4 for the parts slides (class, door, id, store)
 * - reconnect: the same user with an old line and a new line, two different ids
 * `highlight="id"` lights the id tags; `highlight="list"` lights the ids list and who.
 * `wrong="once"` draws the second line in danger with its id not kept; `wrong="user"` draws one user with two ids.
 */
export function GatewayDoor(props: { step: GatewayDoorStep; highlight?: GatewayDoorHighlight; wrong?: GatewayDoorWrong }) {
  const { step, highlight, wrong } = props;
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  const known = step === 'known';
  const arrive = step === 'arrive';
  const reconnect = step === 'reconnect';
  const twoTabs = step === 'all' || step === 'numbered' || wrong === 'once';
  const list = step === 'all' || step === 'numbered' || reconnect || wrong === 'once';
  const showWho = list;
  const wrongOnce = wrong === 'once';
  const wrongUser = wrong === 'user';
  const idLit = highlight === 'id' && !wrong;
  const listLit = highlight === 'list' && !wrong;
  const tab1Colour = known ? success : accent;
  const doorColour = known ? MUTED : accent;
  const idTag = (x: number, y: number, text: string, colour: string, lit: boolean, dashed = false) => (
    <g>
      <SketchRect seedKey={`p15/tag/${x}/${y}`} x={x} y={y} w={84} h={30} rounded stroke={colour} strokeWidth={lit ? 2.8 : 1.6} fill={lit ? accent : undefined} dashed={dashed} />
      <Label x={x + 42} y={y + 15} size={16} weight={600} fill={lit ? INK : colour}>{text}</Label>
    </g>
  );

  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="gateway กับประตู handleConnection: แต่ละแท็บที่ต่อเข้ามาได้ id ของตัวเอง และ gateway เก็บ id ไว้ใน ids">
      <SketchRect seedKey="p15/tab1" x={10} y={34} w={104} h={104} rounded stroke={browser} strokeWidth={1.8} />
      <Label x={62} y={reconnect ? 52 : 58} size={reconnect ? 16 : 17} weight={600}>{reconnect ? 'ผู้ใช้คนเดิม' : 'แท็บ 1'}</Label>
      {reconnect ? (
        <g>
          {idTag(20, 68, '"Ggp…"', danger, false, true)}
          {idTag(20, 104, '"WU0…"', success, false)}
        </g>
      ) : (
        <g>
          {idTag(20, 72, '"Ggp…"', accent, idLit)}
          <Label x={62} y={120} size={16} fill={MUTED}>socket.id</Label>
        </g>
      )}

      {twoTabs ? (
        <g>
          <SketchRect seedKey="p15/tab2" x={10} y={190} w={104} h={104} rounded stroke={browser} strokeWidth={1.8} />
          <Label x={62} y={214} size={17} weight={600}>แท็บ 2</Label>
          {idTag(20, 228, '"WU0…"', wrongOnce ? danger : accent, false, wrongOnce)}
          <Label x={62} y={276} size={16} fill={MUTED}>socket.id</Label>
        </g>
      ) : null}

      <SketchRect seedKey="p15/gateway" x={205} y={18} w={245} h={294} rounded stroke={server} strokeWidth={1.8} />
      <Label x={327} y={38} size={17} weight={600} fill={server}>gateway</Label>

      {known ? (
        <g>
          <SketchRect seedKey="p15/door/empty" x={219} y={54} w={217} h={52} rounded stroke={MUTED} strokeWidth={1.4} dashed />
          <Label x={327} y={80} size={16} fill={MUTED}>ยังไม่มี handleConnection</Label>
        </g>
      ) : (
        <g>
          <SketchRect seedKey="p15/door" x={219} y={54} w={217} h={52} rounded stroke={doorColour} strokeWidth={2.4} fill={accent} />
          <Label x={327} y={80} size={17} weight={600}>handleConnection</Label>
        </g>
      )}

      {reconnect ? (
        <g>
          <SketchArrow seedKey="p15/line/old" x1={114} y1={82} x2={215} y2={72} stroke={danger} strokeWidth={2} dashed />
          <SketchArrow seedKey="p15/line/new" x1={114} y1={116} x2={215} y2={96} stroke={success} strokeWidth={2.6} />
        </g>
      ) : (
        <g>
          <SketchArrow seedKey="p15/line/1" x1={114} y1={86} x2={215} y2={80} stroke={tab1Colour} strokeWidth={arrive || twoTabs ? 2.6 : 1.8} />
          {twoTabs ? (
            <SketchArrow seedKey="p15/line/2" x1={114} y1={242} x2={215} y2={98} stroke={wrongOnce ? danger : accent} strokeWidth={2} dashed={wrongOnce} />
          ) : null}
        </g>
      )}

      <Label x={157} y={64} size={16} fill={success}>websocket</Label>
      {!known && !reconnect ? <Label x={152} y={104} size={16} fill={accent}>client</Label> : null}

      {list ? (
        <g>
          <SketchRect seedKey="p15/list" x={219} y={120} w={217} h={134} rounded stroke={server} strokeWidth={listLit ? 2.8 : 1.4} fill={listLit ? accent : undefined} />
          <Label x={233} y={140} size={16} weight={600} anchor="start">ids</Label>
          <SketchLine seedKey="p15/list/rule" x1={233} y1={150} x2={437} y2={150} stroke={MUTED} strokeWidth={1.2} />
          <SketchRect seedKey="p15/list/row1" x={233} y={160} w={189} h={32} rounded stroke={accent} strokeWidth={idLit ? 2.4 : 1.4} fill={idLit ? accent : undefined} />
          <Label x={327} y={176} size={16} fill={INK}>"Ggp…"</Label>
          {wrongOnce ? (
            <g>
              <SketchRect seedKey="p15/list/row2/empty" x={233} y={202} w={189} h={32} rounded stroke={danger} strokeWidth={1.6} dashed />
              <Label x={327} y={218} size={16} fill={danger}>ไม่ได้เก็บ</Label>
            </g>
          ) : (
            <g>
              <SketchRect seedKey="p15/list/row2" x={233} y={202} w={189} h={32} rounded stroke={accent} strokeWidth={idLit ? 2.4 : 1.4} fill={idLit ? accent : undefined} />
              <Label x={327} y={218} size={16} fill={INK}>"WU0…"</Label>
            </g>
          )}
        </g>
      ) : null}

      {showWho ? (
        <g>
          <SketchRect seedKey="p15/who" x={219} y={266} w={110} h={32} rounded stroke={wrongOnce ? danger : accent} strokeWidth={2} fill={wrongOnce ? danger : accent} />
          <Label x={274} y={282} size={16} weight={600} fill={wrongOnce ? danger : INK}>{`who = ${wrongOnce ? 1 : 2}`}</Label>
        </g>
      ) : null}
      {wrongUser ? <Label x={390} y={282} size={16} fill={danger} weight={600}>คนเดียว 2 id</Label> : null}

      {step === 'numbered' ? (
        <g>
          <Dot x={217} y={32} n={1} />
          <Dot x={225} y={62} n={2} />
          <Dot x={106} y={87} n={3} />
          <Dot x={241} y={176} n={4} />
        </g>
      ) : null}
    </svg>
  );
}
