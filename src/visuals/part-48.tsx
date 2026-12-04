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

function Dot(props: { x: number; y: number; n: number }) {
  const accent = roleColour('accent');
  return (
    <g>
      <SketchEllipse seedKey={`p48/dot/${props.n}`} cx={props.x} cy={props.y} w={26} h={26} stroke={accent} strokeWidth={2} fill={accent} />
      <Label x={props.x} y={props.y + 1} size={16} weight={700} fill={accent}>{String(props.n)}</Label>
    </g>
  );
}

export type MergeStep = 'live' | 'race' | 'result' | 'numbered' | 'reverse' | 'merge';
export type MergeWrong = 'replace' | 'noReverse';

/**
 * One drawing for the whole Part: the two ways a message reaches the chat list.
 * The server's REST route gives the saved history (newest first); the Socket.IO event gives one live message.
 * The browser's list at the bottom holds them in one array, oldest first, with the live messages at the end.
 * Every element sits in the same place on every slide.
 * - live: only the socket and its live message; the history has not been asked for
 * - race: the REST request is out (dashed "รอ…") while the live message is already in the list
 * - result: the history has arrived; the list holds history then the live message
 * - numbered: result with dots 1 (REST), 2 (history rows), 3 (the seam before the live row)
 * - reverse: the REST response shown newest-first next to the list's oldest-first rows, with "กลับลำดับ"
 * - merge: the seam before the live row is drawn, so the learner sees where the history ends
 * `highlight="rest"` lights the REST card and its arrow; `wrong` draws a mistake in the danger colour:
 * `replace` loses the live row, `noReverse` puts the history newest-first in the list.
 */
export function MergeList({ step, highlight, wrong }: { step: MergeStep; highlight?: 'rest'; wrong?: MergeWrong }) {
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  const lit = highlight === 'rest';
  const showRest = step !== 'live';
  const showSourceRows = step === 'reverse' || step === 'merge' || wrong !== undefined;
  const showAnswered = (step === 'result' || step === 'numbered') && wrong === undefined;
  const waiting = step === 'race';
  const showList = step !== 'live' && step !== 'race';
  const showFlip = (step === 'reverse' || step === 'merge') && wrong === undefined;
  const showSeam = step === 'merge' && wrong === undefined;
  const listHistory = showList;
  const replace = wrong === 'replace';
  const noReverse = wrong === 'noReverse';
  const restStroke = lit ? accent : server;
  const restWidth = lit ? 3 : 1.8;
  const arrowWidth = lit ? 3.4 : 2.4;

  return (
    <svg
      viewBox="0 0 460 330"
      className="rs-figure"
      role="img"
      aria-label={replace
        ? 'ประวัติจาก REST แทนที่รายการ ข้อความสดที่มาก่อนจึงหาย'
        : noReverse
          ? 'ประวัติขึ้นกลับด้าน ข้อความใหม่ขึ้นก่อนข้อความเก่า'
          : 'ประวัติจาก REST กับข้อความสดจาก chat:message รวมเป็นรายการเดียว'}
    >
      {showRest ? (
        <g>
          <SketchRect
            seedKey="p48/rest/card"
            x={14}
            y={14}
            w={204}
            h={126}
            rounded
            stroke={restStroke}
            strokeWidth={restWidth}
            fill={lit ? accent : server}
          />
          <Label x={116} y={36} size={17} weight={700}>REST</Label>
          <Label x={116} y={60} size={16} fill={MUTED}>GET …/messages</Label>
          {showAnswered ? <Label x={116} y={96} size={16} fill={success}>ตอบแล้ว</Label> : null}
          {showSourceRows ? (
            <g>
              <SketchRect seedKey="p48/rest/new" x={44} y={84} w={144} h={24} rounded stroke={accent} strokeWidth={1.6} fill={accent} />
              <Label x={116} y={96} size={16}>ใหม่</Label>
              <SketchRect seedKey="p48/rest/old" x={44} y={112} w={144} h={24} rounded stroke={accent} strokeWidth={1.6} fill={accent} />
              <Label x={116} y={124} size={16}>เก่า</Label>
            </g>
          ) : null}
        </g>
      ) : null}

      <SketchRect seedKey="p48/socket/card" x={242} y={14} w={204} h={126} rounded stroke={server} strokeWidth={1.8} fill={server} />
      <Label x={344} y={36} size={17} weight={700}>Socket.IO</Label>
      <Label x={344} y={60} size={16} fill={MUTED}>chat:message</Label>
      <SketchRect seedKey="p48/socket/live" x={292} y={82} w={104} h={28} rounded stroke={accent} strokeWidth={2} fill={accent} />
      <Label x={344} y={96} size={16} weight={600}>สด</Label>

      {showRest ? (
        <g>
          <SketchArrow
            seedKey="p48/rest/arrow"
            x1={60}
            y1={140}
            x2={60}
            y2={186}
            stroke={accent}
            strokeWidth={arrowWidth}
            dashed={waiting}
          />
          <Label x={74} y={174} size={16} fill={waiting ? MUTED : accent} anchor="start">{waiting ? 'รอ…' : showFlip ? 'กลับลำดับ' : 'ประวัติ'}</Label>
        </g>
      ) : null}

      <SketchArrow seedKey="p48/socket/arrow" x1={344} y1={140} x2={344} y2={186} stroke={accent} strokeWidth={2.4} />
      <Label x={330} y={174} size={16} fill={accent} anchor="end">ข้อความสด</Label>

      <SketchRect seedKey="p48/list/card" x={40} y={190} w={380} h={124} rounded stroke={browser} strokeWidth={1.8} fill={browser} />
      <Label x={230} y={210} size={17} weight={700}>รายการใน browser</Label>
      {noReverse ? <Label x={416} y={210} size={16} fill={danger} anchor="end">ผิดลำดับ</Label> : null}

      {listHistory ? (
        <g>
          <SketchRect
            seedKey="p48/list/row1"
            x={76}
            y={222}
            w={322}
            h={26}
            rounded
            stroke={noReverse ? danger : accent}
            strokeWidth={noReverse ? 2.4 : 1.6}
            fill={noReverse ? danger : accent}
          />
          <Label x={237} y={235} size={16} fill={noReverse ? danger : INK}>{noReverse ? 'ใหม่' : 'เก่า'}</Label>
          <SketchRect
            seedKey="p48/list/row2"
            x={76}
            y={250}
            w={322}
            h={26}
            rounded
            stroke={noReverse ? danger : accent}
            strokeWidth={noReverse ? 2.4 : 1.6}
            fill={noReverse ? danger : accent}
          />
          <Label x={237} y={263} size={16} fill={noReverse ? danger : INK}>{noReverse ? 'เก่า' : 'ใหม่'}</Label>
        </g>
      ) : (
        <g>
          <SketchRect seedKey="p48/list/wait" x={76} y={222} w={322} h={54} rounded stroke={MUTED} strokeWidth={1.4} dashed />
          <Label x={237} y={249} size={16} fill={MUTED}>{step === 'live' ? 'ยังไม่ขอประวัติ' : 'รอประวัติ…'}</Label>
        </g>
      )}

      {showSeam ? <SketchLine seedKey="p48/list/seam" x1={76} y1={279} x2={398} y2={279} stroke={accent} strokeWidth={3} /> : null}

      <SketchRect
        seedKey="p48/list/live"
        x={76}
        y={282}
        w={322}
        h={26}
        rounded
        stroke={replace ? danger : accent}
        strokeWidth={replace ? 2.4 : step === 'merge' ? 2.6 : 1.8}
        fill={replace ? danger : accent}
        dashed={replace}
      />
      <Label x={237} y={295} size={16} fill={replace ? danger : INK} weight={600}>{replace ? 'หาย' : 'สด'}</Label>

      {step === 'numbered' ? (
        <g>
          <Dot x={190} y={36} n={1} />
          <Dot x={60} y={235} n={2} />
          <Dot x={60} y={279} n={3} />
        </g>
      ) : null}
    </svg>
  );
}
