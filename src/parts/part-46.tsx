import { A, Anatomy, B, C, Cover, Deck, Error, Example, Explain, Focus, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { MessageLedger } from '../visuals/part-46';
import { listings, meta, outputs } from './part-46.data';

const TOPIC = 'prisma.message.create';

export default function Part46() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="46-001"
        section="Opening"
        title={<>{meta.title}</>}
        body={<>ข้อความที่ส่งแล้วอยู่แค่ในห้อง รีเฟรชก็หาย บทนี้จดลงตารางก่อนส่ง</>}
      />

      <Objectives
        id="46-002"
        section="Opening"
        title={<>จบบทนี้คุณจะ…</>}
        items={[
          <>บอกได้ว่า <C>create</C> เก็บหนึ่งแถวลงตาราง <C>Message</C></>,
          <>เรียก <C>create</C> ด้วย <C>await</C> ก่อนส่ง <C>chat:message</C> เข้าห้อง</>,
        ]}
      />

      <Focus
        id="46-003"
        section="Opening"
        title={<>ตอนนี้ข้อความอยู่แค่ในห้อง</>}
        body={<>ส่งแล้วทุกคนเห็น แต่พอรีเฟรชก็หายหมด ไม่มีใครเก็บไว้</>}
        visual={<MessageLedger mode="lost" />}
      />

      <Topic id="46-004" section={TOPIC} title={<>{TOPIC}</>} body={<>เก็บข้อความลงตารางก่อน แล้วจึงส่งให้ทั้งห้อง</>} visual={<MessageLedger />} />

      <Explain
        id="46-005"
        section={TOPIC}
        phase="know"
        title={<>ข้อความหนึ่งอัน ไปสองที่</>}
        body={<>dao ส่ง <C>chat:send</C> ถึง server แล้ว server เขียนแถวลงตาราง <C>Message</C> ก่อนส่ง <C>chat:message</C> ให้ทุกคนในห้อง</>}
        visual={<MessageLedger mode="save" />}
      />

      <Anatomy
        id="46-006"
        section={TOPIC}
        phase="parts"
        title={<>create: เพิ่มแถวลงตาราง</>}
        pieces={[
          { text: 'await', n: 1 },
          { text: ' ' },
          { text: 'prisma.message.create', n: 2 },
          { text: '({ ' },
          { text: 'data', n: 3 },
          { text: ': { … } })' },
        ]}
        items={[
          <>รอให้เขียนเสร็จก่อน แล้วไปบรรทัดต่อไป</>,
          <>ตาราง <C>Message</C>: เพิ่มแถวใหม่หนึ่งแถว</>,
          <>ค่าของแถว: ข้อความ ผู้ส่ง ห้อง</>,
        ]}
      />

      <Example
        id="46-007"
        section={TOPIC}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: chat:count</>}
        body={<>นับแถวของห้องในตาราง <C>Message</C> พอลองนับห้องที่ยังว่าง จึงได้ 0</>}
        snippet="example"
        lines={[[26, 29]]}
        highlight={[[28, 28]]}
      />

      <Error
        id="46-008"
        section={TOPIC}
        phase="watchout"
        title={<>ลืม await ตอน create</>}
        symptom={<><C>chat:count</C> ที่ถามต่อมาอาจได้ 0</>}
        cause={<><C>create</C> ยังไม่เสร็จ แต่ <C>emit</C> ไปแล้ว</>}
        fix={<>รอด้วย <C>await</C> ให้เสร็จก่อน <C>emit</C></>}
        visual={<MessageLedger mode="early" />}
      />

      <Steps
        id="46-009"
        section="Closing"
        title={<>ลงมือทำบท 46</>}
        items={[
          <>เปิด <C>lessons/46-chat-save/server.ts</C></>,
          <>ข้อ 1 ใต้ 👉 ใน <C>onSend</C> ลบ <C>todo(1)</C> แล้วเขียน</>,
          <>รัน <C>pnpm chapter 46</C></>,
          <><C>PrismaService</C> กับตารางให้มาแล้ว</>,
        ]}
      />

      <Output
        id="46-010"
        section="Closing"
        title={<>ก่อนทำ: ข้อ 1 ยังไม่ทำ</>}
        body={<>ผลรันจริงบน branch main ตัวอย่างผ่าน ข้อ 1 ถูกข้าม</>}
        snippet="runMain"
      />

      <Output
        id="46-011"
        section="Closing"
        title={<>ทำเสร็จ: ข้อ 1 ผ่าน</>}
        body={<>ผลรันจริงบน branch solutions</>}
        snippet="runSolutions"
      />

      <Summary
        id="46-012"
        section="Closing"
        title={<>สรุป และบทถัดไป</>}
        items={[
          <><C>prisma.message.create</C> เพิ่มหนึ่งแถวลงตาราง <C>Message</C></>,
          <><B>await</B> ให้เขียนเสร็จก่อน แล้วจึง <C>emit</C> เข้าห้อง</>,
          <>บท 47: ขอประวัติของห้องกลับมาทาง REST</>,
        ]}
        visual={<MessageLedger mode="save" />}
      />

      <Sources
        id="46-013"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://www.prisma.io/docs/orm/prisma-client/queries/crud">Prisma · CRUD (create)</A>,
          <A href="https://www.prisma.io/docs/orm/prisma-client/queries/relation-queries">Prisma · Relation queries</A>,
          <A href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/await">MDN · await</A>,
        ]}
      />
    </Deck>
  );
}
