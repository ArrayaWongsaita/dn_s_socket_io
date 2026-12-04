import { A, Anatomy, B, C, Cover, Deck, Error, Example, Explain, Flow, Sources, Summary } from '../components';
import { Line } from '../visuals/part-14';
import { listings, meta, outputs } from './part-14.data';

const T1 = 'transport: สายที่ใช้จริง';

export default function Part14() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="14-001"
        section="Opening"
        title={<>สายที่ใช้: polling แล้ว upgrade</>}
        body={<>จบบทนี้: บอกได้ว่า socket ส่งผ่านสายอะไร และรู้ตอนที่สายเปลี่ยนเป็น WebSocket ที่เรียกว่า upgrade</>}
      />

      <Explain
        id="14-002"
        section="Opening"
        title={<>บทที่แล้วจบที่ socket ต่อติด</>}
        body={<>บท 13 จบที่ <C>once('connect')</C> แล้วได้ <C>socket.id</C> — แต่ใต้ socket ยังมีอีกอย่างที่ยังไม่เคยดู: สายที่ข้อมูลวิ่งจริง</>}
        visual={<Line step="connected" />}
      />

      <Explain
        id="14-003"
        section={T1}
        phase="know"
        title={<>ใต้ socket มีสายที่ข้อมูลวิ่งจริง</>}
        body={<><C>ping</C> วิ่งผ่านสายนี้ไป-กลับ ตอนแรกสายชื่อ <B>polling</B> — HTTP polling แบบถามที่เคาน์เตอร์ (บท 09) เรียกมันว่า <B>transport</B></>}
        visual={<Line step="polling" />}
      />

      <Explain
        id="14-004"
        section={T1}
        phase="know"
        title={<>socket เดิมย้ายไปสาย WebSocket</>}
        body={<>เมื่อ <B>WebSocket</B> เปิดได้ <B>Engine.IO</B> จะย้ายไปสายที่เปิดค้างโดยไม่ต่อใหม่ — <C>socket.id</C> เดิม เรียกตอนนี้ว่า <B>upgrade</B></>}
        visual={<Line step="upgraded" />}
      />

      <Explain
        id="14-005"
        section={T1}
        phase="parts"
        title={<>ต่อไป: 2 ส่วนของ Engine.IO</>}
        body={<>2 สไลด์ต่อไป: ที่อยู่ของชื่อสาย และฟังตอนที่มันเปลี่ยน</>}
        visual={<Line step="numbered" />}
      />

      <Anatomy
        id="14-006"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 1 ที่อยู่ของชื่อสาย</>}
        pieces={[
          { text: 'socket', n: 1 },
          { text: '.io', n: 2 },
          { text: '.engine', n: 3 },
          { text: '.transport', n: 4 },
          { text: '.name', n: 5 },
        ]}
        items={[
          <>socket จาก <C>io()</C> (บท 12)</>,
          <><C>.io</C> = ตัวจัดการการเชื่อมต่อ</>,
          <><C>.engine</C> = Engine.IO ผู้ถือสาย</>,
          <><C>.transport</C> = สายที่ใช้</>,
          <><C>.name</C> = <C>polling</C>/<C>websocket</C></>,
        ]}
      />

      <Anatomy
        id="14-007"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 2 ฟังตอนสายเปลี่ยน</>}
        pieces={[
          { text: 'engine', n: 1 },
          { text: '.once(', n: 2 },
          { text: "'upgrade', ", n: 3 },
          { text: '(transport)', n: 4 },
          { text: ' => …)' },
        ]}
        items={[
          <>engine จาก <C>socket.io.engine</C></>,
          <><C>.once</C> = ฟังครั้งเดียว (บท 13)</>,
          <><C>'upgrade'</C> = ตอนเปลี่ยนสายสำเร็จ</>,
          <><C>(transport)</C> = สายใหม่ อ่านชื่อที่ <C>.name</C></>,
        ]}
      />

      <Example
        id="14-008"
        section={T1}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: ชื่อสายแรก</>}
        body={<><C>socket.io.on('open')</C> ให้มาแล้ว: ตอนเปิดสาย จดชื่อจาก <C>socket.io.engine.transport.name</C> — ผลรันจริงบอกว่าสายแรกคือ <B>polling</B></>}
        snippet="example"
        lines={[[30, 32]]}
        highlight={[[32, 32]]}
      />

      <Explain
        id="14-009"
        section={T1}
        phase="watchout"
        title={<>ต่อไป: ข้อผิดพลาดที่เงียบ</>}
        body={<>1 สไลด์ต่อไป: ฟัง event ผิดที่แล้วไม่มีอะไรเกิดขึ้น อ่านตามลำดับ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={['อาการ', 'สาเหตุ', 'วิธีแก้']} />}
      />

      <Error
        id="14-010"
        section={T1}
        phase="watchout"
        title={<>ฟัง upgrade ที่ socket จึงเงียบ</>}
        symptom={<>สายที่ใช้มีชื่อเดียว</>}
        cause={<><C>'upgrade'</C> เป็น event ของ engine ไม่ใช่ socket หรือ manager</>}
        fix={<>ฟังที่ engine (ส่วนที่ 2)</>}
        visual={<Line step="stacked" wrong="socket" />}
      />

      <Summary
        id="14-011"
        section="Closing"
        title={<>ทำได้แล้ว</>}
        items={[
          <>polling → websocket โดยไม่ต่อใหม่</>,
          <>ชื่อสาย: <C>socket.io.engine.transport.name</C></>,
          <>บท 15: server รู้ว่าใครเข้า</>,
          <>แบบฝึก: <C>lessons/14-transports</C></>,
        ]}
        visual={<Line step="stacked" />}
      />

      <Sources
        id="14-012"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://socket.io/docs/v4/how-it-works/">Socket.IO Documentation: How it works</A>,
          <A href="https://socket.io/docs/v4/client-socket-instance/">Socket.IO Documentation: The Socket instance (client-side)</A>,
          <A href="https://socket.io/docs/v4/engine-io-protocol/">Socket.IO Documentation: The Engine.IO protocol</A>,
        ]}
      />
    </Deck>
  );
}
