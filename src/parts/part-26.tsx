import { A, Anatomy, C, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { EarWait, OnOrder } from '../visuals/part-26';
import { listings, meta, outputs } from './part-26.data';

const T1 = 'socket.on: ฟัง event จาก server';

export default function Part26() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover id="26-001" section="Opening" title={<>{T1}</>} body={<>server ส่ง event มาเอง — client ต้องมีหูรอชื่อนั้นไว้ก่อน</>} />

      <Objectives
        id="26-002"
        section="Opening"
        title={<>จบบทนี้คุณจะ…</>}
        items={[
          <>ฟัง event ที่ server ส่งมาด้วย <C>socket.on(event, handler)</C></>,
          <>รู้ว่าข้อมูลที่มากับ event เข้ามาทาง argument</>,
          <>วาง <C>on</C> ให้ครบก่อนสั่ง <C>connect()</C></>,
        ]}
      />

      <Topic
        id="26-003"
        section={T1}
        title={<>{T1}</>}
        body={<>ชื่อ event คือช่องที่ต้องตรงกัน — ข้อมูลที่มาถึงเข้ามาเป็น argument</>}
        visual={<EarWait />}
      />

      <Explain
        id="26-004"
        section={T1}
        phase="know"
        title={<>หูของ client รอชื่อ event อยู่</>}
        body={<>
          <C>on</C> ผูก function ไว้กับชื่อ event หนึ่งชื่อ server ส่งชื่อนั้นมา function จึงถูกเรียก — บท 17 ใช้ <C>on</C> ฟัง <C>disconnect</C> แบบเดียวกัน
        </>}
        visual={<EarWait mode="wait" />}
      />

      <Explain
        id="26-005"
        section={T1}
        phase="know"
        title={<>ข้อมูลเข้ามาทาง argument</>}
        body={<>function ที่ <C>on</C> รับไว้ถูกเรียกพร้อมข้อมูลที่ server แนบมากับ event — ข้อมูลนั้นคือ argument ตัวแรกของมัน</>}
        visual={<EarWait mode="arrive" />}
      />

      <Anatomy
        id="26-006"
        section={T1}
        phase="parts"
        title={<>ส่วนประกอบของ socket.on</>}
        pieces={[
          { text: 'socket.on(' },
          { text: "'event'", n: 1 },
          { text: ', ' },
          { text: '(data) => { … }', n: 2 },
          { text: ')' },
        ]}
        items={[
          <>ชื่อ event ที่จะฟัง ต้องตรงกับที่ server ส่งมา</>,
          <>function ที่ถูกเรียกเมื่อ event มา รับข้อมูลเป็น argument</>,
        ]}
      />

      <Example
        id="26-007"
        section={T1}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: on('connect')</>}
        body={<>ฟัง event connect แล้วเก็บสถานะ — check ต่อเข้า /lesson26 ให้เอง แล้วพิมพ์ค่าที่ได้</>}
        snippet="example"
        lines={[[23, 27]]}
        highlight={[[27, 27]]}
      />

      <Error
        id="26-008"
        section={T1}
        phase="watchout"
        title={<>วาง on หลัง connect(): พลาด event แรก</>}
        symptom={<>state ยังว่าง</>}
        cause={<>server ส่ง welcome ทันทีที่ต่อติด — <C>on</C> ที่วางทีหลังจึงไม่ทัน</>}
        fix={<>วาง <C>on</C> ทุกตัวก่อนบรรทัด <C>socket.connect()</C></>}
        visual={<OnOrder />}
      />

      <Steps
        id="26-009"
        section="Closing"
        title={<>ลงมือทำบท 26</>}
        items={[
          <>เปิด <C>lessons/26-socket-on/client.ts</C></>,
          <>ใต้ 👉 ลบ <C>todo(1)</C> แล้วเขียนข้อ 1</>,
          <>ตัวอย่างกับ <C>server.ts</C> ให้มาแล้ว</>,
          <>รัน <C>pnpm chapter 26</C></>,
          <><C>pnpm dev</C> เปิดหน้าบท 26</>,
        ]}
      />

      <Output id="26-010" section="Closing" title={<>ก่อนทำ: ข้อ 1 ยังไม่ทำ</>} body={<>ผลรันจริงบน branch main</>} snippet="runMain" />

      <Output id="26-011" section="Closing" title={<>ทำเสร็จ: ผ่านทุกข้อ</>} body={<>ผลรันจริงบน branch solutions</>} snippet="runSolutions" />

      <Summary
        id="26-012"
        section="Closing"
        title={<>สรุป และบทถัดไป</>}
        items={[
          <><C>on(event, handler)</C> ฟัง event จาก server</>,
          <>ข้อมูลเข้ามาทาง argument ของ function</>,
          <>วาง <C>on</C> ก่อน <C>connect()</C> เสมอ</>,
          <>บท 27: ack — server ตอบด้วย return</>,
        ]}
        visual={<EarWait mode="arrive" />}
      />

      <Sources
        id="26-013"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://socket.io/docs/v4/listening-to-events/">Socket.IO: Listening to events</A>,
          <A href="https://socket.io/docs/v4/client-api/">Socket.IO: Client API — socket.on</A>,
        ]}
      />
    </Deck>
  );
}
