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
      <SketchEllipse seedKey={`p26/dot/${props.n}`} cx={props.x} cy={props.y} w={26} h={26} stroke={accent} strokeWidth={2} fill={accent} />
      <Label x={props.x} y={props.y + 1} size={16} weight={700} fill={accent}>{String(props.n)}</Label>
    </g>
  );
}

export type EventLineStep = 'arrive' | 'listen' | 'wait' | 'numbered' | 'late';
export type EventLineHighlight = 'socket' | 'name' | 'handler' | 'data';

/**
 * One drawing for the whole Part: browser on the left, server on the right, the line between them,
 * a socket frame inside the browser holding an ear for the event name and the handler it calls.
 * - arrive: the event reaches a browser whose ear is not attached yet
 * - listen: the ear is attached, the handler runs, the data lands in it
 * - wait: the ear waits on the line; nothing is asked, and connect() is what opens the line
 * - numbered: listen with the four parts numbered
 * - late: the connect event passes an empty ear, and the ear is attached afterwards (danger)
 * `highlight` lights one part: the socket frame, the event name, the handler, or the data.
 */
export function EventLine(props: { step: EventLineStep; highlight?: EventLineHighlight; wrong?: 'late' }) {
  const { step, highlight, wrong } = props;
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const late = step === 'late' || wrong === 'late';
  const heard = !late && step !== 'arrive';
  const waiting = step === 'wait';
  const numbered = step === 'numbered';
  const nameLit = highlight === 'name';
  const socketLit = highlight === 'socket';
  const handlerLit = highlight === 'handler';
  const dataLit = highlight === 'data';
  const eventColour = late ? danger : accent;
  const socketColour = socketLit ? accent : browser;
  const earStroke = late ? danger : heard ? accent : MUTED;
  const earWidth = late ? 2 : nameLit ? 3 : heard ? 2.2 : 1.6;
  const handlerStroke = handlerLit ? accent : browser;
  const dataColour = late ? danger : dataLit ? accent : INK;
  const description = late
    ? 'event connect ผ่านหูที่ยังว่างไป แล้วค่อยผูกหูทีหลัง'
    : waiting
      ? 'client ผูกหู welcome รออยู่ ไม่ได้ถาม server และ connect() เป็นคนเปิดสาย'
      : step === 'arrive'
        ? 'server ส่ง event welcome พร้อมข้อความมาถึง browser ที่ยังไม่มีหู'
        : 'client ผูกหู welcome ไว้ เมื่อ event มาถึง handler จึงถูกเรียกพร้อมข้อมูล';
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label={description}>
      <SketchRect seedKey="p26/browser" x={12} y={36} w={250} h={270} rounded stroke={browser} strokeWidth={1.8} />
      <Label x={137} y={62} size={18} weight={600} fill={browser}>browser</Label>

      <SketchRect seedKey="p26/server" x={338} y={36} w={110} h={270} rounded stroke={server} strokeWidth={1.8} />
      <Label x={393} y={62} size={18} weight={600} fill={server}>server</Label>
      <Label x={393} y={90} fill={MUTED}>lesson26</Label>

      <SketchRect seedKey="p26/socket" x={28} y={82} w={218} h={198} rounded stroke={socketColour} strokeWidth={socketLit ? 3 : 1.8} />
      <Label x={137} y={264} fill={socketLit ? accent : MUTED} weight={socketLit ? 600 : undefined}>socket</Label>

      <SketchRect
        seedKey="p26/ear"
        x={44}
        y={98}
        w={186}
        h={48}
        rounded
        dashed={!heard || late}
        stroke={earStroke}
        strokeWidth={earWidth}
        fill={heard && nameLit ? accent : undefined}
      />
      {heard ? (
        <Label x={137} y={122} fill={nameLit ? accent : INK} weight={nameLit ? 600 : undefined}>{`'welcome'`}</Label>
      ) : (
        <Label x={137} y={late ? 132 : 122} fill={late ? danger : MUTED}>{late ? 'ผ่านไป' : 'ยังไม่มีหู'}</Label>
      )}

      {heard ? (
        <>
          <SketchLine seedKey="p26/ear/link" x1={137} y1={146} x2={137} y2={184} stroke={accent} strokeWidth={1.8} />
          <SketchRect
            seedKey="p26/handler"
            x={44}
            y={184}
            w={186}
            h={60}
            rounded
            stroke={handlerStroke}
            strokeWidth={handlerLit ? 3 : 1.8}
            fill={handlerLit ? accent : undefined}
          />
          <Label x={137} y={204}>{'(data) => …'}</Label>
          <Label x={137} y={232} fill={dataColour} weight={dataLit ? 600 : undefined}>{"data = 'ยินดี…'"}</Label>
        </>
      ) : late ? (
        <>
          <SketchLine seedKey="p26/late/link" x1={137} y1={146} x2={137} y2={156} stroke={MUTED} strokeWidth={1.6} dashed />
          <Label x={137} y={168} fill={MUTED}>{`'connect'`}</Label>
          <Label x={137} y={188} fill={MUTED}>ทีหลัง</Label>
        </>
      ) : null}

      <SketchArrow
        seedKey="p26/event/arrow"
        x1={338}
        y1={122}
        x2={230}
        y2={122}
        stroke={eventColour}
        strokeWidth={late || nameLit || dataLit ? 3 : 2.2}
      />
      <SketchRect
        seedKey="p26/event/pill"
        x={260}
        y={80}
        w={76}
        h={30}
        rounded
        stroke={eventColour}
        strokeWidth={late || nameLit ? 2.8 : 2}
        fill={eventColour}
      />
      <Label x={298} y={95} fill={late ? danger : INK} weight={600}>{late ? 'connect' : 'welcome'}</Label>
      {late ? (
        <SketchLine seedKey="p26/late/pass" x1={230} y1={110} x2={60} y2={110} stroke={danger} strokeWidth={2} dashed />
      ) : (
        <>
          <SketchRect seedKey="p26/data/pill" x={264} y={140} w={70} h={30} rounded stroke={accent} strokeWidth={dataLit ? 2.8 : 2} fill={accent} />
          <Label x={299} y={155} weight={dataLit ? 600 : undefined}>ข้อความ</Label>
          {heard ? (
            <SketchArrow seedKey="p26/data/arrow" x1={299} y1={170} x2={230} y2={204} stroke={dataLit ? accent : MUTED} strokeWidth={dataLit ? 3 : 1.8} />
          ) : null}
        </>
      )}

      {waiting ? (
        <>
          <SketchLine seedKey="p26/ask" x1={262} y1={64} x2={338} y2={64} stroke={MUTED} strokeWidth={1.6} dashed />
          <Label x={300} y={46} fill={MUTED}>ไม่ถาม</Label>
          <Label x={137} y={294} fill={MUTED}>connect()</Label>
        </>
      ) : null}
      {late ? <Label x={137} y={294} fill={MUTED}>connect()</Label> : null}

      {numbered ? (
        <>
          <Dot x={28} y={280} n={1} />
          <Dot x={44} y={98} n={2} />
          <Dot x={44} y={184} n={3} />
          <Dot x={230} y={232} n={4} />
        </>
      ) : null}
    </svg>
  );
}
