import { A, Anatomy, B, C, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { ConnectionOutcome } from '../visuals/part-42';
import { listings, meta, outputs } from './part-42.data';

const TOPIC = 'ผลการต่อสาย';

export default function Part42() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="42-001"
        section="Opening"
        title={<>socket.data และ connect_error</>}
        body={<>เมื่อต่อเข้า server ได้ จะจำชื่อไว้ที่ไหน ถ้าต่อไม่ได้ จะอ่านข้อความจากไหน</>}
      />

      <Objectives
        id="42-002"
        section="Opening"
        title={<>จบบทนี้คุณจะ…</>}
        items={[
          <>บอกได้ว่า server เก็บและอ่านข้อมูลแต่ละสายด้วย <C>socket.data</C> อย่างไร</>,
          <>ฟัง <C>connect_error</C> แล้วอ่านข้อความเมื่อต่อไม่สำเร็จ</>,
        ]}
      />

      <Topic id="42-003" section={TOPIC} title={<>{TOPIC}</>} visual={<ConnectionOutcome />} />

      <Explain
        id="42-004"
        section={TOPIC}
        phase="know"
        title={<>token ผิด แล้ว browser รู้ได้อย่างไร</>}
        body={<>บทก่อน middleware ตรวจ token พอปฏิเสธสายนี้ browser จะได้ event <C>connect_error</C> พร้อมข้อความ <B>ไม่มีสิทธิ์</B></>}
        visual={<ConnectionOutcome highlight="rejection" />}
      />

      <Explain
        id="42-005"
        section={TOPIC}
        phase="know"
        title={<>ต่อผ่านแล้ว server จำชื่อของสายนี้ได้</>}
        body={<>middleware เก็บชื่อ dao ใน <C>socket.data</C> ของสายนี้ พอ browser ถาม <C>whoami</C> server ก็อ่านชื่อเดิมมาตอบ</>}
        visual={<ConnectionOutcome highlight="data" />}
      />

      <Anatomy
        id="42-006"
        section={TOPIC}
        phase="parts"
        title={<>เขียนข้อมูลลง socket.data ฝั่ง server</>}
        pieces={[
          { text: 'socket.data', n: 1 },
          { text: '.' },
          { text: 'key', n: 2 },
          { text: ' = ' },
          { text: 'value', n: 3 },
        ]}
        items={[
          <>object ของ socket สายนี้ แต่ละสายมีของตัวเอง</>,
          <>ชื่อช่องที่ตั้งเอง ใช้ชื่อเดิมตอนอ่าน</>,
          <>ค่าที่อยากเก็บ เช่น ชื่อเล่น</>,
        ]}
      />

      <Anatomy
        id="42-007"
        section={TOPIC}
        phase="parts"
        title={<>ฟัง connect_error ฝั่ง browser</>}
        pieces={[
          { text: 'socket.on(' },
          { text: "'connect_error'", n: 1 },
          { text: ', ' },
          { text: '(error) => …', n: 2 },
          { text: ')' },
        ]}
        items={[
          <>ชื่อ event ที่เกิดเมื่อต่อไม่สำเร็จ</>,
          <>ฟังก์ชันที่รับ <C>error</C> อ่านข้อความได้จาก <C>error.message</C></>,
        ]}
      />

      <Example
        id="42-008"
        section={TOPIC}
        phase="example"
        title={<>whoami ตอบชื่อที่ middleware เก็บไว้</>}
        body={<>ชื่อ dao มาจาก <C>handshake.auth.name</C> ตอนตอบ <C>whoami</C> ตัวแปร <C>client</C> คือ socket สายเดิมฝั่ง server</>}
        snippet="whoami"
        lines={[[16, 17], [21, 23]]}
        highlight={[[16, 16], [23, 23]]}
      />

      <Example
        id="42-009"
        section={TOPIC}
        phase="example"
        title={<>ตัวอย่างเมื่อส่ง token ผิด</>}
        body={<>ตัวอย่างลองต่อด้วย token ผิด แล้วคืนข้อความที่ได้รับใน <C>error.message</C></>}
        snippet="rejected"
        lines={[[29, 32]]}
        highlight={[[31, 31]]}
      />

      <Error
        id="42-010"
        section={TOPIC}
        phase="watchout"
        title={<>ขึ้น connect_error แล้วคิดว่า token ผิดเสมอ</>}
        cause={<>ถ้า server ปิดอยู่ browser ก็ต่อไม่สำเร็จ และได้ข้อความคนละแบบ</>}
        fix={<>แสดง <C>error.message</C> ที่ได้รับจริง</>}
        visual={<ConnectionOutcome mode="offline" />}
      />

      <Steps
        id="42-011"
        section="Closing"
        title={<>ลงมือทำบท 42</>}
        items={[
          <>เปิด <C>lessons/42-socket-data/client.ts</C></>,
          <>ทำข้อ 1 ใต้ 👉 แทน <C>todo(1)</C></>,
          <>รัน <C>pnpm chapter 42</C></>,
          <>middleware ใน <C>server.ts</C> ให้มาแล้ว</>,
        ]}
      />

      <Output id="42-012" section="Closing" title={<>ก่อนทำ ข้อ 1 ยังไม่ทำ</>} body={<>ผลรันจริงบน branch main</>} snippet="runMain" />
      <Output id="42-013" section="Closing" title={<>ทำเสร็จ ข้อ 1 ผ่าน</>} body={<>ผลรันจริงบน branch solutions</>} snippet="runSolutions" />

      <Summary
        id="42-014"
        section="Closing"
        title={<>สรุป และบทถัดไป</>}
        items={[
          <><C>socket.data</C> เก็บข้อมูลแยกตามสายฝั่ง server</>,
          <>ต่อไม่สำเร็จ ฟัง <C>connect_error</C> แล้วอ่าน <C>error.message</C></>,
          <>บท 43 ต่อผ่านแล้วขอเข้าห้องแชทและรอ ack</>,
        ]}
        visual={<ConnectionOutcome />}
      />

      <Sources
        id="42-015"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://socket.io/docs/v4/server-socket-instance/#socketdata">Socket.IO · socket.data ฝั่ง server</A>,
          <A href="https://socket.io/docs/v4/middlewares/#handling-middleware-error">Socket.IO · การปฏิเสธจาก middleware</A>,
          <A href="https://socket.io/docs/v4/client-socket-instance/#connect_error">Socket.IO · event connect_error</A>,
        ]}
      />
    </Deck>
  );
}
