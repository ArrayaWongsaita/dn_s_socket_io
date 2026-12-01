import { A, Anatomy, B, C, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { Deadline } from '../visuals/part-29';
import { listings, meta, outputs } from './part-29.data';

const T1 = 'timeout: รอได้ไม่เกินกี่ ms';

export default function Part29() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="29-001"
        section="Opening"
        title={<>{T1}</>}
        body={<>ตั้งเส้นตายให้การรอ ack — ตอบไม่ทันก็เลิกรอ</>}
      />

      <Objectives
        id="29-002"
        section="Opening"
        title={<>จบบทนี้คุณจะ…</>}
        items={[
          <>ใช้ <C>timeout(ms)</C> จำกัดเวลารอ ack</>,
          <>รู้ว่าหมดเวลา = Promise <B>reject</B></>,
          <>ตั้ง <C>ackTimeout</C> ให้ทั้ง socket</>,
          <>จับ error ที่ reject ด้วย <C>try/catch</C></>,
        ]}
      />

      <Topic
        id="29-003"
        section={T1}
        title={<>{T1}</>}
        body={<>เลยเส้นตายแล้วไม่รอ — คำตอบที่มาทีหลังถูกทิ้ง</>}
        visual={<Deadline />}
      />

      <Explain
        id="29-004"
        section={T1}
        phase="know"
        title={<>ครบเวลาแล้วยังไม่ตอบ: เลิกรอ</>}
        body={<>
          <C>socket.timeout(ms)</C> จำกัดเวลารอ ack ของการส่งครั้งนี้ — ครบแล้วยังเงียบ Promise <B>reject</B> ทันที
        </>}
        visual={<Deadline mode="deadline" />}
      />

      <Anatomy
        id="29-005"
        section={T1}
        phase="parts"
        title={<>socket.timeout(ms): เส้นตายของการส่งนี้</>}
        pieces={[
          { text: 'socket.timeout(' },
          { text: 'ms', n: 1 },
          { text: ').emitWithAck(' },
          { text: "'event', data", n: 2 },
          { text: ')' },
        ]}
        items={[
          <>เวลารอ ack (ms) ของ emit นี้</>,
          <>event กับ data ที่จะส่ง — เหมือน <C>emitWithAck</C> บท 28</>,
        ]}
      />

      <Anatomy
        id="29-006"
        section={T1}
        phase="parts"
        title={<>ackTimeout: ตั้งเวลารอทั้ง socket</>}
        body={<>ตั้งครั้งเดียวตอนสร้าง socket — ไม่ต้องเขียน <C>timeout</C> ทุกครั้ง</>}
        pieces={[
          { text: 'io(' },
          { text: 'url', n: 1 },
          { text: ', { ' },
          { text: 'ackTimeout: ms', n: 2 },
          { text: ' })' },
        ]}
        items={[
          <>ที่อยู่ของ server</>,
          <>เวลารอ ack ของทุก emit</>,
        ]}
      />

      <Example
        id="29-007"
        section={T1}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: ping รอไม่เกิน 1 วินาที</>}
        body={<>ถาม ping ด้วย <C>timeout(1000)</C> — pong มาทันเวลา check พิมพ์คำตอบจริง</>}
        snippet="example"
        lines={[[34, 40]]}
        highlight={[[36, 36]]}
      />

      <Error
        id="29-008"
        section={T1}
        phase="watchout"
        title={<>timeout reject: ต้องมี try/catch</>}
        symptom={<>กดถาม slow แล้วหน้าเว็บขึ้น error</>}
        cause={<><C>emitWithAck</C> reject เมื่อเลยเวลา ไม่มีใครจับ</>}
        fix={<>ครอบ <C>await</C> ด้วย try/catch</>}
        visual={<Deadline mode="uncaught" />}
      />

      <Steps
        id="29-009"
        section="Closing"
        title={<>ลงมือทำบท 29</>}
        items={[
          <>เปิด <C>lessons/29-ack-timeout/client.ts</C></>,
          <>ใต้ 👉 ลบ <C>todo(1)</C> แล้วเขียนข้อ 1</>,
          <><C>server.ts</C> ให้มาแล้ว</>,
          <>รัน <C>pnpm chapter 29</C></>,
          <><C>pnpm dev</C> เปิดบท 29</>,
        ]}
      />

      <Output id="29-010" section="Closing" title={<>ก่อนทำ: ข้อ 1 ยังไม่ทำ</>} body={<>ผลรันจริงบน branch main</>} snippet="runMain" />

      <Output id="29-011" section="Closing" title={<>ทำเสร็จ: ผ่านทุกข้อ</>} body={<>ผลรันจริงบน branch solutions</>} snippet="runSolutions" />

      <Summary
        id="29-012"
        section="Closing"
        title={<>สรุป และบทถัดไป</>}
        items={[
          <><C>timeout(ms)</C> จำกัดเวลารอของ emit นั้น</>,
          <>หมดเวลา = reject ต้อง <C>try/catch</C></>,
          <><C>ackTimeout</C> ตั้งให้ทุก emit</>,
          <>บท 30: DTO ตรวจข้อมูล</>,
        ]}
        visual={<Deadline mode="catch" />}
      />

      <Sources
        id="29-013"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://socket.io/docs/v4/emitting-events/#with-timeout">Socket.IO: Emitting events — with timeout</A>,
          <A href="https://socket.io/docs/v4/client-options/#acktimeout">Socket.IO: Client options — ackTimeout</A>,
        ]}
      />
    </Deck>
  );
}
