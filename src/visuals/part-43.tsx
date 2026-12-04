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

function Dot(props: { x: number; y: number; n: number; seed: string }) {
  const accent = roleColour('accent');
  return (
    <g>
      <SketchEllipse seedKey={`p43/dot/${props.seed}/${props.n}`} cx={props.x} cy={props.y} w={26} h={26} stroke={accent} strokeWidth={2} fill={accent} />
      <Label x={props.x} y={props.y + 1} size={16} weight={700} fill={accent}>{String(props.n)}</Label>
    </g>
  );
}

export type GateStep = 'gate' | 'store' | 'read' | 'dotsData' | 'slip' | 'silent' | 'dotsError';
export type GateHighlight = 'socket' | 'data' | 'write' | 'read' | 'on' | 'event' | 'message';

/**
 * One drawing for the whole Part: browser on the left, the gate (middleware) in the middle, server on the right,
 * the socket.data locker under the gate and the connect_error slip under the browser. Every element sits in the
 * same place on every slide.
 * - gate: the two outcomes of the gate the learner already has (ผ่าน / ไม่ผ่าน)
 * - store: the locker with the name the gate kept; highlight "write" adds the store arrow and the dao tag
 * - read: whoami reads the name back; highlight "read" lights the read arrow
 * - dotsData / dotsError: the same scenes with the parts numbered
 * - slip: the refusal comes back as connect_error with the server's message
 * - silent: the same refusal with nobody listening, so the page has no reason
 * - wrong="shared": one variable outside the function, shared by two tabs
 * - wrong="blame": the server is down, so the slip says xhr poll error, not a token reason
 */
export function GateLine({ step, highlight, wrong }: { step: GateStep; highlight?: GateHighlight; wrong?: 'shared' | 'blame' }) {
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const danger = roleColour('danger');

  const dataScene = step === 'store' || step === 'read' || step === 'dotsData';
  const errorScene = step === 'slip' || step === 'silent' || step === 'dotsError' || wrong === 'blame';
  const shared = wrong === 'shared';
  const blame = wrong === 'blame';
  const silent = step === 'silent';
  const showLocker = dataScene && !shared;
  const showStore = step === 'dotsData' || (step === 'store' && highlight === 'write');
  const showRead = step === 'read' || step === 'dotsData';
  const showAnswer = step === 'read';
  const showReject = step === 'gate' || (errorScene && !blame);
  const showSocketBracket = highlight === 'socket' || step === 'dotsData';
  const gateDanger = errorScene && !blame;
  const passOpacity = errorScene ? 0.35 : 1;
  const emptyMessage = step === 'slip' && highlight === undefined && !blame;

  return (
    <svg
      viewBox="0 0 460 330"
      className="rs-figure"
      role="img"
      aria-label="ด่านตรวจระหว่าง browser กับ server: socket.data เก็บชื่อของสาย และ connect_error บอกเหตุผลเมื่อไม่ผ่าน"
    >
      <Label x={60} y={18} weight={600} fill={browser}>browser</Label>
      <Label x={400} y={18} weight={600} fill={server}>server</Label>

      <SketchRect seedKey="p43/browser" x={8} y={36} w={104} h={120} rounded stroke={browser} strokeWidth={1.8} />
      <Label x={60} y={96} weight={600}>browser</Label>
      {silent ? <Label x={60} y={122} size={16} fill={danger}>ยังไม่ต่อ</Label> : null}

      <SketchRect
        seedKey="p43/server"
        x={348}
        y={36}
        w={104}
        h={120}
        rounded
        stroke={blame ? danger : server}
        strokeWidth={blame ? 2.2 : 1.8}
        dashed={blame}
      />
      <Label x={400} y={96} weight={600}>server</Label>
      {blame ? <Label x={400} y={122} size={16} fill={danger}>ปิดอยู่</Label> : null}
      {step === 'read' ? <Label x={400} y={122} size={16} fill={accent}>whoami</Label> : null}

      <g opacity={blame ? 0.4 : 1}>
        <SketchRect
          seedKey="p43/gate"
          x={166}
          y={48}
          w={128}
          h={80}
          rounded
          stroke={gateDanger ? danger : server}
          strokeWidth={gateDanger ? 2.2 : 1.8}
          fill={gateDanger ? danger : undefined}
        />
        <Label x={230} y={78} weight={600}>ด่าน</Label>
        <Label x={230} y={104} size={16} fill={MUTED}>middleware</Label>
      </g>

      <g opacity={passOpacity}>
        <SketchArrow seedKey="p43/pass1" x1={112} y1={72} x2={162} y2={72} stroke={INK} strokeWidth={1.8} />
        <SketchArrow seedKey="p43/pass2" x1={298} y1={72} x2={344} y2={72} stroke={INK} strokeWidth={1.8} />
        <Label x={137} y={54} size={16} fill={MUTED}>auth</Label>
        <Label x={321} y={54} size={16} fill={MUTED}>ผ่าน</Label>
      </g>

      {showReject ? (
        <g>
          <SketchArrow
            seedKey="p43/reject"
            x1={162}
            y1={116}
            x2={116}
            y2={116}
            stroke={danger}
            strokeWidth={highlight === 'event' ? 3.2 : 2.4}
          />
          <Label x={139} y={174} size={16} fill={danger}>ไม่ผ่าน</Label>
        </g>
      ) : null}

      {blame ? (
        <g>
          <SketchLine seedKey="p43/blame" x1={116} y1={116} x2={162} y2={116} stroke={danger} strokeWidth={2} dashed />
          <SketchLine seedKey="p43/blame-x1" x1={133} y1={109} x2={145} y2={123} stroke={danger} strokeWidth={2.2} />
          <SketchLine seedKey="p43/blame-x2" x1={145} y1={109} x2={133} y2={123} stroke={danger} strokeWidth={2.2} />
          <Label x={139} y={174} size={16} fill={danger}>ต่อไม่ถึง</Label>
        </g>
      ) : null}

      {showSocketBracket ? (
        <g>
          <SketchRect seedKey="p43/socket" x={158} y={40} w={298} h={124} rounded stroke={accent} strokeWidth={1.8} dashed />
          {highlight === 'socket' ? <Label x={312} y={178} size={16} fill={accent}>socket เดียวกัน</Label> : null}
        </g>
      ) : null}

      {showStore ? (
        <g>
          <SketchArrow
            seedKey="p43/store"
            x1={270}
            y1={128}
            x2={270}
            y2={190}
            stroke={accent}
            strokeWidth={step === 'store' && highlight === 'write' ? 3.2 : 2.2}
          />
          <Label x={260} y={148} size={16} anchor="end" fill={accent}>เก็บ</Label>
          {step === 'store' && highlight === 'write' ? (
            <g>
              <SketchRect seedKey="p43/dao" x={280} y={136} w={36} h={20} rounded stroke={accent} strokeWidth={1.6} fill={accent} />
              <Label x={298} y={146} size={16}>dao</Label>
            </g>
          ) : null}
        </g>
      ) : null}

      {showLocker ? (
        <g>
          <SketchRect
            seedKey="p43/data"
            x={252}
            y={190}
            w={196}
            h={106}
            rounded
            stroke={accent}
            strokeWidth={highlight === 'data' ? 3 : 1.8}
            fill={accent}
          />
          <Label x={350} y={216} weight={600}>socket.data</Label>
          <Label x={350} y={244} size={16}>name: "dao"</Label>
          {highlight === 'data' ? <Label x={350} y={314} size={16} fill={accent}>ของสายนี้เท่านั้น</Label> : null}
        </g>
      ) : null}

      {showRead ? (
        <g>
          <SketchArrow
            seedKey="p43/read"
            x1={400}
            y1={156}
            x2={400}
            y2={190}
            stroke={accent}
            strokeWidth={highlight === 'read' ? 3.2 : 2.2}
          />
          <Label x={418} y={174} size={16} anchor="start" fill={accent}>อ่าน</Label>
        </g>
      ) : null}

      {showAnswer ? (
        <g>
          <SketchArrow
            seedKey="p43/answer"
            x1={348}
            y1={168}
            x2={112}
            y2={168}
            stroke={accent}
            strokeWidth={highlight === 'read' ? 2.8 : 2.4}
          />
          <Label x={232} y={150} size={16} fill={accent}>whoami: "dao"</Label>
        </g>
      ) : null}

      {errorScene ? (
        <g>
          <SketchLine seedKey="p43/err-link" x1={60} y1={156} x2={60} y2={190} stroke={danger} strokeWidth={1.4} dashed />
          <SketchRect
            seedKey="p43/err"
            x={12}
            y={190}
            w={230}
            h={46}
            rounded
            stroke={highlight === 'event' ? accent : danger}
            strokeWidth={highlight === 'event' ? 3 : 2}
            fill={highlight === 'event' ? accent : danger}
          />
          <Label x={127} y={213} weight={highlight === 'event' ? 700 : 600} fill={highlight === 'event' ? accent : danger}>
            connect_error
          </Label>
          {silent ? (
            <g>
              <SketchRect seedKey="p43/msg-silent" x={12} y={244} w={230} h={58} rounded stroke={danger} strokeWidth={2} dashed />
              <Label x={127} y={266} size={16} fill={danger}>ไม่มีใครฟัง</Label>
              <Label x={127} y={290} size={16} fill={danger}>หน้าเว็บเงียบ</Label>
            </g>
          ) : emptyMessage ? (
            <g>
              <SketchRect seedKey="p43/msg-empty" x={12} y={244} w={230} h={58} rounded stroke={MUTED} strokeWidth={1.6} dashed />
              <Label x={127} y={266} size={16} fill={MUTED}>error.message</Label>
              <Label x={127} y={290} size={16} fill={MUTED}>ยังไม่รู้</Label>
            </g>
          ) : (
            <g>
              <SketchRect
                seedKey="p43/msg"
                x={12}
                y={244}
                w={230}
                h={58}
                rounded
                stroke={accent}
                strokeWidth={highlight === 'message' ? 3 : 1.8}
                fill={accent}
              />
              <Label x={127} y={266} size={16} weight={highlight === 'message' ? 700 : undefined} fill={highlight === 'message' ? accent : INK}>
                error.message
              </Label>
              <Label x={127} y={290} size={16}>{blame ? 'xhr poll error' : '"ไม่มีสิทธิ์"'}</Label>
            </g>
          )}
        </g>
      ) : null}

      {shared ? (
        <g>
          <SketchRect seedKey="p43/shared-bound" x={244} y={182} w={212} h={122} rounded stroke={danger} strokeWidth={1.6} dashed />
          <SketchRect seedKey="p43/shared" x={252} y={190} w={196} h={106} rounded stroke={danger} strokeWidth={2.4} fill={danger} />
          <Label x={350} y={216} weight={600} fill={danger}>ตัวแปรนอกฟังก์ชัน</Label>
          <Label x={350} y={244} size={16} fill={danger}>name: "fern"</Label>
          <SketchRect seedKey="p43/tab1" x={12} y={162} w={108} h={22} rounded stroke={browser} strokeWidth={1.4} />
          <Label x={66} y={173} size={16}>แท็บ 1 · dao</Label>
          <SketchRect seedKey="p43/tab2" x={126} y={162} w={112} h={22} rounded stroke={browser} strokeWidth={1.4} />
          <Label x={182} y={173} size={16}>แท็บ 2 · fern</Label>
        </g>
      ) : null}

      {blame ? (
        <g>
          <SketchRect seedKey="p43/blame-tag" x={260} y={196} w={180} h={40} rounded stroke={danger} strokeWidth={1.6} dashed />
          <SketchLine seedKey="p43/blame-tag-x1" x1={268} y1={204} x2={282} y2={228} stroke={danger} strokeWidth={2.2} />
          <SketchLine seedKey="p43/blame-tag-x2" x1={282} y1={204} x2={268} y2={228} stroke={danger} strokeWidth={2.2} />
          <Label x={350} y={216} weight={600} fill={danger}>token ผิด?</Label>
        </g>
      ) : null}

      {highlight === 'on' ? (
        <g>
          <SketchEllipse seedKey="p43/listen" cx={116} cy={116} w={20} h={20} stroke={accent} strokeWidth={2} fill={accent} />
          <Label x={124} y={140} size={16} anchor="start" fill={accent}>ฟัง</Label>
        </g>
      ) : null}

      {step === 'dotsData' ? (
        <g>
          <Dot seed="data" x={158} y={164} n={1} />
          <Dot seed="data" x={270} y={270} n={2} />
          <Dot seed="data" x={294} y={146} n={3} />
          <Dot seed="data" x={400} y={174} n={4} />
        </g>
      ) : null}

      {step === 'dotsError' ? (
        <g>
          <Dot seed="err" x={60} y={134} n={1} />
          <Dot seed="err" x={30} y={213} n={2} />
          <Dot seed="err" x={30} y={274} n={3} />
        </g>
      ) : null}
    </svg>
  );
}
