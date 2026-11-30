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

// Render variants show the store retaining one socket after setup, starting at null on the server.
export function Renders({ mode = 'once' }: { mode?: 'renders' | 'once' | 'server' | 'asleep' | 'naive' }) {
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  const xs = [16, 166, 316];
  const w = 128;
  const names = mode === 'server'
    ? ['บน server', 'หลัง setup', 'render ถัดมา']
    : [mode === 'once' || mode === 'asleep' ? 'หลัง setup' : 'render 1', 'render 2', 'render 3'];
  const lit = mode === 'renders';
  const serverBox = (
    <g>
      <SketchRect seedKey="p6/renders/server" x={120} y={256} w={220} h={56} rounded stroke={server} strokeWidth={1.8} />
      <Label x={230} y={284} weight={600}>server /lesson06</Label>
    </g>
  );
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="รอบ render ของ component กับ socket">
      {xs.map((x, i) => {
        const onServer = mode === 'server' && i === 0;
        const stroke = onServer ? server : lit ? accent : browser;
        return (
          <g key={x}>
            <SketchRect seedKey={`p6/renders/r${i}`} x={x} y={18} w={w} h={52} rounded stroke={stroke} strokeWidth={lit ? 3 : 1.8} fill={lit ? accent : undefined} dashed={onServer} />
            <Label x={x + w / 2} y={44} size={17} weight={600}>{names[i]}</Label>
          </g>
        );
      })}
      {xs.slice(0, 2).map((x, i) => (
        <SketchArrow key={x} seedKey={`p6/renders/next${i}`} x1={x + w + 2} y1={44} x2={x + 150 - 2} y2={44} stroke={MUTED} strokeWidth={1.4} />
      ))}

      {mode === 'renders' ? <Label x={230} y={100} size={16} fill={accent} weight={600}>ฟังก์ชันเดิม ถูกเรียกซ้ำ</Label> : null}

      {mode === 'naive'
        ? xs.map((x, i) => (
            <g key={x}>
              <SketchArrow seedKey={`p6/renders/nd${i}`} x1={x + w / 2} y1={74} x2={x + w / 2} y2={128} stroke={danger} strokeWidth={1.8} />
              <SketchRect seedKey={`p6/renders/ns${i}`} x={x + 14} y={132} w={w - 28} h={44} rounded stroke={danger} strokeWidth={2.4} fill={danger} />
              <Label x={x + w / 2} y={154} size={16} weight={600}>{`io() ${i + 1}`}</Label>
              <SketchLine seedKey={`p6/renders/nl${i}`} x1={x + w / 2} y1={180} x2={200 + i * 30} y2={252} stroke={danger} strokeWidth={2.2} />
            </g>
          ))
        : null}
      {mode === 'naive' ? <Label x={420} y={220} size={16} fill={danger} weight={600}>3 สาย</Label> : null}

      {mode === 'once' || mode === 'asleep' || mode === 'server'
        ? (() => {
            const first = mode === 'server' ? 1 : 0;
            const x = xs[first];
            const asleep = mode === 'asleep';
            const stroke = asleep ? MUTED : success;
            return (
              <g>
                {mode === 'server' ? (
                  <g>
                    <SketchArrow seedKey="p6/renders/sd" x1={xs[0] + w / 2} y1={74} x2={xs[0] + w / 2} y2={128} stroke={server} strokeWidth={1.6} />
                    <SketchRect seedKey="p6/renders/null" x={xs[0] + 14} y={132} w={w - 28} h={44} rounded stroke={MUTED} strokeWidth={1.6} dashed />
                    <Label x={xs[0] + w / 2} y={154} size={16} fill={MUTED}>null</Label>
                    <Label x={xs[0] + w / 2} y={200} size={16} fill={server} weight={600}>ยังไม่ setup</Label>
                  </g>
                ) : null}
                <SketchArrow seedKey="p6/renders/od" x1={x + w / 2} y1={74} x2={x + w / 2} y2={128} stroke={stroke} strokeWidth={1.8} />
                <SketchRect seedKey="p6/renders/os" x={x + 14} y={132} w={w - 28} h={44} rounded stroke={stroke} strokeWidth={mode === 'once' ? 2.8 : 2} fill={mode === 'once' ? success : undefined} dashed={asleep} />
                <Label x={x + w / 2} y={154} size={16} weight={600}>socket</Label>
                {xs.slice(first + 1).map((rx, i) => (
                  <SketchArrow key={rx} seedKey={`p6/renders/same${i}`} x1={rx + w / 2} y1={74} x2={x + w - 10} y2={140 + i * 14} stroke={MUTED} strokeWidth={1.4} dashed />
                ))}
                {mode === 'once' || mode === 'server' ? <Label x={xs[2] + w / 2} y={118} size={16} fill={MUTED}>ตัวเดิม</Label> : null}
                {asleep ? (
                  <>
                    <SketchLine seedKey="p6/renders/wire" x1={x + w / 2} y1={180} x2={200} y2={252} stroke={MUTED} strokeWidth={1.8} dashed />
                    <Label x={176} y={214} size={16} fill={accent} weight={600} anchor="start">ยังไม่ต่อ</Label>
                  </>
                ) : (
                  <SketchLine seedKey="p6/renders/wire" x1={x + w / 2} y1={180} x2={210} y2={252} stroke={success} strokeWidth={2.6} />
                )}
                {mode === 'once' ? <Label x={330} y={214} size={16} fill={success} weight={600}>1 สาย</Label> : null}
              </g>
            );
          })()
        : null}
      {serverBox}
    </svg>
  );
}

// Each row shows the named listeners from the log and the store.
export function Listeners({ mode }: { mode?: 'trace' | 'double' | 'off' | 'offAll' }) {
  const browser = roleColour('secondary');
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  type Chip = { label: string; state?: 'lit' | 'extra' | 'gone' };
  const rows: { event: string; y: number; chips: Chip[] }[] = [
    { event: "'connect'", y: 56, chips: [{ label: 'log' }, { label: 'store' }] },
    { event: "'disconnect'", y: 146, chips: [{ label: 'log' }, { label: 'store' }] },
    { event: "'welcome'", y: 236, chips: [{ label: 'store' }] },
  ];
  if (mode === 'trace') rows[2].chips[0].state = 'lit';
  if (mode === 'double') rows[2].chips.push({ label: 'store', state: 'extra' });
  if (mode === 'off') rows[2].chips[0].state = 'gone';
  if (mode === 'offAll') rows[0].chips.forEach((chip) => (chip.state = 'gone'));
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="listener ที่ติดอยู่กับ socket">
      <Label x={230} y={22} size={17} fill={browser} weight={600}>socket ในแท็บ</Label>
      {rows.map((row, r) => {
        const eventLit = (mode === 'trace' || mode === 'double' || mode === 'off') && r === 2;
        const eventBad = mode === 'offAll' && r === 0;
        return (
          <g key={row.event}>
            <SketchRect
              seedKey={`p6/lis/e${r}`}
              x={14}
              y={row.y}
              w={142}
              h={54}
              rounded
              stroke={eventBad ? danger : eventLit ? accent : browser}
              strokeWidth={eventLit || eventBad ? 2.8 : 1.6}
              fill={eventLit ? accent : undefined}
            />
            <Label x={85} y={row.y + 27} size={16} weight={600}>{row.event}</Label>
            {row.chips.map((chip, c) => {
              const x = 186 + c * 92;
              const colour = chip.state === 'extra' || (chip.state === 'gone' && mode === 'offAll') ? danger : chip.state === 'lit' ? accent : chip.state === 'gone' ? success : MUTED;
              return (
                <g key={c}>
                  <SketchLine seedKey={`p6/lis/l${r}${c}`} x1={c === 0 ? 156 : x - 12} y1={row.y + 27} x2={x} y2={row.y + 27} stroke={MUTED} strokeWidth={1.2} dashed={chip.state === 'gone'} />
                  <SketchRect
                    seedKey={`p6/lis/c${r}${c}`}
                    x={x}
                    y={row.y + 6}
                    w={80}
                    h={42}
                    rounded
                    stroke={colour}
                    strokeWidth={chip.state ? 2.6 : 1.4}
                    fill={chip.state === 'lit' || chip.state === 'extra' ? colour : undefined}
                    dashed={chip.state === 'gone'}
                  />
                  <Label x={x + 40} y={row.y + 27} size={16} fill={chip.state === 'gone' ? MUTED : INK}>{chip.label}</Label>
                </g>
              );
            })}
          </g>
        );
      })}
      {mode === 'trace' ? (
        <>
          <SketchArrow seedKey="p6/lis/in" x1={440} y1={300} x2={280} y2={270} stroke={accent} strokeWidth={2.6} />
          <Label x={380} y={314} size={16} fill={accent} weight={600}>จาก server</Label>
        </>
      ) : null}
      {mode === 'double' ? <Label x={400} y={318} size={16} fill={danger} weight={600}>เรียก ×2</Label> : null}
      {mode === 'off' ? <Label x={226} y={318} size={16} fill={success} weight={600}>off ด้วยตัวเดิม</Label> : null}
      {mode === 'offAll' ? <Label x={350} y={124} size={16} fill={danger} weight={600}>log หายด้วย</Label> : null}
    </svg>
  );
}

// รอบของ effect: mount → setup (on → connect) ... unmount → cleanup (off → disconnect)
//   focus = กล่องที่สไลด์พูดถึง, strict = Strict Mode: setup → cleanup → setup, broken = ไม่มี cleanup
export function EffectCycle({ focus, mode = 'plain' }: { focus?: 'setup' | 'cleanup'; mode?: 'plain' | 'strict' | 'broken' }) {
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  const box = (key: string, x: number, w: number, top: string, bottom: string, opts: { lit?: boolean; bad?: boolean; over: string; overColour?: string }) => (
    <g key={key}>
      <Label x={x + w / 2} y={58} size={16} fill={opts.overColour ?? MUTED} weight={600}>{opts.over}</Label>
      <SketchRect
        seedKey={`p6/eff/${key}`}
        x={x}
        y={84}
        w={w}
        h={86}
        rounded
        stroke={opts.bad ? danger : opts.lit ? accent : server}
        strokeWidth={opts.lit || opts.bad ? 3 : 1.8}
        fill={opts.lit ? accent : undefined}
        dashed={opts.bad}
      />
      <Label x={x + w / 2} y={112} size={17} weight={600} fill={opts.bad ? danger : INK}>{top}</Label>
      <Label x={x + w / 2} y={142} size={16} fill={opts.bad ? danger : MUTED}>{bottom}</Label>
    </g>
  );
  if (mode === 'plain') {
    return (
      <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="setup ตอน mount และ cleanup ตอน unmount">
        <Label x={230} y={22} size={16} fill={MUTED}>เวลา →</Label>
        {box('setup', 14, 180, 'setup', 'on → connect', { lit: focus === 'setup', over: 'mount' })}
        {box('cleanup', 266, 180, 'cleanup', 'off → disconnect', { lit: focus === 'cleanup', over: 'unmount' })}
        <SketchLine seedKey="p6/eff/wire" x1={104} y1={230} x2={356} y2={230} stroke={success} strokeWidth={4} />
        <SketchLine seedKey="p6/eff/m1" x1={104} y1={214} x2={104} y2={246} stroke={success} strokeWidth={2.4} />
        <SketchLine seedKey="p6/eff/m2" x1={356} y1={214} x2={356} y2={246} stroke={MUTED} strokeWidth={2.4} />
        <Label x={230} y={262} size={16} fill={success} weight={600}>สายต่ออยู่</Label>
        <SketchLine seedKey="p6/eff/after" x1={362} y1={230} x2={446} y2={230} stroke={MUTED} strokeWidth={1.6} dashed />
        <Label x={404} y={262} size={16} fill={MUTED}>ปิดแล้ว</Label>
      </svg>
    );
  }
  const broken = mode === 'broken';
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="Strict Mode เรียก setup cleanup setup">
      <Label x={230} y={22} size={16} fill={MUTED}>ตอน dev: เวลา →</Label>
      {box('s1', 14, 132, 'setup', 'on → connect', { over: 'mount' })}
      {broken
        ? box('c1', 164, 132, 'ไม่มี', 'cleanup', { bad: true, over: 'Strict Mode', overColour: danger })
        : box('c1', 164, 132, 'cleanup', 'off → disc.', { lit: true, over: 'Strict Mode', overColour: accent })}
      {box('s2', 314, 132, 'setup', 'on → connect', { over: 'ลอง effect ซ้ำ' })}
      <SketchArrow seedKey="p6/eff/a1" x1={148} y1={127} x2={162} y2={127} stroke={MUTED} strokeWidth={1.4} />
      <SketchArrow seedKey="p6/eff/a2" x1={298} y1={127} x2={312} y2={127} stroke={MUTED} strokeWidth={1.4} />
      <SketchRect seedKey="p6/eff/result" x={74} y={216} w={312} h={62} rounded stroke={broken ? danger : success} strokeWidth={2.4} fill={broken ? danger : success} />
      <Label x={230} y={247} size={18} weight={600}>{broken ? 'listener 2 ตัว · welcome ×2' : 'welcome ×1 · สาย 1 เส้น'}</Label>
    </svg>
  );
}

// สะพานไปบท 07: client เริ่มส่ง event หา server เอง
export function NextEmit() {
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="บท 07: client ส่ง event หา server">
      <Label x={230} y={40} size={18} weight={600}>บท 07: client ส่งหา server</Label>
      <SketchRect seedKey="p6/next/b" x={14} y={120} w={140} h={90} rounded stroke={browser} strokeWidth={1.8} />
      <Label x={84} y={150} size={17} weight={600}>browser</Label>
      <Label x={84} y={182} size={16} fill={MUTED}>ฟอร์ม</Label>
      <SketchRect seedKey="p6/next/s" x={306} y={120} w={140} h={90} rounded stroke={server} strokeWidth={1.8} />
      <Label x={376} y={150} size={17} weight={600}>server</Label>
      <Label x={376} y={182} size={16} fill={MUTED}>gateway</Label>
      <SketchArrow seedKey="p6/next/a" x1={160} y1={165} x2={300} y2={165} stroke={accent} strokeWidth={3} />
      <Label x={230} y={140} size={16} fill={accent} weight={600}>note:send</Label>
      <Label x={230} y={250} size={16} fill={MUTED}>socket.emit</Label>
    </svg>
  );
}
