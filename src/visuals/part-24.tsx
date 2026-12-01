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

/**
 * ข้อความที่ client ส่งมา (ชื่อ event กับข้อมูล) มาถึง gateway ที่มี handler หนึ่งตัว:
 * ข้อมูลจะเข้า parameter ก็ต่อเมื่อมี @MessageBody() กำกับอยู่หน้า parameter นั้น
 *   ไม่ส่ง prop      = ภาพเต็ม: decorator ติดอยู่ ข้อมูลจึงวิ่งเข้า parameter
 *   focus="message" = เน้นข้อความที่มาถึง สองส่วนของมัน
 *   focus="param"   = เน้น decorator กับ parameter ที่รับข้อมูล
 *   mode="socket"   = ระวัง: ไม่ติด decorator แล้ว parameter ได้ socket ของคนส่งมา
 */
export function MessageInto(props: { focus?: 'message' | 'param'; mode?: 'socket' }) {
  const { focus, mode } = props;
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const success = roleColour('success');
  const danger = roleColour('danger');
  const messageLit = focus === 'message';
  const wrong = mode === 'socket';
  const data = wrong ? MUTED : accent;
  return (
    <svg
      viewBox="0 0 460 300"
      className="rs-figure"
      role="img"
      aria-label="ข้อความที่มีชื่อ event กับข้อมูล วิ่งเข้า parameter ของ handler เมื่อมี @MessageBody()"
    >
      <g opacity={focus === 'param' ? 0.3 : 1}>
        <SketchRect
          seedKey="p24/into/message"
          x={14}
          y={66}
          w={168}
          h={120}
          rounded
          dashed={wrong}
          stroke={data}
          strokeWidth={messageLit ? 3 : 2.2}
          fill={messageLit ? accent : undefined}
        />
        <Label x={98} y={98} size={16} fill={wrong ? MUTED : INK}>note:send</Label>
        <Label x={98} y={150} size={24} fill={data} weight={600}>"hi"</Label>
      </g>

      <g opacity={messageLit ? 0.28 : 1}>
        <SketchRect seedKey="p24/into/gateway" x={206} y={24} w={242} h={228} rounded stroke={server} strokeWidth={1.8} />
        <Label x={327} y={52} size={16} fill={server} weight={600}>gateway</Label>
        <Label x={327} y={100} size={20} weight={600}>onNote</Label>

        <SketchRect
          seedKey="p24/into/param"
          x={273}
          y={126}
          w={108}
          h={52}
          rounded
          stroke={wrong ? danger : accent}
          strokeWidth={wrong ? 2.8 : 2.4}
          fill={wrong ? danger : accent}
        />
        <Label x={327} y={152} size={wrong ? 16 : 18} fill={wrong ? danger : INK} weight={wrong ? 600 : undefined}>
          {wrong ? 'Socket' : 'text'}
        </Label>

        {wrong ? null : (
          <SketchLine seedKey="p24/into/link" x1={327} y1={178} x2={327} y2={191} stroke={success} strokeWidth={2.4} />
        )}
        <SketchRect
          seedKey="p24/into/decorator"
          x={245}
          y={192}
          w={164}
          h={36}
          rounded
          dashed={wrong}
          stroke={wrong ? MUTED : success}
          strokeWidth={wrong ? 1.8 : 2.4}
          fill={wrong ? undefined : success}
        />
        <Label x={327} y={210} size={16} fill={wrong ? MUTED : INK} weight={wrong ? undefined : 600}>
          @MessageBody()
        </Label>

        {wrong ? null : <SketchArrow seedKey="p24/into/body" x1={186} y1={150} x2={267} y2={154} stroke={accent} strokeWidth={2.8} />}
      </g>
    </svg>
  );
}
