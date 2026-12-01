import { A, Anatomy, B, C, Compare, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { AskWait } from '../visuals/part-28';
import { listings, meta, outputs } from './part-28.data';

const T1 = 'emitWithAck: ถามแล้วรอคำตอบ';

export default function Part28() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="28-001"
        section="Opening"
        title={<>{T1}</>}
        body={<>จากส่งแล้วไปต่อ — บทนี้ถามแล้วได้คำตอบกลับมาเป็นค่า</>}
      />

      <Objectives
        id="28-002"
        section="Opening"
        title={<>จบบทนี้คุณจะ…</>}
        items={[
          <>ใช้ <C>socket.emitWithAck</C> ถาม server แล้วรอคำตอบ</>,
          <>บอกได้ว่า <C>await</C> ได้ค่าที่ handler return (บท 27)</>,
          <>ระวังลืม <C>await</C> แล้วได้ <C>Promise</C></>,
        ]}
      />

      <Topic
        id="28-003"
        section={T1}
        title={<>{T1}</>}
        body={<>ถามแล้วรอ — คำตอบกลับมาเป็นค่าของบรรทัดนั้น</>}
        visual={<AskWait />}
      />

      <Explain
        id="28-004"
        section={T1}
        phase="know"
        title={<>ถามแล้วได้คำตอบกลับมาเป็นค่า</>}
        body={<>emitWithAck ส่ง event ไปถาม แล้วคืน <C>Promise</C> ที่ <B>รอคำตอบ</B> — <C>await</C> ได้ค่าที่ handler ฝั่ง server return</>}
        visual={<AskWait focus="answer" />}
      />

      <Anatomy
        id="28-005"
        section={T1}
        phase="parts"
        title={<>ส่วนประกอบของ emitWithAck</>}
        pieces={[
          { text: 'await', n: 1 },
          { text: ' ' },
          { text: 'socket.emitWithAck', n: 2 },
          { text: '(' },
          { text: "'event'", n: 3 },
          { text: ', ' },
          { text: 'data', n: 4 },
          { text: ')' },
        ]}
        items={[
          <>รอจนคำตอบมาถึง</>,
          <>ส่ง event ไปถาม คืน <C>Promise</C> ของคำตอบ</>,
          <>ชื่อ event ต้องตรงกับ decorator ฝั่ง server</>,
          <>ข้อมูลที่แนบไปกับคำถาม</>,
        ]}
      />

      <Compare
        id="28-006"
        section={T1}
        phase="parts"
        title={<>emit กับ emitWithAck</>}
        left={<>emit (บท 23): ส่งแล้วไปต่อ</>}
        right={<>emitWithAck: ส่งแล้วรอคำตอบ</>}
        takeaway={<>ท่าเดียวกัน ต่างกันที่การรอคำตอบ</>}
        visual={<AskWait />}
      />

      <Example
        id="28-007"
        section={T1}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: ping ได้ pong</>}
        body={<>ใน client.ts: ถาม ping แล้วเก็บคำตอบลง <C>pingReply</C> — ผลรันจริงบรรทัดล่าง</>}
        snippet="example"
        lines={[[27, 28]]}
        highlight={[[28, 28]]}
      />

      <Error
        id="28-008"
        section={T1}
        phase="watchout"
        title={<>ลืม await: ได้ Promise ไม่ใช่คำตอบ</>}
        symptom={<>ช่อง <C>pingReply</C> เป็น <C>Promise</C> ไม่ใช่ <C>'pong'</C></>}
        cause={<>ไม่ <C>await</C> จึงไม่ได้ค่าที่รอ — ได้ <C>Promise</C></>}
        fix={<>ใส่ <C>await</C> หน้า <C>emitWithAck</C> เสมอ</>}
        visual={<AskWait mode="noawait" />}
      />

      <Steps
        id="28-009"
        section="Closing"
        title={<>ลงมือทำบท 28</>}
        items={[
          <>เปิด <C>lessons/28-emit-with-ack/client.ts</C></>,
          <>ใต้ 👉 ใน <C>add()</C> ลบ <C>todo(1)</C> แล้วทำข้อ 1</>,
          <><C>ping</C> กับ <C>server.ts</C> ให้มาแล้ว</>,
          <>รัน <C>pnpm chapter 28</C></>,
        ]}
      />

      <Output id="28-010" section="Closing" title={<>ก่อนทำ: ข้อ 1 ยังไม่ทำ</>} body={<>ผลรันจริงบน branch main</>} snippet="runMain" />

      <Output id="28-011" section="Closing" title={<>ทำเสร็จ: ผ่านทุกข้อ</>} body={<>ผลรันจริงบน branch solutions</>} snippet="runSolutions" />

      <Summary
        id="28-012"
        section="Closing"
        title={<>สรุป และบทถัดไป</>}
        items={[
          <><C>emitWithAck</C> ถามแล้วรอคำตอบ ต่างจาก <C>emit</C></>,
          <><C>await</C> ทำให้ได้ค่าที่ handler return</>,
          <>ลืม <C>await</C> = ได้ <C>Promise</C> ไม่ใช่คำตอบ</>,
          <>บท 29: รอ ack นานสุดกี่ ms</>,
        ]}
        visual={<AskWait />}
      />

      <Sources
        id="28-013"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://socket.io/docs/v4/client-api/">Socket.IO: Client API — socket.emitWithAck</A>,
          <A href="https://socket.io/docs/v4/emitting-events/">Socket.IO: Emitting events — Acknowledgements</A>,
        ]}
      />
    </Deck>
  );
}
