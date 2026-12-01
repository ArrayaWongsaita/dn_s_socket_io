import { A, Anatomy, C, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { Rooms } from '../visuals/part-37';
import { listings, meta, outputs } from './part-37.data';

const TOPIC = 'to(room): ส่งเข้าห้อง';

export default function Part37() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover id="37-001" section="Opening" title={<>{TOPIC}</>} body={<>จากส่งหาทุกคน มาถึงส่งเฉพาะห้องที่เลือก</>} />

      <Objectives
        id="37-002"
        section="Opening"
        title={<>จบบทนี้คุณจะ…</>}
        items={[
          <>บอกได้ว่า <C>to(room)</C> เลือกห้องก่อนส่ง ต่างจาก <C>server.emit</C> ที่ถึงทุกคน</>,
          <>ใช้ <C>to(room)</C> กับ <C>emit</C> ส่ง event เข้าห้องเดียว และรู้ว่าคนส่งได้ด้วย</>,
        ]}
      />

      <Topic id="37-003" section={TOPIC} title={<>{TOPIC}</>} body={<>ส่งครั้งเดียว ให้ถึงเฉพาะคนในห้องที่เลือก</>} visual={<Rooms />} />

      <Explain
        id="37-004"
        section={TOPIC}
        phase="know"
        title={<>ข้อความถึงเฉพาะห้อง red</>}
        body={<>บท 34 ส่งถึงทุกคน บทนี้เติม <C>to(room)</C> เลือกห้องก่อนส่ง: ข้อความถึงเฉพาะแท็บในห้อง red — ห้อง blue ไม่ได้รับ</>}
        visual={<Rooms mode="trace" />}
      />

      <Anatomy
        id="37-005"
        section={TOPIC}
        phase="parts"
        title={<>to เลือกห้องก่อน emit</>}
        body={<>ต่อจาก <C>server.emit</C>: เติม <C>.to(room)</C> คั่นก่อน <C>emit</C></>}
        pieces={[
          { text: 'this.server', n: 1 },
          { text: '.to(room)', n: 2 },
          { text: '.emit(', n: 3 },
          { text: "'event', data", n: 4 },
          { text: ')' },
        ]}
        items={[
          <>namespace ที่จะส่ง</>,
          <>เลือกห้องที่ชื่อ <C>room</C></>,
          <>ส่งให้ทุก socket ในห้อง</>,
          <>ชื่อ event กับ data</>,
        ]}
      />

      <Example
        id="37-006"
        section={TOPIC}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: join แล้วได้ joined</>}
        body={<>หลัง <C>join(room)</C> server ส่ง <C>joined</C> เข้าห้องนั้น — ผลรันจริง: ห้อง blue ได้ joined</>}
        snippet="example"
        lines={[[27, 31]]}
        highlight={[[30, 30]]}
      />

      <Error
        id="37-007"
        section={TOPIC}
        phase="watchout"
        title={<>คนส่งได้ข้อความของตัวเองด้วย</>}
        symptom={<>แท็บที่ส่งเองก็ขึ้น say ด้วย</>}
        cause={<><C>to(room)</C> ถึงทุก socket ในห้อง รวมคนส่ง</>}
        fix={<>อยากยกเว้นคนส่ง ใช้ broadcast (บท 35)</>}
        visual={<Rooms mode="self" />}
      />

      <Steps
        id="37-008"
        section="Closing"
        title={<>ลงมือทำบท 37</>}
        items={[
          <>เปิด <C>lessons/37-to-room/server.ts</C></>,
          <>join, leave, rooms ให้มาแล้ว</>,
          <>ใน <C>onSay</C> ใต้ 👉 บรรทัด 37 ลบ <C>todo(1)</C></>,
          <>รัน <C>pnpm chapter 37</C></>,
        ]}
      />

      <Output id="37-009" section="Closing" title={<>ก่อนทำ: ข้อ 1 ยังไม่ทำ</>} body={<>ผลรันจริงบน branch main</>} snippet="runMain" />

      <Output id="37-010" section="Closing" title={<>ทำเสร็จ: ผ่านทุกข้อ</>} body={<>ผลรันจริงบน branch solutions</>} snippet="runSolutions" />

      <Summary
        id="37-011"
        section="Closing"
        title={<>สรุป และบทถัดไป</>}
        items={[
          <><C>to(room)</C> เลือกห้อง · <C>emit</C> ส่งถึงทุกคนในห้อง</>,
          <>คนส่งได้ด้วย · ยกเว้นคนส่งใช้ broadcast (บท 35)</>,
          <>บท 38: ส่งหาคนเดียวด้วย socket id</>,
        ]}
        visual={<Rooms mode="trace" />}
      />

      <Sources
        id="37-012"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://socket.io/docs/v4/rooms/">Socket.IO: Rooms</A>,
          <A href="https://socket.io/docs/v4/server-api/#namespacetoroom">Socket.IO: namespace.to(room)</A>,
          <A href="https://docs.nestjs.com/websockets/gateways#server-and-namespace">NestJS: Server and namespace</A>,
        ]}
      />
    </Deck>
  );
}
