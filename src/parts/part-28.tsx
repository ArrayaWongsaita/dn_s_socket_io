import { A, Anatomy, B, C, Compare, Cover, Deck, Error, Example, Explain, Flow, Sources, Summary } from '../components';
import { AckAsk } from '../visuals/part-28';
import { listings, meta, outputs } from './part-28.data';

const T1 = 'emitWithAck: ถามแล้วรอคำตอบ';

export default function Part28() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="28-001"
        section="Opening"
        title={<>client ถามแล้วรอคำตอบ</>}
        body={<>จบบทนี้: ถาม server ด้วย <C>emitWithAck</C> แล้วได้ค่าที่ handler <C>return</C> เป็นคำตอบของบรรทัดนั้น</>}
      />

      <Explain
        id="28-002"
        section="Opening"
        title={<>ตอบแล้ว แต่ client ยังไม่ได้คำตอบ</>}
        body={<><C>emit</C> ส่งแล้วไปต่อ (บท 23) · <C>on</C> ฟัง event (บท 26) · แต่ค่าที่ handler <C>return</C> (บท 27) ยังไม่เคยได้มาในโค้ดที่เราเขียนเอง</>}
        visual={<AckAsk step="have" />}
      />

      <Explain
        id="28-003"
        section={T1}
        phase="know"
        title={<>ถามแล้วได้คำตอบเป็นค่า</>}
        body={<><C>emitWithAck</C> ส่ง event แล้วรอ: <C>await</C> ได้ค่าที่ handler <C>return</C> คำตอบ (ack) พกเลขที่ของคำถามกลับมา จึงไม่สลับกัน แม้ถามค้างหลายคำถาม</>}
        visual={<AckAsk step="ask" />}
      />

      <Explain
        id="28-004"
        section={T1}
        phase="know"
        title={<>ระหว่างรอ: ไม่มี error รอไปเรื่อย ๆ</>}
        body={<><C>await</C> หยุดรอตรงนั้น ถ้าไม่มีใครตอบก็รอต่อ ไม่มี error ในตัว (บท 29 จะใส่เวลาจำกัด)</>}
        visual={<AckAsk step="ask" waiting />}
      />

      <Explain
        id="28-005"
        section={T1}
        phase="parts"
        title={<>ต่อไป: 2 ส่วนของ <C>emitWithAck</C></>}
        body={<>2 สไลด์ต่อไป: รูปแบบที่เขียน แล้วค่าที่ได้ ตามเลขในภาพ</>}
        visual={<AckAsk step="numbered" />}
      />

      <Anatomy
        id="28-006"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 1 รูปแบบ: <C>await</C> หน้าคำสั่ง</>}
        body={<>Socket.IO ใส่เลขที่ให้เอง</>}
        pieces={[
          { text: 'await', n: 1 },
          { text: ' ' },
          { text: 'socket.emitWithAck', n: 2 },
          { text: "('event', …args)", n: 3 },
        ]}
        items={[
          <>รอจนคำตอบมาถึง</>,
          <>ส่ง event แล้วคืน <B>Promise</B> ของคำตอบ</>,
          <>ชื่อ event กับ data กติกาเดิมของ <C>emit</C> (บท 23)</>,
        ]}
      />

      <Explain
        id="28-007"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 2 ค่าที่ได้: ค่าที่ handler <C>return</C></>}
        body={<><C>await</C> คลี่ <B>Promise</B> ให้เป็นค่าที่ handler <C>return</C>; handler ที่ไม่ <C>return</C> ก็ไม่มีการตอบกลับ (บท 27)</>}
        visual={<AckAsk step="ask" highlight="value" />}
      />

      <Compare
        id="28-008"
        section={T1}
        phase="parts"
        title={<>emit กับ emitWithAck</>}
        left={<><C>emit</C> (บท 23)<br />ส่งแล้ว<br />ไปต่อ</>}
        right={<><C>emitWithAck</C><br />ส่งแล้ว<br />รอคำตอบ</>}
        takeaway={<>คำตอบไปที่ Promise ไม่ใช่ event ให้ <C>on</C> ฟัง</>}
        visual={<AckAsk step="ask" />}
      />

      <Example
        id="28-009"
        section={T1}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: ping ได้ pong</>}
        body={<>ใน client.ts: ถาม <C>ping</C> แล้วเก็บคำตอบลง <C>pingReply</C> ผลรันจริงบรรทัดล่าง</>}
        snippet="example"
        lines={[[27, 28]]}
        highlight={[[28, 28]]}
      />

      <Explain
        id="28-010"
        section={T1}
        phase="watchout"
        title={<>ต่อไป: 2 ข้อผิดพลาดที่เงียบ</>}
        body={<>2 สไลด์ต่อไปไม่มี error ขึ้น: ได้ <B>Promise</B> หรือไม่มีใครตอบ อ่านทีละข้อ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={['อาการ', 'สาเหตุ', 'วิธีแก้']} />}
      />

      <Error
        id="28-011"
        section={T1}
        phase="watchout"
        title={<>ลืม await: ได้ Promise ไม่ใช่คำตอบ</>}
        symptom={<><C>pingReply</C> เป็น <B>Promise</B> ไม่ใช่ <C>{'\'pong\''}</C></>}
        cause={<>ไม่ <C>await</C> จึงเก็บ Promise ที่ยังไม่คลี่</>}
        fix={<><C>await</C> หน้า <C>emitWithAck</C></>}
        visual={<AckAsk step="ask" wrong="noawait" />}
      />

      <Error
        id="28-012"
        section={T1}
        phase="watchout"
        title={<>ชื่อ event ที่ไม่มีใครรับ</>}
        symptom={<><C>pingReply</C> ยังเป็น <C>{'-'}</C> และไม่มี error</>}
        cause={<>ไม่มี <C>@SubscribeMessage</C> ชื่อนั้น server จึงไม่เรียกอะไรเลย</>}
        fix={<>ใช้ชื่อให้ตรงกับ decorator</>}
        visual={<AckAsk step="ask" wrong="noname" />}
      />

      <Summary
        id="28-013"
        section="Closing"
        title={<>ทำได้แล้ว</>}
        items={[
          <><C>emitWithAck</C> ถามแล้วรอคำตอบ</>,
          <><C>await</C> ได้ค่าที่ handler <C>return</C></>,
          <>คำตอบกลับมาที่คำถามเดิม (เลขที่)</>,
        ]}
        visual={<AckAsk step="ask" />}
      />

      <Summary
        id="28-014"
        section="Closing"
        title={<>บทถัดไป และแบบฝึก</>}
        items={[
          <>ลืม <C>await</C> = ได้ <B>Promise</B> ไม่ใช่คำตอบ</>,
          <>บท 29: รอ ack ได้ไม่เกินกี่ ms</>,
          <>แบบฝึก: <C>lessons/28-emit-with-ack</C></>,
        ]}
        visual={<AckAsk step="ask" waiting />}
      />

      <Sources
        id="28-015"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://socket.io/docs/v4/emitting-events/">Socket.IO Documentation: Emitting events</A>,
          <A href="https://socket.io/docs/v4/client-api/">Socket.IO Documentation: Client API (socket.emitWithAck)</A>,
          <A href="https://socket.io/docs/v4/socket-io-protocol/">Socket.IO Documentation: The Socket.IO protocol</A>,
          <A href="https://docs.nestjs.com/websockets/gateways">NestJS Documentation: Gateways</A>,
        ]}
      />
    </Deck>
  );
}
