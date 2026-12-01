import { A, Anatomy, C, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { GuestList, SameUserTwoIds } from '../visuals/part-15';
import { listings, meta, outputs } from './part-15.data';

const T1 = 'handleConnection: ใครต่อเข้ามา';

export default function Part15() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="15-001"
        section="Opening"
        title={<>server รู้ว่าใครต่อเข้ามา</>}
        body={<>handleConnection: ประตูที่ทุกสายผ่าน และทุกสายได้ id ของตัวเอง</>}
      />

      <Objectives
        id="15-002"
        section="Opening"
        title={<>จบบทนี้คุณจะ…</>}
        items={[
          <>Nest เรียก <C>handleConnection</C> ให้เองเมื่อมีสายต่อเข้า</>,
          <>เขียน method นี้แล้วอ่าน <C>client.id</C> ได้</>,
          <>รู้ว่า id นี้เป็นของสาย ไม่ใช่ของผู้ใช้</>,
        ]}
      />

      <Topic
        id="15-003"
        section={T1}
        title={<>{T1}</>}
        body={<>ทุกสายที่ต่อเข้ามา ผ่าน method นี้ และได้ id ของตัวเอง</>}
        visual={<GuestList />}
      />

      <Explain
        id="15-004"
        section={T1}
        phase="know"
        title={<>แท็บใหม่ = id ใหม่</>}
        body={<>เปิดแท็บใหม่ browser ต่อเข้า gateway เกิดสายใหม่ Nest เรียก <C>handleConnection</C> ให้เอง พร้อมส่ง socket ของสายนั้นมา</>}
        visual={<GuestList focus="arrive" />}
      />

      <Anatomy
        id="15-005"
        section={T1}
        phase="parts"
        title={<>class ประกาศว่ามี handleConnection</>}
        pieces={[{ text: 'class ' }, { text: 'Lesson15Gateway', n: 1 }, { text: ' implements ' }, { text: 'OnGatewayConnection', n: 2 }]}
        items={[<>gateway class ของบทนี้</>, <>interface ที่ให้ TypeScript ตรวจว่ามี method นี้</>]}
        notice={<>Nest เรียกตามชื่อ method ไม่ได้ดู interface</>}
      />

      <Anatomy
        id="15-006"
        section={T1}
        phase="parts"
        title={<>handleConnection: method ที่ Nest เรียกให้</>}
        pieces={[{ text: 'handleConnection', n: 1 }, { text: '(' }, { text: 'client', n: 2 }, { text: ': Socket' }, { text: '): void' }]}
        items={[<>Nest เรียกทุกครั้งที่มีสายต่อเข้า</>, <>socket ของสายนั้น — อ่าน id ที่ <C>client.id</C></>]}
      />

      <Explain
        id="15-007"
        section={T1}
        phase="parts"
        title={<>client.id คือรหัสของสาย</>}
        body={<>ค่าเดียวกับ <C>socket.id</C> ที่ client อ่านในบท 13 — server สร้างให้ทุกสายตอนต่อ และเปลี่ยนใหม่เมื่อต่อใหม่</>}
        visual={<GuestList focus="id" />}
      />

      <Example
        id="15-008"
        section={T1}
        phase="example"
        title={<>ตัวอย่าง: พิมพ์ client.id</>}
        body={<>ทุกครั้งที่มีสายต่อ ตัวอย่างนี้พิมพ์ id ออกมา · ถาม <C>who</C> ได้ 0 เพราะ <C>ids</C> ยังว่าง (ข้อ 1 ยังไม่ทำ)</>}
        snippet="example"
        lines={[[17, 18], [25, 26]]}
        highlight={[[18, 18]]}
      />

      <Error
        id="15-009"
        section={T1}
        phase="watchout"
        title={<>client.id ไม่ใช่ id ของผู้ใช้</>}
        symptom={<>เก็บ id ไว้แทนชื่อคน พอต่อใหม่ id เปลี่ยน</>}
        cause={<>id เป็นของสาย ไม่ใช่ของคน</>}
        fix={<>ใช้ id นี้กับสายนี้เท่านั้น</>}
        visual={<SameUserTwoIds />}
      />

      <Steps
        id="15-010"
        section="Closing"
        title={<>ลงมือทำบท 15</>}
        items={[
          <>เปิด <C>lessons/15-handle-connection/server.ts</C></>,
          <>ใต้ 👉 ลบ <C>todo(1)</C> แล้วเขียนข้อ 1</>,
          <><C>ids</C> กับ <C>who</C> ให้มาแล้ว</>,
          <>รัน <C>pnpm chapter 15</C></>,
        ]}
      />

      <Output id="15-011" section="Closing" title={<>ก่อนทำ: ข้อ 1 ยังไม่ทำ</>} body={<>ผลรันจริงบน branch main</>} snippet="runMain" />

      <Output id="15-012" section="Closing" title={<>ทำเสร็จ: ผ่านทุกข้อ</>} body={<>ผลรันจริงบน branch solutions</>} snippet="runSolutions" />

      <Summary
        id="15-013"
        section="Closing"
        title={<>สรุป และบทถัดไป</>}
        items={[
          <><C>handleConnection</C> รับทุกสายที่ต่อเข้า</>,
          <><C>client.id</C> เป็นของสาย ต่อใหม่ได้ id ใหม่</>,
          <>บท 16: server รู้ว่าใครออก</>,
        ]}
        visual={<GuestList />}
      />

      <Sources
        id="15-014"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.nestjs.com/websockets/gateways">NestJS: Gateways</A>,
          <A href="https://socket.io/docs/v4/server-socket-instance/">Socket.IO: the Socket instance (server-side)</A>,
        ]}
      />
    </Deck>
  );
}
