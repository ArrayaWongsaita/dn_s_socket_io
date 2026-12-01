import { A, Anatomy, B, C, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { Rooms } from '../visuals/part-36';
import { listings, meta, outputs } from './part-36.data';

const TOPIC = 'ห้อง: เข้าและออก';

export default function Part36() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="36-001"
        section="Opening"
        title={<>เข้าห้องและออกจากห้อง</>}
        body={<>server เก็บ socket เป็นกลุ่ม ๆ ละห้อง — บทนี้ใช้ห้อง red กับ blue</>}
      />

      <Objectives
        id="36-002"
        section="Opening"
        title={<>จบบทนี้คุณจะ…</>}
        items={[
          <>บอกได้ว่าห้องคือรายชื่อ socket ที่ <B>server</B> จดไว้ ไม่ใช่ของ browser</>,
          <>เขียน <C>client.join</C> ให้ socket เข้าห้อง และอ่าน <C>client.leave</C> ให้ออก</>,
        ]}
      />

      <Topic id="36-003" section={TOPIC} title={<>ห้อง: เข้าและออก</>} body={<>socket เข้าและออกจากห้อง red / blue ที่ server จดไว้</>} visual={<Rooms />} />

      <Explain
        id="36-004"
        section={TOPIC}
        phase="know"
        title={<>ห้องคือรายชื่อ socket ที่ server จดไว้</>}
        body={<>socket #d ในภาพยังไม่เข้าห้องไหน <C>join</C> ต่อชื่อมันเข้าไปในรายชื่อของห้องนั้น ห้องจึงอยู่ที่ server ไม่ใช่ browser</>}
        visual={<Rooms mode="join" />}
      />

      <Anatomy
        id="36-005"
        section={TOPIC}
        phase="parts"
        title={<>client.join: ใส่ socket นี้เข้าห้อง</>}
        pieces={[{ text: 'client', n: 1 }, { text: '.join', n: 2 }, { text: "('red')", n: 3 }]}
        items={[
          <>socket ของผู้ส่ง event</>,
          <>เพิ่ม socket นี้เข้าห้อง ไม่ได้ย้ายออกจากห้องเดิม</>,
          <>ชื่อห้องที่เข้า เช่น <C>'red'</C></>,
        ]}
      />

      <Anatomy
        id="36-006"
        section={TOPIC}
        phase="parts"
        title={<>client.leave: ถอด socket ออกจากห้อง</>}
        pieces={[{ text: 'client', n: 1 }, { text: '.leave', n: 2 }, { text: "('red')", n: 3 }]}
        items={[
          <>socket ของผู้ส่ง event</>,
          <>ถอด socket นี้ออกจากห้อง ไม่ใช่ปิดสาย</>,
          <>ชื่อห้องที่จะออก</>,
        ]}
      />

      <Example
        id="36-007"
        section={TOPIC}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: rooms บอกว่าอยู่ห้องไหน</>}
        body={<>ตัวอย่างอ่านรายชื่อห้องจาก <C>client.rooms</C> แล้วตัดห้องชื่อ id ของตัวเองออก ตอนเพิ่งต่อจึงยังว่าง</>}
        snippet="example"
        lines={[[14, 18]]}
        highlight={[[17, 17]]}
      />

      <Error
        id="36-008"
        section={TOPIC}
        phase="watchout"
        title={<>ต่อใหม่ ได้ socket ใหม่ที่ยังไม่เข้าห้อง</>}
        symptom={<>rooms ว่าง ทั้งที่เพิ่งเข้าห้องไป</>}
        cause={<>ห้องอยู่ที่ server — socket ใหม่เริ่มจากศูนย์</>}
        fix={<>join ห้องเดิมใหม่ทุกครั้งหลังต่อติด</>}
        visual={<Rooms mode="fresh" />}
      />

      <Steps
        id="36-009"
        section="Closing"
        title={<>ลงมือทำบท 36</>}
        items={[
          <>เปิด <C>lessons/36-join-leave/server.ts</C></>,
          <><C>client.leave</C> ให้มาแล้ว ในไฟล์เดียวกัน</>,
          <>ทำข้อ 1 ตรง 👉 บรรทัด 29 ลบ <C>todo(1)</C> แล้วเขียนแทน</>,
          <>รัน <C>pnpm chapter 36</C></>,
        ]}
      />

      <Output id="36-010" section="Closing" title={<>ก่อนทำ ข้อ 1 ยังไม่ทำ</>} body={<>ผลรันจริงบน branch main</>} snippet="runMain" />

      <Output id="36-011" section="Closing" title={<>ทำเสร็จ ข้อ 1 ผ่าน</>} body={<>ผลรันจริงบน branch solutions</>} snippet="runSolutions" />

      <Summary
        id="36-012"
        section="Closing"
        title={<>สรุป และบทถัดไป</>}
        items={[
          <>ห้องคือรายชื่อ socket ที่ server จดไว้</>,
          <><C>client.join</C> เพิ่ม socket เข้าห้อง · <C>client.leave</C> ถอดออก</>,
          <><B>บท 37</B> ส่งเข้าห้องด้วย <C>server.to(room).emit</C></>,
        ]}
        visual={<Rooms />}
      />

      <Sources
        id="36-013"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://socket.io/docs/v4/rooms/">Socket.IO: Rooms</A>,
          <A href="https://socket.io/docs/v4/server-api/#socketjoinroom">Socket.IO: socket.join</A>,
          <A href="https://socket.io/docs/v4/server-api/#socketleaveroom">Socket.IO: socket.leave</A>,
        ]}
      />
    </Deck>
  );
}
