import { A, Anatomy, B, C, Cover, Deck, Error, Example, Explain, Flow, Sources, Summary } from '../components';
import { MessageHistory } from '../visuals/part-47';
import { listings, meta, outputs } from './part-47.data';

const TOPIC = 'prisma.message.findMany';

export default function Part47() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="47-001"
        section="Opening"
        title={<>ขอประวัติทาง REST</>}
        body={<>จบบทนี้: ขอข้อความเก่าของห้องจากตาราง <C>Message</C> ด้วย <C>findMany</C> แล้วได้กลับมาเป็นรายการ</>}
      />

      <Explain
        id="47-002"
        section="Opening"
        title={<>บท 46 เก็บข้อความไว้แล้ว</>}
        body={<>ทุกข้อความที่ส่งในห้องถูกเขียนเป็นแถวในตาราง <C>Message</C> แต่ยังไม่มีทางอ่านกลับมา เปิดหน้าใหม่จึงยังว่าง</>}
        visual={<MessageHistory step="stored" />}
      />

      <Explain
        id="47-003"
        section={TOPIC}
        phase="know"
        title={<>findMany อ่านแถวของห้องที่ขอ</>}
        body={<>หน้าเว็บขอประวัติของห้อง <C>general</C> server เรียก <C>findMany</C> อ่านแถวของห้องนั้น แล้วตอบกลับมาเป็นรายการ</>}
        visual={<MessageHistory step="ask" />}
      />

      <Explain
        id="47-004"
        section={TOPIC}
        phase="parts"
        title={<>ต่อไป: รูปเต็ม แล้วทีละส่วน</>}
        body={<>5 สไลด์ต่อไป: รูปเต็มของ <C>findMany</C>, ค่าที่ route ให้มา, แล้ว <C>where</C>, <C>orderBy</C>, <C>take</C> ตามเลข 1–3 ในภาพ</>}
        visual={<MessageHistory step="numbered" />}
      />

      <Anatomy
        id="47-005"
        section={TOPIC}
        phase="parts"
        title={<>รูปเต็ม: findMany รับสามอย่าง</>}
        body={<><C>findMany</C> รับ object ที่ใส่ <C>where</C>, <C>orderBy</C>, <C>take</C> ได้ ไม่ใส่ก็ได้ แล้วคืน array ของแถว</>}
        pieces={[
          { text: 'prisma.message.findMany({ ' },
          { text: 'where', n: 1 },
          { text: ', ' },
          { text: 'orderBy', n: 2 },
          { text: ', ' },
          { text: 'take', n: 3 },
          { text: ' })' },
        ]}
        items={[<>เลือกแถวไหน</>, <>เรียงอย่างไร</>, <>เอากี่แถว</>]}
      />

      <Explain
        id="47-006"
        section={TOPIC}
        phase="parts"
        title={<>ให้มาแล้ว: room กับ limit มาจากที่ไหน</>}
        body={<><C>@Param</C> อ่านชื่อห้องจาก path; <C>@Query</C> อ่าน <C>limit</C> (จำนวนแถวที่ขอ) จาก <C>?limit=2</C> ทั้งคู่มาเป็น string และ <C>limit</C> อาจไม่มา</>}
        visual={<MessageHistory step="values" />}
      />

      <Explain
        id="47-007"
        section={TOPIC}
        phase="parts"
        title={<>ส่วนที่ 1 where: เลือกแถวของห้องนี้</>}
        body={<>แถวเก็บ <C>roomId</C> ไม่ใช่ชื่อห้อง <C>where</C> จึงกรองผ่าน <C>room</C> ของแถว; ไม่ใส่ <C>where</C> = ทุกห้อง</>}
        visual={<MessageHistory step="where" highlight="where" />}
      />

      <Explain
        id="47-008"
        section={TOPIC}
        phase="parts"
        title={<>ส่วนที่ 2 orderBy: เรียงก่อนตัด</>}
        body={<><C>orderBy</C> บอกลำดับของรายการที่ได้ ไม่ใส่ลำดับไม่แน่นอน <C>take</C> จึงอาจเก็บแถวเก่าไว้แทนของใหม่</>}
        visual={<MessageHistory step="orderBy" highlight="orderBy" />}
      />

      <Explain
        id="47-009"
        section={TOPIC}
        phase="parts"
        title={<>ส่วนที่ 3 take: เอากี่แถว</>}
        body={<><C>take</C> รับ number บอกจำนวนแถวสูงสุด ไม่ใส่คือทุกแถว; <C>limit</C> จาก <C>@Query</C> มาเป็น string และอาจไม่มา ต้องแปลงก่อน</>}
        visual={<MessageHistory step="take" highlight="take" />}
      />

      <Example
        id="47-010"
        section={TOPIC}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: count</>}
        body={<>route <C>count</C> ที่ให้มาแล้วในไฟล์ server.ts อ่านตาราง <C>Message</C> ด้วย <C>where</C> แบบเดียวกัน ต่างกันที่ <C>count</C> ตอบจำนวน <C>findMany</C> ตอบแถว</>}
        snippet="example"
        lines={[[17, 20]]}
        highlight={[[20, 20]]}
      />

      <Explain
        id="47-011"
        section={TOPIC}
        phase="watchout"
        title={<>ต่อไป: 3 ข้อผิดพลาดที่เจอบ่อย</>}
        body={<>3 สไลด์ต่อไป อ่านแต่ละข้อตามลำดับนี้: อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={['อาการ', 'สาเหตุ', 'วิธีแก้']} />}
      />

      <Error
        id="47-012"
        section={TOPIC}
        phase="watchout"
        title={<>ลืม where: ห้องอื่นปนมา</>}
        symptom={<>ขอของห้อง <C>general</C> แต่ได้ข้อความห้องอื่น</>}
        cause={<>ไม่มี <C>where</C> จึงคืนทุกแถว</>}
        fix={<>ใส่ <C>where</C> กรองด้วยชื่อห้อง</>}
        visual={<MessageHistory step="where" wrong="noWhere" />}
      />

      <Error
        id="47-013"
        section={TOPIC}
        phase="watchout"
        title={<>ลืม orderBy: ได้แถวเก่า</>}
        symptom={<>ขอ 2 อันล่าสุด แต่ไม่ได้ของใหม่</>}
        cause={<>ไม่มี <C>orderBy</C> ลำดับไม่แน่นอน <C>take</C> จึงอาจเก็บแถวเก่า</>}
        fix={<>ใส่ <C>orderBy</C> ให้ใหม่สุดก่อน</>}
        visual={<MessageHistory step="orderBy" wrong="noOrder" />}
      />

      <Error
        id="47-014"
        section={TOPIC}
        phase="watchout"
        title={<>ประวัตินิ่ง: ข้อความใหม่ไม่มา</>}
        symptom={<>เพื่อนส่งข้อความใหม่ รายการไม่เปลี่ยน</>}
        cause={<>REST ตอบภาพตอนที่ถาม จบ</>}
        fix={<>ถามใหม่ทุกครั้ง บท 48 รวมกับข้อความสด</>}
        visual={<MessageHistory step="ask" wrong="stale" />}
      />

      <Summary
        id="47-015"
        section="Closing"
        title={<>ทำได้แล้ว และบทถัดไป</>}
        items={[
          <><C>findMany</C> อ่านแถวด้วย <C>where</C>, <C>orderBy</C>, <C>take</C></>,
          <>ได้ array กลับมา Nest ตอบ JSON</>,
          <>บท 48: ประวัติรวมกับข้อความสด</>,
          <>แบบฝึก: <C>lessons/47-chat-history-rest</C></>,
        ]}
        visual={<MessageHistory step="ask" />}
      />

      <Sources
        id="47-016"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://www.prisma.io/docs/orm/v7/reference/prisma-client-reference#findmany">Prisma Documentation: Prisma Client API reference — findMany</A>,
          <A href="https://www.prisma.io/docs/orm/v7/prisma-client/queries/filtering-and-sorting">Prisma Documentation: Filtering and sorting</A>,
          <A href="https://www.prisma.io/docs/orm/v7/prisma-client/queries/relation-queries#filter-on--to-one-relations">Prisma Documentation: Relation queries — filter on to-one relations</A>,
          <A href="https://docs.nestjs.com/controllers">NestJS Documentation: Controllers</A>,
        ]}
      />
    </Deck>
  );
}
