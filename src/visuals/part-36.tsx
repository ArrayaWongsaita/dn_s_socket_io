import { roleColour, SketchArrow, SketchEllipse, SketchLine, SketchRect } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

function Label(props: { x: number; y: number; children: string; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number }) {
  const { x, y, children, size = 17, fill = INK, anchor = 'middle', weight } = props;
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
      <SketchEllipse seedKey={`p36/dot/${props.n}`} cx={props.x} cy={props.y} w={26} h={26} stroke={accent} strokeWidth={2} fill={accent} />
      <Label x={props.x} y={props.y + 1} size={16} weight={700} fill={accent}>{String(props.n)}</Label>
    </g>
  );
}

export type RoomBoardStep = 'all' | 'rooms' | 'join' | 'overlap' | 'leave' | 'numbered';
export type RoomBoardHighlight = 'client' | 'name' | 'leave';
export type RoomBoardWrong = 'browser' | 'disconnect';

const MEMBER_X = [44, 90, 136];
const CHIP_W = 38;
const CHIP_H = 30;

function MemberChip(props: { x: number; y: number; name: string; lit?: boolean; muted?: boolean }) {
  const { x, y, name, lit, muted } = props;
  const socket = roleColour('secondary');
  const accent = roleColour('accent');
  const stroke = lit ? accent : socket;
  return (
    <g>
      <SketchRect seedKey={`p36/member/${x}/${name}`} x={x} y={y} w={CHIP_W} h={CHIP_H} rounded stroke={stroke} strokeWidth={lit ? 2.6 : 1.6} fill={lit ? accent : undefined} />
      <Label x={x + CHIP_W / 2} y={y + CHIP_H / 2 + 1} size={16} weight={lit ? 700 : undefined} fill={muted ? MUTED : lit ? accent : INK}>
        {name}
      </Label>
    </g>
  );
}

function Room(props: { x: number; title: string; members: string[]; litMember?: string; nameLit?: boolean; tag?: string; fill?: boolean }) {
  const { x, title, members, litMember, nameLit, tag, fill } = props;
  const server = roleColour('primary');
  const accent = roleColour('accent');
  return (
    <g>
      <SketchRect
        seedKey={`p36/room/${title}`}
        x={x}
        y={56}
        w={190}
        h={144}
        rounded
        dashed
        stroke={nameLit ? accent : server}
        strokeWidth={nameLit ? 2.6 : 2}
        fill={fill ? accent : undefined}
      />
      <Label x={x + 14} y={82} anchor="start" size={17} weight={600} fill={nameLit ? accent : server}>
        {title}
      </Label>
      {tag ? <Label x={x + 176} y={82} anchor="end" size={16} fill={accent} weight={600}>{tag}</Label> : null}
      {members.map((name, i) => (
        <MemberChip key={name} x={x + 14 + i * 46} y={108} name={name} lit={litMember === name} />
      ))}
    </g>
  );
}

/**
 * The server's board: a room is a list of sockets, and the chat uses rooms red and blue.
 * - all: one dashed group "ทุกแท็บ" with #a–#d, #a marked คนส่ง and muted (the bridge from Part 35)
 * - rooms: two room boxes with their member lists, #d outside with "ยังไม่เข้าห้องไหน"
 * - join: #d is added to ห้อง red (arrow up); the red room is lit
 * - overlap: #c is in both lists (the same socket in two rooms)
 * - leave: #d is out of red again; the leave arrow points down and the note says "ยังต่ออยู่"
 * - numbered: dots 1 client, 2 join, 3 room name, 4 leave
 * `highlight` lights the client chip, the room name, or the leave direction.
 * `wrong="browser"` draws the browser trying socket.join (danger); `wrong="disconnect"` draws scissors over the socket while it stays connected.
 */
export function RoomBoard(props: { step: RoomBoardStep; highlight?: RoomBoardHighlight; wrong?: RoomBoardWrong }) {
  const { step, highlight, wrong } = props;
  const server = roleColour('primary');
  const socket = roleColour('secondary');
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  const all = step === 'all';
  const join = step === 'join';
  const overlap = step === 'overlap';
  const leave = step === 'leave';
  const numbered = step === 'numbered';
  const client = highlight === 'client';
  const name = highlight === 'name';
  const leaving = leave || highlight === 'leave';
  const browserWrong = wrong === 'browser';
  const disconnectWrong = wrong === 'disconnect';
  const showJoin = join || numbered;
  const showLeave = leaving || numbered;
  const outsiderLit = join || client || leaving;
  const outsiderStroke = browserWrong ? danger : outsiderLit ? accent : socket;
  const outsiderFill = browserWrong ? danger : outsiderLit ? accent : undefined;
  const note = join ? 'เข้าห้อง red แล้ว' : leaving ? 'ยังต่ออยู่' : 'ยังไม่เข้าห้องไหน';
  const noteColour = join || leaving ? success : MUTED;
  const redMembers = join ? ['#a', '#b', '#d'] : overlap ? ['#a', '#b', '#c'] : ['#a', '#b'];
  const blueMembers = overlap ? ['#c'] : ['#c'];
  const description = browserWrong
    ? 'browser เรียก socket.join ในฝั่ง browser ซึ่งไม่มีเมธอดนี้ ห้อง red และ blue ยังอยู่ที่ server'
    : disconnectWrong
      ? 'socket #d ออกจากห้อง red แล้ว แต่ยังต่ออยู่กับ server และ scissors ที่ตัดสายถูกกากบาท'
      : all
        ? 'server เก็บทุก socket ไว้ในกลุ่มเดียว #a เป็นตัวที่ส่ง ส่วน #b #c #d รับข้อความ'
        : leaving
          ? 'socket #d ออกจากห้อง red แต่ยังอยู่ใน server ห้อง blue ยังมี socket #c'
          : join
            ? 'socket #d เข้าห้อง red ซึ่ง server จดรายชื่อไว้ว่า #a #b #d'
            : overlap
              ? 'socket #c อยู่ทั้งห้อง red และห้อง blue'
              : 'server มีห้อง red กับ blue และ socket #d ที่ยังไม่เข้าห้องไหน';

  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label={description}>
      <SketchRect seedKey="p36/panel" x={14} y={12} w={432} h={306} rounded stroke={server} strokeWidth={1.8} />
      <Label x={30} y={36} anchor="start" size={18} fill={server} weight={600}>server</Label>

      {all ? (
        <g>
          <SketchRect seedKey="p36/all/group" x={30} y={56} w={400} h={144} rounded dashed stroke={server} strokeWidth={2} />
          <Label x={44} y={82} anchor="start" size={18} fill={server} weight={600}>ทุก socket</Label>
          <Label x={80} y={124} size={20} weight={600} fill={MUTED}>#a</Label>
          <Label x={80} y={154} size={16} fill={MUTED}>ตัวที่ส่ง</Label>
          <Label x={170} y={124} size={20} weight={600} fill={socket}>#b</Label>
          <Label x={260} y={124} size={20} weight={600} fill={socket}>#c</Label>
          <Label x={350} y={124} size={20} weight={600} fill={socket}>#d</Label>
        </g>
      ) : (
        <g>
          <Room x={30} title="ห้อง red" members={redMembers} litMember={join ? '#d' : overlap ? '#c' : undefined} nameLit={name} tag={name ? "'red'" : undefined} fill={join && !browserWrong} />
          <Room x={240} title="ห้อง blue" members={blueMembers} litMember={overlap ? '#c' : undefined} />
        </g>
      )}

      {!all ? (
        browserWrong ? (
          <g>
            <SketchRect seedKey="p36/browser" x={30} y={218} w={190} h={58} rounded stroke={danger} strokeWidth={2.6} fill={danger} />
            <Label x={112} y={236} size={16} fill={danger} weight={600}>browser</Label>
            <Label x={112} y={262} size={16} fill={danger} weight={600}>socket.join</Label>
            <SketchLine seedKey="p36/browser/x1" x1={196} y1={250} x2={212} y2={266} stroke={danger} strokeWidth={3} />
            <SketchLine seedKey="p36/browser/x2" x1={212} y1={250} x2={196} y2={266} stroke={danger} strokeWidth={3} />
          </g>
        ) : (
          <g>
            <SketchRect seedKey="p36/outsider" x={30} y={224} w={190} h={48} rounded stroke={outsiderStroke} strokeWidth={outsiderLit ? 3 : 1.8} fill={outsiderFill} />
            <Label x={125} y={248} size={17} weight={600}>socket #d</Label>
            <Label x={125} y={296} size={16} fill={noteColour} weight={leaving ? 600 : undefined}>{note}</Label>
            {client ? <Label x={125} y={216} size={17} fill={accent} weight={600}>client</Label> : null}
            {showJoin ? (
              <g>
                <SketchArrow seedKey="p36/join" x1={110} y1={224} x2={110} y2={196} stroke={accent} strokeWidth={3.2} />
                {numbered ? null : <Label x={96} y={212} anchor="end" size={17} fill={accent} weight={600}>join</Label>}
              </g>
            ) : null}
            {showLeave ? (
              <g>
                <SketchArrow seedKey="p36/leave" x1={140} y1={196} x2={140} y2={224} stroke={accent} strokeWidth={3.2} />
                {numbered ? null : <Label x={154} y={212} anchor="start" size={17} fill={accent} weight={600}>leave</Label>}
              </g>
            ) : null}
            {disconnectWrong ? (
              <g>
                <SketchEllipse seedKey="p36/cut/a" cx={190} cy={244} w={9} h={9} stroke={danger} strokeWidth={2} />
                <SketchEllipse seedKey="p36/cut/b" cx={190} cy={262} w={9} h={9} stroke={danger} strokeWidth={2} />
                <SketchLine seedKey="p36/cut/blade1" x1={194} y1={246} x2={214} y2={260} stroke={danger} strokeWidth={2.4} />
                <SketchLine seedKey="p36/cut/blade2" x1={194} y1={260} x2={214} y2={246} stroke={danger} strokeWidth={2.4} />
                <SketchLine seedKey="p36/cut/x1" x1={216} y1={236} x2={228} y2={248} stroke={danger} strokeWidth={3} />
                <SketchLine seedKey="p36/cut/x2" x1={228} y1={236} x2={216} y2={248} stroke={danger} strokeWidth={3} />
              </g>
            ) : null}
          </g>
        )
      ) : null}

      {numbered ? (
        <g>
          <Dot x={44} y={210} n={1} />
          <Dot x={94} y={210} n={2} />
          <Dot x={200} y={82} n={3} />
          <Dot x={156} y={210} n={4} />
        </g>
      ) : null}
    </svg>
  );
}
