import { A, Anatomy, C, Compare, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { AskReply } from '../visuals/part-27';
import { listings, meta, outputs } from './part-27.data';

const T1 = 'ack: คำตอบของคำถามนั้น';

export default function Part27() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="27-001"
        section="Opening"
        title={<>{T1}</>}
        body={<>server ตอบ client ด้วย <C>return</C> — คำตอบกลับไปที่คำถามเดิม</>}
      />

      <Objectives
        id="27-002"
        section="Opening"
        title={<>จบบทนี้คุณจะ…</>}
        items={[
          <>บอกได้ว่า ack คือคำตอบของคำถามนั้น ไม่ใช่ event ใหม่</>,
          <>เห็นค่าที่ <C>return</C> ใน handler แล้วรู้ว่าเป็นคำตอบ</>,
          <>รู้ว่าลืม <C>return</C> แล้ว client ไม่ได้คำตอบ</>,
        ]}
      />

      <Topic
        id="27-003"
        section={T1}
        title={<>{T1}</>}
        body={<>ถามแล้วได้คำตอบกลับมาที่คำถามเดิม ไม่ต้องตั้งชื่อ event ใหม่</>}
        visual={<AskReply />}
      />

      <Explain
        id="27-004"
        section={T1}
        phase="know"
        title={<>ถามหนึ่งคำถาม ได้คำตอบของคำถามนั้น</>}
        body={<>แท็บส่ง <C>math:double</C> พร้อม 4 ไป — ค่า 8 ที่ handler <C>return</C> เดินกลับมาที่คำถามเดิม คนถามได้คนเดียว</>}
        visual={<AskReply mode="trace" />}
      />

      <Compare
        id="27-005"
        section={T1}
        phase="know"
        title={<>event ใหม่ กับ ack</>}
        left={<>event ใหม่: ตั้งชื่อแล้ว client ต้อง <C>on</C> รอ</>}
        right={<>ack: คำตอบมาที่คำถามเดิม ไม่ต้อง <C>on</C></>}
        takeaway={<>อยากได้คำตอบของคำถาม ใช้ ack</>}
        visual={<AskReply mode="event" />}
      />

      <Anatomy
        id="27-006"
        section={T1}
        phase="parts"
        title={<>ส่วนประกอบของ handler</>}
        pieces={[
          { text: "@SubscribeMessage('x')", n: 1 },
          { text: ' ' },
          { text: 'name(', n: 2 },
          { text: '@MessageBody() body', n: 3 },
          { text: ') { ' },
          { text: 'return value', n: 4 },
          { text: '; }' },
        ]}
        items={[
          <>ชื่อ event ที่ handler นี้รับ</>,
          <>ชื่อ method ตั้งอะไรก็ได้</>,
          <>ข้อมูลจาก client (บท 24)</>,
          <>ค่าที่ <C>return</C> คือคำตอบ</>,
        ]}
      />

      <Example
        id="27-007"
        section={T1}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: math:double</>}
        body={<>check ส่ง 4 ไปที่ <C>math:double</C> — handler <C>return n * 2</C> คำตอบที่ได้คือ 8</>}
        notice={<>client ถามด้วย <C>emitWithAck</C> (บท 28)</>}
        snippet="example"
        lines={[[14, 17]]}
        highlight={[[16, 16]]}
      />

      <Error
        id="27-008"
        section={T1}
        phase="watchout"
        title={<>ลืม return: client รอเก้อ</>}
        symptom={<>ถามแล้วเงียบ จนครบ 1 วินาทีได้ <C>undefined</C></>}
        cause={<>handler ไม่มี <C>return</C> — Nest จึงไม่ส่ง ack กลับ</>}
        fix={<><C>return</C> ค่าที่จะตอบทุกทาง</>}
        visual={<AskReply mode="nothing" />}
      />

      <Steps
        id="27-009"
        section="Closing"
        title={<>ลงมือทำบท 27</>}
        items={[
          <>เปิด <C>lessons/27-ack-return/server.ts</C></>,
          <>ใต้ 👉 ลบ <C>todo(1)</C> แล้วทำข้อ 1</>,
          <><C>client.ts</C> ให้มาแล้ว</>,
          <>รัน <C>pnpm chapter 27</C></>,
          <><C>pnpm dev</C> เปิดหน้าบท 27</>,
        ]}
      />

      <Output id="27-010" section="Closing" title={<>ก่อนทำ: ข้อ 1 ยังไม่ทำ</>} body={<>ผลรันจริงบน branch main</>} snippet="runMain" />

      <Output id="27-011" section="Closing" title={<>ทำเสร็จ: ผ่านทุกข้อ</>} body={<>ผลรันจริงบน branch solutions</>} snippet="runSolutions" />

      <Summary
        id="27-012"
        section="Closing"
        title={<>สรุป และบทถัดไป</>}
        items={[
          <>ack = คำตอบของคำถามนั้น</>,
          <>handler <C>return</C> อะไร ได้คำตอบนั้น</>,
          <>ไม่ <C>return</C> = client ไม่ได้คำตอบ</>,
          <>บท 28: client ถามด้วย <C>emitWithAck</C></>,
        ]}
        visual={<AskReply />}
      />

      <Sources
        id="27-013"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://socket.io/docs/v4/emitting-events/#acknowledgements">Socket.IO: Acknowledgements</A>,
          <A href="https://docs.nestjs.com/websockets/gateways">NestJS: Gateways</A>,
        ]}
      />
    </Deck>
  );
}
