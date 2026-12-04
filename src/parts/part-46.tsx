import { A, Anatomy, C, Cover, Deck, Error, Example, Explain, Flow, Sources, Summary } from '../components';
import { MessageLedger } from '../visuals/part-46';
import { listings, meta, outputs } from './part-46.data';

const T = 'prisma.message.create: บันทึกข้อความลงตาราง';

export default function Part46() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="46-001"
        section="Opening"
        title={<>บันทึกข้อความลงฐานข้อมูล</>}
        body={<>จบบทนี้: ให้ server เขียนข้อความลงตาราง <C>Message</C> ก่อนส่งเข้าห้อง แล้วข้อความยังอยู่ในตารางหลังรีเฟรช</>}
      />

      <Explain
        id="46-002"
        section="Opening"
        title={<>ตอนนี้ข้อความอยู่แค่ในห้อง</>}
        body={<>ส่งแล้วทุกแท็บเห็น แต่รีเฟรชแล้วห้องว่าง เพราะข้อความอยู่แค่ event ที่วิ่งผ่านไป ไม่มีใครเก็บ</>}
        visual={<MessageLedger step="lost" />}
      />

      <Explain
        id="46-003"
        section={T}
        phase="know"
        title={<>ข้อความหนึ่งอัน ไปสองที่</>}
        body={<>แท็บ A ส่ง <C>chat:send</C> ถึง server; server เขียนหนึ่งแถวลงตาราง <C>Message</C> ด้วย <C>create</C> ก่อน แล้วจึงส่ง <C>chat:message</C> ให้ทั้งห้อง</>}
        visual={<MessageLedger step="save" />}
      />

      <Explain
        id="46-004"
        section={T}
        phase="know"
        title={<>สมุดอยู่ต่อ หลังวางสาย</>}
        body={<>รีเฟรชแล้วห้องว่าง แต่แถวในตารางยังอยู่; การอ่านตารางเป็นอีกคำขอหนึ่ง ไม่ได้มาจากสายที่เปิดค้าง</>}
        visual={<MessageLedger step="kept" />}
      />

      <Explain
        id="46-005"
        section={T}
        phase="parts"
        title={<>ต่อไป: 6 ส่วนของ create</>}
        body={<>6 สไลด์ต่อไปดูทีละส่วนตามเลขในภาพ: ตาราง, <C>create</C>, <C>data.text</C>, ความสัมพันธ์ <C>user</C>/<C>room</C>, การเชื่อม/สร้าง และ <C>await</C></>}
        visual={<MessageLedger step="numbered" />}
      />

      <Explain
        id="46-006"
        section={T}
        phase="parts"
        title={<>ส่วนที่ 1 <C>this.prisma.message</C>: ตารางที่จะเขียน</>}
        body={<><C>this.prisma</C> คือ client Prisma ที่ให้มาและต่อฐานข้อมูล Postgres ไว้แล้ว; <C>.message</C> คือตาราง <C>Message</C> ที่จะเพิ่มแถว</>}
        visual={<MessageLedger step="save" highlight="table" />}
      />

      <Anatomy
        id="46-007"
        section={T}
        phase="parts"
        title={<>ส่วนที่ 2 <C>create</C>: เพิ่มหนึ่งแถว</>}
        body={<>เรียกหนึ่งครั้งได้หนึ่งแถว และคืนแถวที่เพิ่งเขียน</>}
        pieces={[
          { text: 'this.prisma.message' },
          { text: '.create', n: 1 },
          { text: '({ data: { … } })', n: 2 },
        ]}
        items={[
          <><C>create</C> = เพิ่มแถวใหม่หนึ่งแถว</>,
          <>วงเล็บคือ <C>data</C>: บอกค่าที่จะเขียน</>,
        ]}
      />

      <Anatomy
        id="46-008"
        section={T}
        phase="parts"
        title={<>ส่วนที่ 3 <C>data.text</C>: ข้อความที่พิมพ์</>}
        body={<>แถวใหม่ต้องมี <C>text</C>; <C>data</C> ยังมี <C>user</C>/<C>room</C> อีก 2 ช่อง</>}
        pieces={[
          { text: 'this.prisma.message.create({ ' },
          { text: 'data', n: 1 },
          { text: ': { ' },
          { text: 'text', n: 2 },
          { text: ': … } })' },
        ]}
        items={[
          <><C>data</C> = ค่าของแถวใหม่</>,
          <><C>text</C> = ข้อความที่ผู้ใช้พิมพ์ (<C>body.text</C>)</>,
        ]}
      />

      <Anatomy
        id="46-009"
        section={T}
        phase="parts"
        title={<>ส่วนที่ 4 <C>user</C> / <C>room</C>: ชี้ไปที่แถว ไม่ใช่ชื่อ</>}
        body={<>แถว <C>Message</C> เก็บ <C>userId</C>/<C>roomId</C> ที่ชี้ไปยังแถวของ <C>User</C>/<C>Room</C></>}
        pieces={[
          { text: 'user: { … }, ', n: 1 },
          { text: 'room: { … }', n: 2 },
        ]}
        items={[
          <><C>user</C> = แถวของคนที่ส่ง</>,
          <><C>room</C> = แถวของห้องที่ส่งไป</>,
        ]}
      />

      <Anatomy
        id="46-010"
        section={T}
        phase="parts"
        title={<>ส่วนที่ 5 <C>user</C> / <C>room</C>: เชื่อมหรือสร้าง</>}
        body={<>ชื่อที่มีอยู่แล้วเชื่อม; ชื่อใหม่สร้างไปพร้อมแถว; Prisma เติม <C>userId</C>/<C>roomId</C> ให้</>}
        pieces={[
          { text: 'user: { … }, ', n: 1 },
          { text: 'room: { … }', n: 2 },
        ]}
        items={[
          <><C>user</C> = คนที่ส่ง</>,
          <><C>room</C> = ห้องที่ส่งไป</>,
        ]}
      />

      <Explain
        id="46-011"
        section={T}
        phase="parts"
        title={<>ส่วนที่ 6 <C>await</C>: รอให้เขียนเสร็จก่อน</>}
        body={<><C>create</C> ใช้เวลากับฐานข้อมูล; <C>await</C> หยุดรอจนแถวถูกเขียนจริง แล้วจึงไป <C>emit chat:message</C></>}
        visual={<MessageLedger step="waiting" highlight="create" />}
      />

      <Example
        id="46-012"
        section={T}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: chat:count</>}
        body={<>client ส่ง <C>chat:count</C> มาถาม; server นับแถวของห้องในตาราง <C>Message</C>; ห้องที่ยังว่างจึงได้ 0</>}
        snippet="example"
        lines={[[26, 29]]}
        highlight={[[28, 28]]}
      />

      <Explain
        id="46-013"
        section={T}
        phase="watchout"
        title={<>ต่อไป: 2 ข้อผิดพลาดตอนบันทึก</>}
        body={<>2 สไลด์ต่อไป: ลืม <C>await</C> กับการขาด <C>user</C>/<C>room</C>; อ่านตามลำดับ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={['อาการ', 'สาเหตุ', 'วิธีแก้']} />}
      />

      <Error
        id="46-014"
        section={T}
        phase="watchout"
        title={<>ลืม <C>await</C>: ส่งก่อนบันทึกเสร็จ</>}
        symptom={<>ข้อความถึงห้องแล้ว แต่ <C>chat:count</C> อาจยังได้ 0</>}
        cause={<><C>create</C> ยังไม่เสร็จ แต่ <C>emit</C> ไปแล้ว</>}
        fix={<>รอด้วย <C>await</C> ให้ <C>create</C> เสร็จก่อน แล้วจึง <C>emit</C></>}
        visual={<MessageLedger wrong="early" />}
      />

      <Error
        id="46-015"
        section={T}
        phase="watchout"
        title={<>แถวขาด <C>user</C> หรือ <C>room</C></>}
        symptom={<><C>create</C> error และข้อความไม่ถึงห้อง</>}
        cause={<><C>data</C> มีแต่ <C>text</C>; ขาด <C>user</C>/<C>room</C> ที่เติม <C>userId</C>/<C>roomId</C></>}
        fix={<>ใส่ <C>user</C> กับ <C>room</C> ใน <C>data</C> ให้ครบ</>}
        visual={<MessageLedger wrong="partial" />}
      />

      <Summary
        id="46-016"
        section="Closing"
        title={<>ทำได้แล้ว และบทถัดไป</>}
        items={[
          <><C>prisma.message.create</C> + <C>data</C> (<C>text</C>, <C>user</C>, <C>room</C>) เขียนหนึ่งแถว</>,
          <><C>await</C> ก่อน <C>emit</C></>,
          <>บท 47: ขอประวัติทาง REST</>,
          <>แบบฝึก: <C>lessons/46-chat-save</C></>,
        ]}
        visual={<MessageLedger step="kept" />}
      />

      <Sources
        id="46-017"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://www.prisma.io/docs/orm/v7/prisma-client/queries/crud">Prisma Documentation: CRUD</A>,
          <A href="https://www.prisma.io/docs/orm/v7/prisma-client/queries/relation-queries">Prisma Documentation: Relation queries (nested writes)</A>,
          <A href="https://www.prisma.io/docs/orm/v7/reference/prisma-client-reference">Prisma Documentation: Prisma Client API reference (create)</A>,
        ]}
      />
    </Deck>
  );
}
