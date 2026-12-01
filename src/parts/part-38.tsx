import { A, Anatomy, C, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { Direct } from '../visuals/part-38';
import { listings, meta, outputs } from './part-38.data';

const TOPIC = 'to(socketId): ส่งหาคนเดียว';

export default function Part38() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover id="38-001" section="Opening" title={<>{TOPIC}</>} body={<>จากส่งเข้าห้อง มาถึงส่งหา socket ตัวเดียว</>} />

      <Objectives
        id="38-002"
        section="Opening"
        title={<>จบบทนี้คุณจะ…</>}
        items={[
          <>บอกได้ว่า socket ทุกตัวมีห้องชื่อเท่า <C>id</C> ของตัวเอง</>,
          <>ใช้ <C>to(id)</C> กับ <C>emit</C> ส่ง event หาคนเดียว</>,
        ]}
      />

      <Topic id="38-003" section={TOPIC} title={<>{TOPIC}</>} body={<>แต่ละแท็บมี id ของตัวเอง — ใช้ id นั้นเลือกคนรับ</>} visual={<Direct />} />

      <Explain
        id="38-004"
        section={TOPIC}
        phase="know"
        title={<>id ของแท็บ คือชื่อห้องของมัน</>}
        body={<>Socket.IO ให้ทุก socket เข้าห้องที่ชื่อเท่า <C>id</C> ของตัวเองอยู่แล้ว (บท 13 อ่านได้จาก <C>socket.id</C>) — <C>to(id)</C> จึงเลือกห้องที่มีคนเดียว</>}
        visual={<Direct mode="trace" />}
      />

      <Anatomy
        id="38-005"
        section={TOPIC}
        phase="parts"
        title={<>to(id): ใส่ id แทนชื่อห้อง</>}
        body={<>รูปเดียวกับ <C>to(room)</C> บท 37 — ต่างแค่ค่าที่ใส่</>}
        pieces={[
          { text: 'this.server', n: 1 },
          { text: '.to(id)', n: 2 },
          { text: '.emit(', n: 3 },
          { text: "'event', data", n: 4 },
          { text: ')' },
        ]}
        items={[
          <>namespace ที่จะส่ง</>,
          <>เลือกห้องที่ชื่อ <C>id</C> = socket ตัวนั้นตัวเดียว</>,
          <>ส่งให้ทุก socket ในห้อง (ที่นี่มีตัวเดียว)</>,
          <>ชื่อ event กับ data</>,
        ]}
      />

      <Explain
        id="38-006"
        section={TOPIC}
        phase="parts"
        title={<>client.id คือ id ของคนที่ส่งมา</>}
        body={<>handler รับ <C>@ConnectedSocket() client</C> (บท 18) ให้มาแล้ว — <C>client.id</C> บอกว่าใครส่ง ส่วน id ของปลายทางมากับ <C>body.to</C></>}
      />

      <Example
        id="38-007"
        section={TOPIC}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: hello ถึงตัวเอง</>}
        body={<>ส่ง <C>hello</C> หา id ของคนที่ถามเอง — ผลรันจริง: ได้คำทักที่มี id ของตัวเอง</>}
        snippet="example"
        lines={[[16, 20]]}
        highlight={[[19, 19]]}
      />

      <Error
        id="38-008"
        section={TOPIC}
        phase="watchout"
        title={<>id เปลี่ยนทุกครั้งที่ต่อใหม่</>}
        symptom={<>ส่งหา id เดิมหลัง reconnect ไม่ถึงใคร และไม่มี error</>}
        cause={<>สายใหม่ได้ id ใหม่</>}
        fix={<>ให้ client บอก id ใหม่ทุกครั้งที่ต่อ (บท 19)</>}
        visual={<Direct mode="stale" />}
      />

      <Steps
        id="38-009"
        section="Closing"
        title={<>ลงมือทำบท 38</>}
        items={[
          <>เปิด <C>lessons/38-emit-to-socket/server.ts</C></>,
          <><C>hello</C> ให้มาแล้ว</>,
          <>ใน <C>onDm</C> ใต้ 👉 บรรทัด 26 ลบ <C>todo(1)</C></>,
          <>รัน <C>pnpm chapter 38</C></>,
        ]}
      />

      <Output id="38-010" section="Closing" title={<>ก่อนทำ: ข้อ 1 ยังไม่ทำ</>} body={<>ผลรันจริงบน branch main</>} snippet="runMain" />

      <Output id="38-011" section="Closing" title={<>ทำเสร็จ: ผ่านทุกข้อ</>} body={<>ผลรันจริงบน branch solutions</>} snippet="runSolutions" />

      <Summary
        id="38-012"
        section="Closing"
        title={<>สรุป และบทถัดไป</>}
        items={[
          <><C>to(id)</C> เลือก socket ตัวเดียว · <C>emit</C> ส่งถึงตัวนั้น</>,
          <>id เปลี่ยนทุกครั้งที่ต่อใหม่</>,
          <>บท 39: แยกช่องด้วย namespace</>,
        ]}
        visual={<Direct mode="trace" />}
      />

      <Sources
        id="38-013"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://socket.io/docs/v4/rooms/">Socket.IO: Rooms</A>,
          <A href="https://socket.io/docs/v4/server-api/#namespacetoroom">Socket.IO: namespace.to(room)</A>,
          <A href="https://socket.io/docs/v4/server-socket-instance/#socketid">Socket.IO: socket.id</A>,
        ]}
      />
    </Deck>
  );
}
