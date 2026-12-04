import { A, Anatomy, B, C, Cover, Deck, Error, Example, Explain, Flow, Sources, Summary } from '../components';
import { AskReply } from '../visuals/part-27';
import { listings, meta, outputs } from './part-27.data';

const T1 = 'ack: คำตอบของคำถามนั้น';

export default function Part27() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="27-001"
        section="Opening"
        title={<>ack: server ตอบด้วย return</>}
        body={<>จบบทนี้: ตอบคำถามของ client ด้วย <C>return</C> — คำตอบของคำถามนั้นเรียกว่า <B>ack</B> — และบอกได้ว่าคำตอบนั้นไปถึงใคร</>}
      />

      <Explain
        id="27-002"
        section="Opening"
        title={<>ที่ผ่านมา ตอบด้วย event ใหม่</>}
        body={<>server ตอบด้วย <C>client.emit</C> ตั้งชื่อ event ใหม่ แล้ว client ต้องมี <C>on</C> ชื่อนั้นรอ — คำตอบจึงไม่ผูกกับคำถาม</>}
        visual={<AskReply step="known" />}
      />

      <Explain
        id="27-003"
        section={T1}
        phase="know"
        title={<>คำถามหนึ่งคำถาม มีคำตอบของมัน</>}
        body={<>เหมือนถามที่เคาน์เตอร์: แท็บถามเลขสองเท่าของ 4 — handler ตอบ 8 กลับมาที่แท็บที่ถาม เรียกว่า <B>ack</B> — แต่สายยังเปิดอยู่</>}
        visual={<AskReply step="trace" />}
      />

      <Explain
        id="27-004"
        section={T1}
        phase="parts"
        title={<>ต่อไป: 3 ส่วนของ ack</>}
        body={<>3 สไลด์ต่อไปดูทีละส่วนตามเลขในภาพ: คำถาม, ค่าที่ <C>return</C>, คนที่ได้คำตอบ</>}
        visual={<AskReply step="numbered" />}
      />

      <Explain
        id="27-005"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 1 คำถาม: ชื่อ event + ข้อมูล</>}
        body={<>ack ไม่มีชื่อของตัวเอง: ชื่อ event กับข้อมูลที่ client ส่งมา คือคำถามที่ handler ตอบ — ไม่ต้องตั้งชื่อใหม่</>}
        visual={<AskReply step="trace" highlight="question" />}
      />

      <Anatomy
        id="27-006"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 2 return: ค่าที่ตอบ</>}
        pieces={[
          { text: 'return', n: 1 },
          { text: ' ' },
          { text: 'value;', n: 2 },
        ]}
        items={[
          <><C>return</C> = ส่งค่ากลับเป็นคำตอบ</>,
          <><C>value</C> = ค่าที่ตอบ; Nest ส่งถึง client ที่ถาม</>,
        ]}
        notice={<><C>0/false</C> ก็เป็นคำตอบ; ไม่ <C>return/null/undefined</C> = ไม่มี</>}
      />

      <Explain
        id="27-007"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 3 คนที่ได้: คนที่ถาม</>}
        body={<>ack กลับไปที่ <C>socket</C> ที่ถามเท่านั้น แท็บอื่นไม่ได้เห็น — ไม่ต้องมีใคร <C>on</C> รอ</>}
        visual={<AskReply step="trace" highlight="answer" />}
      />

      <Example
        id="27-008"
        section={T1}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: math:double</>}
        body={<>client ที่ให้มา ถาม <C>math:double</C> ด้วย 4 — handler <C>return n * 2</C> จึงได้ 8 กลับไปที่คำถามเดิม</>}
        notice={<>client ให้มาแล้ว — บท 28 สอนฝั่ง client</>}
        snippet="example"
        lines={[[14, 17]]}
        highlight={[[16, 16]]}
      />

      <Explain
        id="27-009"
        section={T1}
        phase="watchout"
        title={<>ต่อไป: 2 ข้อที่คำตอบไม่ถึง</>}
        body={<>2 สไลด์ต่อไป: ทั้งคู่ client ไม่ได้ <B>ack</B> แต่ server ไม่ error — อ่านตามลำดับ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={['อาการ', 'สาเหตุ', 'วิธีแก้']} />}
      />

      <Error
        id="27-010"
        section={T1}
        phase="watchout"
        title={<>ลืม return: client รอเก้อ</>}
        symptom={<>ถามแล้วเงียบ ไม่มี <C>ack</C> กลับมา</>}
        cause={<>handler ไม่มี <C>return</C> — Nest จึงไม่มีค่าส่งกลับ</>}
        fix={<>เขียน <C>return</C> ค่าที่จะตอบ</>}
        visual={<AskReply step="trace" wrong="noreturn" />}
      />

      <Error
        id="27-011"
        section={T1}
        phase="watchout"
        title={<>ตอบด้วย client.emit: ไม่ใช่ ack</>}
        symptom={<>client ได้ event ใหม่ แต่คำตอบยังไม่มา</>}
        cause={<><C>client.emit</C> ตั้งชื่อใหม่ ไม่ใช่ค่าที่ <C>return</C></>}
        fix={<>ตอบด้วย <C>return</C> ไม่ใช่ <C>client.emit</C></>}
        visual={<AskReply step="event" wrong="emit" />}
      />

      <Summary
        id="27-012"
        section="Closing"
        title={<>ทำได้แล้ว และบทถัดไป</>}
        items={[
          <>ack = คำตอบของคำถามนั้น บนสายที่เปิดอยู่</>,
          <><C>return</C> ค่าที่ตอบ ได้คำตอบนั้นที่คนถาม</>,
          <>บท 28: client ถามแล้วรอคำตอบ</>,
          <>แบบฝึก: <C>lessons/27-ack-return</C></>,
        ]}
        visual={<AskReply step="trace" />}
      />

      <Sources
        id="27-013"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://socket.io/docs/v4/emitting-events/#acknowledgements">Socket.IO Documentation: Emitting events — Acknowledgements</A>,
          <A href="https://docs.nestjs.com/websockets/gateways">NestJS Documentation: Gateways</A>,
        ]}
      />
    </Deck>
  );
}
