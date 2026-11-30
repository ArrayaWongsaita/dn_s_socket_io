import { roleColour, SketchArrow, SketchLine, SketchRect } from '../components';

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

function Cross({ seedKey, x, y, r = 11 }: { seedKey: string; x: number; y: number; r?: number }) {
  const danger = roleColour('danger');
  return (
    <>
      <SketchLine seedKey={`${seedKey}/1`} x1={x - r} y1={y - r} x2={x + r} y2={y + r} stroke={danger} strokeWidth={3} />
      <SketchLine seedKey={`${seedKey}/2`} x1={x + r} y1={y - r} x2={x - r} y2={y + r} stroke={danger} strokeWidth={3} />
    </>
  );
}

export type FanoutMode = 'all' | 'echo' | 'others' | 'othersB' | 'namespace' | 'noserver' | 'oops' | 'next';

// ใครได้ยิน: server ด้านบน แท็บ A B C ด้านล่าง คนส่งตะโกน 'shout' ขึ้นไป แล้ว server ส่งต่อลงมา
//   all = this.server.emit ถึงทุกแท็บ, echo = client.emit ถึงคนส่งคนเดียว, others = broadcast ข้ามคนส่ง (A),
//   othersB = B เป็นคนส่ง, namespace = กรอบ /lesson11 กับแท็บบทอื่นนอกกรอบ, noserver = ลืม @WebSocketServer(),
//   oops = ใช้ server.emit แทน broadcast (A ได้ของตัวเอง), next = บท 12 ส่งเฉพาะห้อง
//   trace = ลูกศร 'shout' จากคนส่งขึ้นไปหา server, highlight = 'server' (this.server) | 'sender' (คนส่ง)
export function Fanout({ mode = 'all', trace, highlight }: { mode?: FanoutMode; trace?: boolean; highlight?: 'server' | 'sender' }) {
  const server = roleColour('primary');
  const tab = roleColour('secondary');
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  const sender = mode === 'othersB' ? 1 : 0;
  const tabs = [
    { name: 'A', x: 20 },
    { name: 'B', x: 175 },
    { name: 'C', x: 330 },
  ];
  const gets = (i: number) => {
    if (mode === 'all' || mode === 'oops' || mode === 'namespace') return true;
    if (mode === 'echo') return i === sender;
    if (mode === 'others' || mode === 'othersB' || mode === 'next') return i !== sender;
    return false;
  };
  const call: Record<FanoutMode, string> = {
    all: 'this.server.emit',
    echo: 'client.emit',
    others: 'client.broadcast.emit',
    othersB: 'client.broadcast.emit',
    namespace: 'this.server.emit',
    noserver: 'this.server = undefined',
    oops: "this.server.emit('…others')",
    next: 'บท 12: ส่งเฉพาะห้อง',
  };
  const noServer = mode === 'noserver';
  const serverLit = highlight === 'server';
  const tabTop = mode === 'namespace' ? 232 : 236;
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="server ส่งต่อถึงแท็บ A B C">
      <SketchRect
        seedKey="p11/fan/server"
        x={150}
        y={16}
        w={160}
        h={60}
        rounded
        stroke={noServer ? danger : server}
        strokeWidth={serverLit || noServer ? 3 : 2}
        fill={noServer ? danger : serverLit ? server : undefined}
      />
      <Label x={230} y={46} weight={600}>{serverLit || noServer ? 'this.server' : 'server'}</Label>

      {mode === 'namespace' ? (
        <>
          <SketchRect seedKey="p11/fan/frame" x={10} y={206} w={440} h={100} rounded stroke={server} strokeWidth={1.6} dashed />
          <Label x={24} y={194} size={16} anchor="start" fill={server} weight={600}>/lesson11</Label>
          <SketchRect seedKey="p11/fan/other" x={334} y={16} w={114} h={56} rounded stroke={MUTED} strokeWidth={1.4} dashed />
          <Label x={391} y={44} size={16} fill={MUTED}>/lesson07</Label>
          <Label x={391} y={94} size={16} fill={danger} weight={600}>ไม่ได้</Label>
        </>
      ) : null}
      {mode === 'next' ? (
        <>
          <SketchRect seedKey="p11/fan/room" x={164} y={212} w={286} h={88} rounded stroke={success} strokeWidth={2} dashed />
          <Label x={440} y={200} size={16} anchor="end" fill={success} weight={600}>ห้อง red</Label>
        </>
      ) : null}

      {tabs.map((t, i) => {
        const cx = t.x + 55;
        const isSender = i === sender && mode !== 'next';
        const received = gets(i) && !noServer;
        const wrong = mode === 'oops' && isSender;
        const senderLit = highlight === 'sender' && isSender;
        return (
          <g key={t.name}>
            <SketchRect
              seedKey={`p11/fan/tab/${i}`}
              x={t.x}
              y={tabTop}
              w={110}
              h={60}
              rounded
              stroke={wrong ? danger : tab}
              strokeWidth={senderLit || wrong ? 3 : received ? 2.2 : 1.6}
              fill={wrong ? danger : senderLit ? tab : received ? accent : undefined}
            />
            <Label x={cx} y={tabTop + 30} weight={600}>{`แท็บ ${t.name}`}</Label>
            {received ? (
              <SketchArrow
                seedKey={`p11/fan/down/${i}`}
                x1={210 + i * 20}
                y1={82}
                x2={cx + (isSender ? 22 : 0)}
                y2={tabTop - 6}
                stroke={wrong ? danger : accent}
                strokeWidth={2.4}
              />
            ) : null}
            {!received && isSender && (mode === 'others' || mode === 'othersB') ? (
              <>
                <SketchArrow seedKey={`p11/fan/skip/${i}`} x1={210 + i * 20} y1={82} x2={cx + 22} y2={tabTop - 6} stroke={MUTED} strokeWidth={1.4} dashed />
                <Cross seedKey={`p11/fan/x/${i}`} x={(210 + i * 20 + cx + 22) / 2} y={(82 + tabTop - 6) / 2} />
              </>
            ) : null}
          </g>
        );
      })}

      {trace || highlight === 'sender' || mode === 'othersB' || mode === 'noserver' ? (
        <>
          <SketchArrow
            seedKey={`p11/fan/up/${sender}`}
            x1={tabs[sender].x + (sender === 0 ? 22 : 16)}
            y1={tabTop - 6}
            x2={sender === 0 ? 152 : 194}
            y2={sender === 0 ? 70 : 82}
            stroke={tab}
            strokeWidth={2.4}
            dashed
          />
          <Label x={sender === 0 ? 46 : 160} y={sender === 0 ? 150 : 200} size={16} fill={tab} weight={600}>shout</Label>
        </>
      ) : null}
      {highlight === 'sender' ? <Label x={75} y={318} size={16} fill={tab} weight={600}>คนส่ง</Label> : null}
      {noServer ? <Cross seedKey="p11/fan/nox" x={230} y={150} r={14} /> : null}
      {highlight !== 'sender' ? (
        <Label x={230} y={318} size={16} fill={noServer || mode === 'oops' ? danger : mode === 'next' ? success : accent} weight={600}>
          {call[mode]}
        </Label>
      ) : null}
    </svg>
  );
}

// หูของแท็บ B: socket หนึ่งตัว แต่ละแถวคือชื่อ event กับตัวฟังที่ฝากไว้
//   trace = shout ของ A มาถึง (all และ others ติดสี), highlight = ตัวฟังของ listenShouts,
//   off = stop() ถอดเฉพาะของเรา, offAll = off('shout:all') เฉยๆ ถอดตัวฟังอื่นไปด้วย
export function Ears({ mode }: { mode?: 'trace' | 'highlight' | 'off' | 'offAll' }) {
  const browser = roleColour('secondary');
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  type Chip = { label: string; ours?: boolean };
  const rows: { event: string; y: number; chips: Chip[] }[] = [
    { event: "'shout:echo'", y: 50, chips: [{ label: 'onEcho' }] },
    { event: "'shout:all'", y: 140, chips: [{ label: 'listenShouts', ours: true }, { label: 'อีกตัว' }] },
    { event: "'shout:others'", y: 230, chips: [{ label: 'listenShouts', ours: true }] },
  ];
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="ตัวฟังบน socket ของแท็บ B">
      <Label x={230} y={22} size={17} fill={browser} weight={600}>socket ของแท็บ B</Label>
      {rows.map((row, r) => {
        const lit = mode === 'trace' && r > 0;
        return (
          <g key={row.event}>
            <SketchRect seedKey={`p11/ears/e${r}`} x={14} y={row.y} w={150} h={54} rounded stroke={lit ? accent : browser} strokeWidth={lit ? 2.8 : 1.6} fill={lit ? accent : undefined} />
            <Label x={89} y={row.y + 27} size={16} weight={600}>{row.event}</Label>
            {row.chips.map((chip, c) => {
              const x = 196 + c * 132;
              const gone = (mode === 'off' && chip.ours) || (mode === 'offAll' && r === 1);
              const bad = mode === 'offAll' && r === 1 && !chip.ours;
              const on = (mode === 'highlight' && chip.ours) || (mode === 'trace' && r > 0);
              const colour = bad ? danger : gone ? success : on ? accent : MUTED;
              return (
                <g key={chip.label}>
                  <SketchLine seedKey={`p11/ears/l${r}${c}`} x1={c === 0 ? 164 : x - 12} y1={row.y + 27} x2={x} y2={row.y + 27} stroke={MUTED} strokeWidth={1.2} dashed={gone} />
                  <SketchRect
                    seedKey={`p11/ears/c${r}${c}`}
                    x={x}
                    y={row.y + 6}
                    w={120}
                    h={42}
                    rounded
                    stroke={colour}
                    strokeWidth={on || gone ? 2.6 : 1.4}
                    fill={on || bad ? colour : undefined}
                    dashed={gone}
                  />
                  <Label x={x + 60} y={row.y + 27} size={16} fill={gone ? MUTED : INK}>{chip.label}</Label>
                </g>
              );
            })}
          </g>
        );
      })}
      {mode === 'off' ? <Label x={262} y={312} size={16} fill={success} weight={600}>stop(): off ด้วยตัวเดิม</Label> : null}
      {mode === 'offAll' ? <Label x={388} y={124} size={16} fill={danger} weight={600}>หายด้วย</Label> : null}
      {mode === 'trace' ? <Label x={262} y={312} size={16} fill={accent} weight={600}>A ส่ง shout ครั้งเดียว</Label> : null}
    </svg>
  );
}
