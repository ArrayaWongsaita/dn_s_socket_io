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

/**
 * เส้นเวลาของ effect: mount → setup … unmount → cleanup
 *   mode "plain"  = setup ทำงานตอน mount, cleanup ทำงานตอน unmount
 *   mode "strict" = ตอน dev React ทำ setup → cleanup → setup (effect ทำสองรอบ)
 *   focus = กล่องที่สไลด์กำลังพูดถึง (กล่องนั้นได้สี accent)
 */
export function EffectTimeline(props: { mode?: 'plain' | 'strict'; focus?: 'setup' | 'cleanup' }) {
  const { mode = 'plain', focus } = props;
  const strict = mode === 'strict';
  const secondary = roleColour('secondary');
  const accent = roleColour('accent');
  const success = roleColour('success');
  const lit = (name: string) => focus === name;
  const box = (key: string, x: number, w: number, name: string, note: string) => (
    <g key={key}>
      <SketchRect
        seedKey={`p22/eff/${key}`}
        x={x}
        y={52}
        w={w}
        h={84}
        rounded
        stroke={lit(name) ? accent : secondary}
        strokeWidth={lit(name) ? 3 : 1.8}
        fill={lit(name) ? accent : undefined}
      />
      <Label x={x + w / 2} y={80} size={19} weight={600}>{name}</Label>
      <Label x={x + w / 2} y={112} size={16} fill={MUTED}>{note}</Label>
    </g>
  );
  const arrow = (key: string, x1: number, x2: number) => (
    <SketchArrow seedKey={`p22/eff/${key}`} x1={x1} y1={94} x2={x2} y2={94} stroke={accent} strokeWidth={3} />
  );
  if (!strict) {
    return (
      <svg viewBox="0 0 460 176" className="rs-figure" role="img" aria-label="mount แล้ว setup ทำงาน unmount แล้ว cleanup เก็บกวาด">
        <Label x={114} y={28} size={17} weight={600}>mount</Label>
        <Label x={346} y={28} size={17} weight={600}>unmount</Label>
        {box('setup', 14, 200, 'setup', 'เริ่มงาน')}
        {arrow('a1', 218, 242)}
        {box('cleanup', 246, 200, 'cleanup', 'เก็บกวาด')}
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 460 200" className="rs-figure" role="img" aria-label="Strict Mode ตอน dev ทำ setup cleanup setup สองรอบ">
      <Label x={80} y={28} size={17} weight={600}>mount</Label>
      <Label x={302} y={28} size={16} fill={accent} weight={600}>Strict Mode (dev)</Label>
      {box('s1', 14, 128, 'setup', 'เริ่มงาน')}
      {arrow('a1', 148, 160)}
      {box('c1', 166, 128, 'cleanup', 'เก็บกวาด')}
      {arrow('a2', 300, 312)}
      {box('s2', 318, 128, 'setup', 'อีกครั้ง')}
      <Label x={230} y={170} size={17} fill={success} weight={600}>effect ทำ 2 รอบ</Label>
    </svg>
  );
}

/**
 * หูสองข้างที่ฟัง event เดียวกัน บน socket เดียว: effect ที่ไม่คืน cleanup จึงตั้ง listener
 * ของรอบแรกค้างไว้ (h1) แล้วรอบที่สองเพิ่มอีกตัว (h2) — ข่าวหนึ่งครั้งจึงมาถึงสองครั้ง
 */
export function DoubleEars() {
  const secondary = roleColour('secondary');
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const ear = (key: string, y: number, handler: string) => (
    <g>
      <SketchRect seedKey={`p22/ears/${key}`} x={214} y={y} w={170} h={68} rounded stroke={accent} strokeWidth={2} fill={accent} />
      <Label x={299} y={y + 22} size={16} weight={600}>announce</Label>
      <Label x={299} y={y + 50} size={16} fill={MUTED}>{handler}</Label>
      <SketchArrow seedKey={`p22/ears/${key}/wire`} x1={208} y1={y + 34} x2={150} y2={y + 34} stroke={accent} strokeWidth={1.8} />
    </g>
  );
  return (
    <svg viewBox="0 0 460 300" className="rs-figure" role="img" aria-label="socket เดียวมี listener ของ announce สองตัว h1 กับ h2">
      <SketchRect seedKey="p22/ears/socket" x={14} y={86} w={130} h={128} rounded stroke={secondary} strokeWidth={2} />
      <Label x={79} y={150} size={19} weight={600}>socket</Label>
      {ear('one', 60, 'h1')}
      {ear('two', 176, 'h2')}
      <Label x={299} y={272} size={17} fill={danger} weight={600}>ฟัง event เดียวกัน 2 ตัว</Label>
    </svg>
  );
}
