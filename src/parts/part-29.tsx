import { A, Anatomy, B, C, Cover, Deck, Error, Example, Explain, Flow, Sources, Summary } from '../components';
import { Deadline } from '../visuals/part-29';
import { listings, meta, outputs } from './part-29.data';

const T1 = 'timeout: รอ ack ได้ไม่เกินกี่ ms';

export default function Part29() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="29-001"
        section="Opening"
        title={<>รอ ack ได้ไม่เกินกี่ ms</>}
        body={<>จบบทนี้: ตั้งเส้นตายให้การรอ ack และรับมือเมื่อคำตอบมาไม่ทัน</>}
      />

      <Explain
        id="29-002"
        section="Opening"
        title={<>ตอนนี้คุณรอ ack ไม่มีเส้นตาย</>}
        body={<><C>emitWithAck</C> จากบท 28 ส่ง <C>ping</C> แล้วรอ <C>pong</C> กลับมา ไม่ว่าคำตอบจะมาช้าแค่ไหน</>}
        visual={<Deadline step="known" />}
      />

      <Explain
        id="29-003"
        section={T1}
        phase="know"
        title={<>การรอมีเส้นตายได้</>}
        body={<>เหมือนโทรไปถามแล้วรอคำตอบ: ตั้งไว้ว่ารอไม่เกิน 1000 ms ถ้า ack มาก่อนก็ได้ค่า เรียกว่า <B>timeout</B></>}
        visual={<Deadline step="limit" />}
      />

      <Explain
        id="29-004"
        section={T1}
        phase="know"
        title={<>เลยเส้นตาย: reject และคำตอบที่ถูกทิ้ง</>}
        body={<>ack มาทันได้ค่า; เลยเวลา <B>reject</B> ด้วย <C>Error</C> และคำตอบที่มาทีหลังถูกทิ้ง — server ยังทำต่อ</>}
        visual={<Deadline step="late" />}
      />

      <Explain
        id="29-005"
        section={T1}
        phase="parts"
        title={<>ต่อไป: 3 ส่วนของ timeout</>}
        body={<>3 สไลด์ต่อไปดูทีละส่วน: คำสั่ง <C>timeout(ms)</C>, ตัวเลข <C>ms</C> และ <C>ackTimeout</C> ที่ตั้งให้ทั้ง socket</>}
        visual={<Flow steps={['timeout(ms)', 'ms', 'ackTimeout']} />}
      />

      <Anatomy
        id="29-006"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 1 socket.timeout(ms): เส้นตายของการถามครั้งนี้</>}
        pieces={[
          { text: 'socket.timeout(' },
          { text: 'ms', n: 1 },
          { text: ').emitWithAck(' },
          { text: "'event', data", n: 2 },
          { text: ')' },
        ]}
        items={[
          <>เวลารอ ack ของการถามครั้งนี้ (ms)</>,
          <>คำถามที่รอคำตอบ; <C>emit</C> ธรรมดาไม่ถูกจำกัด</>,
        ]}
      />

      <Explain
        id="29-007"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 2 ms: เวลารอคิดเป็นมิลลิวินาที</>}
        body={<><C>ms</C> คือมิลลิวินาที: 1000 ms = 1 วินาที ตัวเลขนี้คือเส้นตายที่การถามครั้งนี้จะรอ ack</>}
        visual={<Deadline step="limit" highlight="ms" />}
      />

      <Anatomy
        id="29-008"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 3 ackTimeout: เส้นตายเริ่มต้นของ socket นี้</>}
        pieces={[
          { text: 'io(' },
          { text: 'url', n: 1 },
          { text: ', { ackTimeout: ' },
          { text: 'ms', n: 2 },
          { text: ' })' },
        ]}
        items={[
          <>ที่อยู่ของ server</>,
          <>เวลารอ ack เริ่มต้นของทุก <C>emitWithAck</C> ของ socket นี้</>,
        ]}
        body={<><C>timeout(ms)</C> รายครั้งชนะค่านี้</>}
      />

      <Example
        id="29-009"
        section={T1}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: ping รอไม่เกิน 1 วินาที</>}
        body={<>ใน zustand store ของ <C>client.ts</C> เก็บคำตอบลง <C>pingReply</C> ด้วย <C>timeout(1000)</C> + <C>try/catch</C> — ผลรันจริงได้ <C>pong</C></>}
        snippet="example"
        lines={[[34, 40]]}
      />

      <Explain
        id="29-010"
        section={T1}
        phase="watchout"
        title={<>ต่อไป: 2 ข้อผิดพลาดของ timeout</>}
        body={<>2 สไลด์ต่อไปอ่านตามลำดับ <B>อาการ</B> → <B>สาเหตุ</B> → <B>วิธีแก้</B></>}
        visual={<Flow steps={['อาการ', 'สาเหตุ', 'วิธีแก้']} />}
      />

      <Error
        id="29-011"
        section={T1}
        phase="watchout"
        title={<>ไม่มี try/catch: error ไปที่ console</>}
        symptom={<><C>pingReply</C> ยังเป็น <C>'-'</C> และ console ขึ้น <C>Uncaught</C></>}
        cause={<><C>emitWithAck</C> reject: <C>operation has timed out</C></>}
        fix={<>ครอบ <C>await</C> ด้วย <C>try/catch</C></>}
        visual={<Deadline step="late" wrong="uncaught" />}
      />

      <Error
        id="29-012"
        section={T1}
        phase="watchout"
        title={<>timeout สั้นกว่างาน: server ตอบแต่คำตอบถูกทิ้ง</>}
        symptom={<><C>pingReply</C> ได้ <C>Error</C> ทั้งที่ server ตอบ</>}
        cause={<><C>ms</C> สั้นกว่าเวลาที่ server ใช้ทำงาน</>}
        fix={<>ดูเวลางานจริงจาก <C>log</C> แล้วตั้ง <C>ms</C> เผื่อ</>}
        visual={<Deadline step="late" wrong="tooShort" />}
      />

      <Summary
        id="29-013"
        section="Closing"
        title={<>ทำได้แล้ว และบทถัดไป</>}
        items={[
          <><C>timeout(ms)</C>/<C>ackTimeout</C> จำกัดเวลารอ ack; หมดเวลา = <C>Promise</C> reject</>,
          <>บท 30: DTO: กฎของข้อมูลเขียนด้วย zod schema</>,
          <>แบบฝึก: <C>lessons/29-ack-timeout</C></>,
        ]}
        visual={<Deadline step="limit" />}
      />

      <Sources
        id="29-014"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://socket.io/docs/v4/emitting-events/#with-timeout">Socket.IO Documentation: Emitting events — With timeout</A>,
          <A href="https://socket.io/docs/v4/client-api/#sockettimeoutvalue">Socket.IO Documentation: Client API — socket.timeout(value)</A>,
          <A href="https://socket.io/docs/v4/client-options/#acktimeout">Socket.IO Documentation: Client options — ackTimeout</A>,
        ]}
      />
    </Deck>
  );
}
