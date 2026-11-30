import { roleColour, SketchArrow, SketchRect } from '../components';

const primary = roleColour('primary');
const secondary = roleColour('secondary');
const accent = roleColour('accent');
const success = roleColour('success');
const danger = roleColour('danger');
const ink = '#2b2b2b';
const muted = '#646464';

function Label({ x, y, children, fill = ink, size = 18, weight = 600 }: {
  x: number;
  y: number;
  children: string;
  fill?: string;
  size?: number;
  weight?: number;
}) {
  return (
    <text x={x} y={y} textAnchor="middle" dominantBaseline="middle" fontSize={size} fontWeight={weight} fill={fill}>
      {children}
    </text>
  );
}

const tabs = [
  { name: 'Alice', label: 'แท็บ 1', x: 22, room: 'General' },
  { name: 'Alice', label: 'แท็บ 2', x: 118, room: 'General' },
  { name: 'Bob', label: 'แท็บ 3', x: 214, room: 'General' },
  { name: 'Carol', label: 'แท็บ 4', x: 338, room: 'Random' },
];

type MembersMode = 'plain' | 'roster' | 'scope' | 'names' | 'publish' | 'duplicate';

export function Members({ mode = 'plain' }: { mode?: MembersMode }) {
  const duplicate = mode === 'duplicate';
  const result = duplicate ? 'Alice · Alice · Bob' : 'Alice · Bob';
  const resultColour = duplicate ? danger : success;
  return (
    <svg viewBox="0 0 452 270" className="rs-figure" role="img" aria-label={`ห้อง General มี Alice สองแท็บกับ Bob หนึ่งแท็บ รายชื่อที่แสดงคือ ${result} ส่วน Carol อยู่ Random`}>
      <SketchRect seedKey="p17/members/general" x={8} y={12} w={302} h={128} rounded stroke={primary} strokeWidth={mode === 'scope' ? 3 : 2} fill={mode === 'scope' ? primary : undefined} />
      <SketchRect seedKey="p17/members/random" x={322} y={12} w={122} h={128} rounded stroke={muted} strokeWidth={2} dashed />
      <Label x={159} y={38} fill={primary}>ห้อง General</Label>
      <Label x={383} y={38} fill={muted}>ห้อง Random</Label>
      {tabs.map(({ name, label, x, room }) => {
        const highlighted = mode === 'names' && room === 'General';
        const colour = mode === 'scope' && room === 'Random' ? muted : secondary;
        return (
          <g key={label}>
            <SketchRect seedKey={`p17/members/${label}`} x={x} y={61} w={88} h={60} rounded stroke={colour} strokeWidth={highlighted ? 3 : 2} />
            <Label x={x + 44} y={81} fill={highlighted ? accent : ink}>{name}</Label>
            <Label x={x + 44} y={106} fill={muted} size={15} weight={400}>{label}</Label>
          </g>
        );
      })}
      <SketchArrow seedKey="p17/members/result" x1={159} y1={mode === 'publish' ? 187 : 143} x2={159} y2={mode === 'publish' ? 143 : 187} stroke={mode === 'publish' ? success : accent} strokeWidth={2.5} />
      <SketchRect seedKey="p17/members/names" x={24} y={191} w={270} h={68} rounded stroke={resultColour} strokeWidth={2} fill={mode === 'roster' || mode === 'publish' || duplicate ? resultColour : undefined} />
      <Label x={159} y={211} fill={muted} size={15}>{mode === 'publish' ? 'room:members → ทั้งห้อง' : 'รายชื่อสมาชิก General'}</Label>
      <Label x={159} y={237} fill={resultColour} size={20}>{result}</Label>
    </svg>
  );
}

const roomChips = [
  { name: '<id>', x: 23, width: 45 },
  { name: 'General', x: 77, width: 72 },
  { name: 'Random', x: 158, width: 75 },
];

type DepartureMode = 'plain' | 'before' | 'private' | 'exclude' | 'late';

export function Departure({ mode = 'plain' }: { mode?: DepartureMode }) {
  const before = mode === 'before' || mode === 'private' || mode === 'exclude';
  const afterColour = mode === 'late' ? danger : muted;
  return (
    <svg viewBox="0 0 460 240" className="rs-figure" role="img" aria-label="ตอน disconnecting ยังเห็นห้องของ Alice เมื่อ disconnect แล้ว client.rooms ว่าง">
      <Label x={128} y={28} fill={before ? primary : muted}>disconnecting</Label>
      <Label x={352} y={28} fill={afterColour}>disconnect</Label>
      <SketchRect seedKey="p17/departure/before" x={12} y={50} w={232} h={123} rounded stroke={primary} strokeWidth={before ? 3 : 2} />
      <SketchRect seedKey="p17/departure/after" x={275} y={50} w={154} h={123} rounded stroke={afterColour} strokeWidth={mode === 'late' ? 3 : 2} />
      <Label x={128} y={76} size={16}>client.rooms</Label>
      <Label x={352} y={76} size={16}>client.rooms</Label>
      {roomChips.map(({ name, x, width }) => {
        const colour = name === '<id>' ? (mode === 'private' ? danger : muted) : success;
        return (
          <g key={name}>
            <SketchRect seedKey={`p17/departure/${name}`} x={x} y={105} w={width} h={34} rounded stroke={colour} strokeWidth={2} />
            <Label x={x + width / 2} y={122} size={14} fill={colour}>{name}</Label>
          </g>
        );
      })}
      <SketchArrow seedKey="p17/departure/clear" x1={248} y1={113} x2={270} y2={113} stroke={accent} strokeWidth={2.5} />
      <Label x={352} y={124} fill={afterColour} size={26}>{'[]'}</Label>
      <Label x={128} y={200} fill={mode === 'exclude' ? danger : muted} size={15}>
        {mode === 'exclude' ? 'Alice แท็บ 1 กำลังหลุด' : 'ยังเห็นห้องที่เคยอยู่'}
      </Label>
      <Label x={352} y={200} fill={mode === 'exclude' ? success : afterColour} size={15}>
        {mode === 'exclude' ? 'Alice แท็บ 2 ยังนับ' : 'ออกจากห้องแล้ว'}
      </Label>
    </svg>
  );
}

const reconnectSteps = [
  { x: 8, title: 'สายหลุด', connection: 'socket A', membership: 'ออกจากห้อง', colour: danger },
  { x: 163, title: 'ต่อติด', connection: 'socket B', membership: 'ยังอยู่นอกห้อง', colour: primary },
  { x: 318, title: 'ขอเข้าห้อง', connection: 'socket B', membership: 'อยู่ใน Random', colour: success },
];

type ReturnMode = 'plain' | 'reconnect' | 'rejoin' | 'stale';

export function ReturnToRoom({ mode = 'plain' }: { mode?: ReturnMode }) {
  const active = mode === 'reconnect' ? 1 : mode === 'rejoin' || mode === 'stale' ? 2 : -1;
  return (
    <svg viewBox="0 0 460 247" className="rs-figure" role="img" aria-label={mode === 'stale' ? 'หน้าเว็บจำ Random แต่ handler ใช้ค่าเก่าจึงเข้า General' : 'หน้าเว็บจำ Random เมื่อได้ socket ใหม่จึงขอเข้า Random อีกครั้ง'}>
      <SketchRect seedKey="p17/return/browser" x={65} y={8} w={330} h={50} rounded stroke={secondary} strokeWidth={2} />
      <Label x={230} y={33} fill={secondary}>หน้าเว็บจำห้อง Random</Label>
      {reconnectSteps.map(({ x, title, connection, membership, colour }, index) => {
        const wrong = mode === 'stale' && index === 2;
        const stroke = wrong ? danger : colour;
        return (
          <g key={title}>
            <Label x={x + 66} y={90} fill={stroke} size={17}>{title}</Label>
            <SketchRect seedKey={`p17/return/${index}`} x={x} y={109} w={132} h={110} rounded stroke={stroke} strokeWidth={active === index ? 3 : 2} fill={active === index ? stroke : undefined} />
            <Label x={x + 66} y={143}>{connection}</Label>
            <Label x={x + 66} y={184} fill={stroke} size={15}>{wrong ? 'เข้า General' : membership}</Label>
          </g>
        );
      })}
      <SketchArrow seedKey="p17/return/reconnect" x1={142} y1={164} x2={159} y2={164} stroke={accent} strokeWidth={2.2} />
      <SketchArrow seedKey="p17/return/join" x1={297} y1={164} x2={315} y2={164} stroke={accent} strokeWidth={2.2} />
    </svg>
  );
}

const courseStops = [
  { x: 12, y: 22, name: 'HTTP polling', colour: primary },
  { x: 168, y: 22, name: 'WebSocket', colour: primary },
  { x: 324, y: 22, name: 'Socket.IO', colour: primary },
  { x: 324, y: 112, name: 'ห้อง + ตัวตน', colour: secondary },
  { x: 168, y: 112, name: 'ประวัติ', colour: secondary },
  { x: 12, y: 112, name: 'สมาชิก + ต่อใหม่', colour: success },
];

export function CoursePath() {
  return (
    <svg viewBox="0 0 460 188" className="rs-figure" role="img" aria-label="จาก HTTP polling ผ่าน WebSocket และ Socket.IO ไปสู่แชทที่มีห้อง ตัวตน ประวัติ สมาชิก และการต่อใหม่">
      {courseStops.map(({ x, y, name, colour }) => (
        <g key={name}>
          <SketchRect seedKey={`p17/course/${name}`} x={x} y={y} w={124} h={55} rounded stroke={colour} strokeWidth={2} />
          <Label x={x + 62} y={y + 27} fill={colour} size={16}>{name}</Label>
        </g>
      ))}
      <SketchArrow seedKey="p17/course/a" x1={140} y1={50} x2={164} y2={50} stroke={accent} strokeWidth={2.2} />
      <SketchArrow seedKey="p17/course/b" x1={296} y1={50} x2={320} y2={50} stroke={accent} strokeWidth={2.2} />
      <SketchArrow seedKey="p17/course/c" x1={386} y1={82} x2={386} y2={106} stroke={accent} strokeWidth={2.2} />
      <SketchArrow seedKey="p17/course/d" x1={319} y1={140} x2={296} y2={140} stroke={accent} strokeWidth={2.2} />
      <SketchArrow seedKey="p17/course/e" x1={163} y1={140} x2={140} y2={140} stroke={accent} strokeWidth={2.2} />
    </svg>
  );
}
