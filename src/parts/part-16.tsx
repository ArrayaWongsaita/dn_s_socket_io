import { A, Anatomy, C, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { GuestList } from '../visuals/part-16';
import { listings, meta, outputs } from './part-16.data';

const T1 = 'handleDisconnect: server รู้ว่าใครออก';

export default function Part16() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="16-001"
        section="Opening"
        title={<>server รู้ว่าใครออก</>}
        body={<>บท 15 เก็บรหัสของสายที่เข้ามา บทนี้คือตอนที่สายนั้นหลุดออกไป</>}
      />

      <Objectives
        id="16-002"
        section="Opening"
        title={<>จบบทนี้คุณจะ…</>}
        items={[
          <>บอกได้ว่า Nest เรียก <C>handleDisconnect</C> ตอนไหน</>,
          <>ประกาศ <C>OnGatewayDisconnect</C> ให้ gateway</>,
          <>เอารหัสของสายที่ออกจาก <C>ids</C> ได้</>,
        ]}
      />

      <Topic
        id="16-003"
        section={T1}
        title={<>{T1}</>}
        body={<>แท็บปิดแล้ว สายหลุด แล้ว server จะรู้ได้อย่างไร</>}
        visual={<GuestList />}
      />

      <Explain
        id="16-004"
        section={T1}
        phase="know"
        title={<>ปิดแท็บ = สายหลุดทันที</>}
        body={<>แท็บที่ปิดไปไม่ได้บอกลา server · สายหลุดเงียบ ๆ และไม่มีอะไรเกิดขึ้น</>}
        visual={<GuestList mode="leave" />}
      />

      <Explain
        id="16-005"
        section={T1}
        phase="know"
        title={<>รหัสของสายนั้นยังค้างอยู่</>}
        body={<>รายชื่อที่เก็บไว้ไม่เปลี่ยนเอง · Nest มีที่ให้แก้ตอนนั้น คือเมธอด <C>handleDisconnect</C></>}
        visual={<GuestList mode="stale" />}
      />

      <Anatomy
        id="16-006"
        section={T1}
        phase="parts"
        title={<>handleDisconnect: รับสายที่เพิ่งออก</>}
        pieces={[
          { text: 'handleDisconnect', n: 1 },
          { text: '(' },
          { text: 'client', n: 2 },
          { text: ': ' },
          { text: 'Socket', n: 3 },
          { text: ')' },
        ]}
        items={[
          <>ชื่อเมธอดที่ Nest เรียกเองตอนสายหลุด</>,
          <>สายที่เพิ่งออก — <C>.id</C> คือรหัสตัวเดียวกับตอนต่อ</>,
          <>ชนิดเดียวกับของ <C>handleConnection</C></>,
        ]}
      />

      <Anatomy
        id="16-007"
        section={T1}
        phase="parts"
        title={<>implements: บอกว่ามีเมธอดนั้น</>}
        body={<>คลาสเดียวใส่ได้หลายตัว คั่นด้วยจุลภาค</>}
        pieces={[
          { text: 'class Gateway ' },
          { text: 'implements', n: 1 },
          { text: ' ' },
          { text: 'OnGatewayDisconnect', n: 2 },
        ]}
        items={[
          <>ประกาศว่าคลาสนี้มีเมธอดของ gateway</>,
          <>interface ของตอนสายหลุด — คู่กับ <C>OnGatewayConnection</C></>,
        ]}
      />

      <Example
        id="16-008"
        section={T1}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: พิมพ์ id ของสายที่ออก</>}
        body={<>gateway ตัวอย่างในไฟล์เดียวกัน · ตอน check ปิดสาย มันพิมพ์ id ของสายนั้นออกมา</>}
        snippet="example"
        lines={[[20, 22]]}
        highlight={[[21, 21]]}
      />

      <Example
        id="16-009"
        section={T1}
        phase="example"
        title={<>who: นับจากขนาดของ ids</>}
        body={<>สองสายต่ออยู่ <C>who</C> ตอบ 2 · มีคนออกแล้วตัวเลขนี้ต้องลดลง</>}
        snippet="who"
        lines={[[28, 29]]}
        highlight={[[29, 29]]}
      />

      <Error
        id="16-010"
        section={T1}
        phase="watchout"
        title={<>ลืมเอาออก รายชื่อก็โตขึ้น</>}
        symptom={<>ข้อ 1 ไม่ผ่าน · <C>who</C> ยังได้ 2</>}
        cause={<>รหัสของคนที่ออกไปยังค้างอยู่ และเพิ่มขึ้นทุกครั้งที่มีคนออก</>}
        fix={<>ใน <C>handleDisconnect</C> เอา id ของสายที่ออกจาก <C>ids</C></>}
        visual={<GuestList mode="grow" />}
      />

      <Steps
        id="16-011"
        section="Closing"
        title={<>ลงมือทำบท 16</>}
        items={[
          <>เปิด <C>lessons/16-handle-disconnect/server.ts</C></>,
          <><C>ids</C> กับ <C>who</C> ให้มาแล้ว</>,
          <>ใต้ 👉 ลบ <C>todo(1)</C> แล้วทำข้อ 1</>,
          <>รัน <C>pnpm chapter 16</C></>,
        ]}
      />

      <Output id="16-012" section="Closing" title={<>ก่อนทำ: ข้อ 1 ยังไม่ทำ</>} body={<>ผลรันจริงบน branch main</>} snippet="runMain" />

      <Output id="16-013" section="Closing" title={<>ทำเสร็จ: ผ่านทุกข้อ</>} body={<>ผลรันจริงบน branch solutions</>} snippet="runSolutions" />

      <Summary
        id="16-014"
        section="Closing"
        title={<>สรุป และบทถัดไป</>}
        items={[
          <>Nest เรียก <C>handleDisconnect</C> ทุกครั้งที่สายหลุด</>,
          <><C>OnGatewayDisconnect</C> + <C>client.id</C> ของสายที่เพิ่งออก</>,
          <>บท 17: client รู้ได้อย่างไรว่าสายหลุดเพราะอะไร</>,
        ]}
        visual={<GuestList />}
      />

      <Sources
        id="16-015"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.nestjs.com/websockets/gateways">NestJS: Gateways — handleConnection / handleDisconnect</A>,
          <A href="https://socket.io/docs/v4/server-socket-instance/">Socket.IO: The Socket instance (socket.id)</A>,
          <A href="https://socket.io/docs/v4/server-api/#event-disconnect">Socket.IO: server-side disconnect event</A>,
        ]}
      />
    </Deck>
  );
}
