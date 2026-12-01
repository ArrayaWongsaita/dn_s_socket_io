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
 * ที่อยู่ของ socket: url ของ server + ชื่อ namespace แล้วต่อไปยัง gateway ของ namespace นั้น
 *   focus="address"   = เน้นสองท่อนของที่อยู่ (url กับ namespace)
 *   focus="connect"   = เน้น browser กับลูกศร io() ที่เริ่มต่อ
 *   focus="namespace" = เน้นชื่อ namespace กับประตู /lesson12 ที่มันชี้ไป
 *   mode="missing"    = ลืม namespace: ที่อยู่เหลือแต่ url แล้วต่อไปที่ / ซึ่งไม่มี gateway
 */
export function NamespaceMap(props: { focus?: 'address' | 'connect' | 'namespace'; mode?: 'ok' | 'missing' }) {
  const { focus, mode = 'ok' } = props;
  const missing = mode === 'missing';
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const addressLit = focus === 'address';
  const connectLit = focus === 'connect';
  const namespaceLit = focus === 'namespace';
  const doorLit = addressLit || namespaceLit;
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="browser ต่อด้วย io(url + /lesson12) เข้า gateway ของ namespace lesson12">
      {/* ที่อยู่: url + namespace */}
      <SketchRect
        seedKey="p12/map/url"
        x={12}
        y={14}
        w={228}
        h={80}
        rounded
        stroke={server}
        strokeWidth={addressLit ? 3 : 1.8}
        fill={addressLit ? server : undefined}
      />
      <Label x={126} y={44} size={16}>http://localhost:3001</Label>
      <Label x={126} y={74} size={16} fill={MUTED}>url</Label>

      <Label x={258} y={54} size={20} fill={MUTED} weight={600}>+</Label>

      <SketchRect
        seedKey="p12/map/namespace"
        x={276}
        y={14}
        w={172}
        h={80}
        rounded
        dashed={missing}
        stroke={missing ? danger : accent}
        strokeWidth={addressLit || namespaceLit ? 3 : 1.8}
        fill={missing ? undefined : accent}
      />
      <Label x={362} y={44} size={17} weight={600} fill={missing ? danger : INK}>{missing ? 'ไม่มี' : '/lesson12'}</Label>
      <Label x={362} y={74} size={16} fill={missing ? danger : MUTED}>namespace</Label>

      {/* ชื่อ namespace ชี้ลงไปที่ประตูของ gateway */}
      {missing ? null : (
        <SketchArrow seedKey="p12/map/link" x1={362} y1={96} x2={362} y2={148} stroke={accent} strokeWidth={doorLit ? 3 : 1.8} />
      )}

      {/* server และสองประตู: / กับ /lesson12 */}
      <SketchRect seedKey="p12/map/server" x={254} y={112} w={194} h={206} rounded stroke={server} strokeWidth={1.8} />
      <Label x={266} y={136} size={16} fill={server} anchor="start" weight={600}>server</Label>

      <g opacity={missing ? 0.4 : 1}>
        <SketchRect
          seedKey="p12/map/door"
          x={266}
          y={152}
          w={170}
          h={76}
          rounded
          stroke={missing ? MUTED : accent}
          strokeWidth={doorLit ? 2.8 : 2}
          fill={missing ? undefined : accent}
        />
        <Label x={351} y={174} size={17} weight={600} fill={missing ? MUTED : INK}>/lesson12</Label>
        <Label x={351} y={206} size={16} fill={missing ? MUTED : INK}>gateway</Label>
      </g>

      <SketchRect
        seedKey="p12/map/root"
        x={266}
        y={244}
        w={170}
        h={66}
        rounded
        dashed
        stroke={missing ? danger : MUTED}
        strokeWidth={missing ? 2.6 : 1.4}
        fill={missing ? danger : undefined}
      />
      <Label x={351} y={266} size={17} weight={600} fill={missing ? danger : INK}>/</Label>
      <Label x={351} y={294} size={16} fill={missing ? danger : MUTED}>ไม่มี gateway</Label>

      {/* browser: io() เริ่มต่อจากที่นี่ */}
      <SketchRect seedKey="p12/map/browser" x={12} y={150} w={110} h={90} rounded stroke={browser} strokeWidth={connectLit ? 3 : 1.8} fill={connectLit ? browser : undefined} />
      <Label x={67} y={195} size={17} weight={600}>browser</Label>

      {missing ? (
        <>
          <SketchArrow seedKey="p12/map/ioMissing" x1={126} y1={205} x2={262} y2={276} stroke={danger} strokeWidth={2.6} />
          <Label x={180} y={214} size={16} fill={danger} weight={600}>io(url)</Label>
        </>
      ) : (
        <>
          <SketchArrow seedKey="p12/map/io" x1={126} y1={195} x2={262} y2={190} stroke={accent} strokeWidth={connectLit ? 3 : 2} />
          <Label x={193} y={166} size={16} fill={accent} weight={connectLit ? 600 : undefined}>io(address)</Label>
        </>
      )}
    </svg>
  );
}
