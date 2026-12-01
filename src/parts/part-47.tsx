import { A, Anatomy, C, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { QueryRows } from '../visuals/part-47';
import { listings, meta, outputs } from './part-47.data';

const topic = 'prisma.message.findMany';

export default function Part47() {
  return (
    <>
      <style>{`
        .rs-phone [data-slide="46-007"] .rs-row {
          display: flex;
        }
        .rs-phone [data-slide="46-007"] .rs-ln {
          flex: none;
        }
        .rs-phone [data-slide="46-007"] .rs-src {
          min-width: 0;
          white-space: pre-wrap;
          overflow-wrap: anywhere;
        }
      `}</style>
      <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
        <Cover id="47-001" section="Opening" title={<>{meta.title}</>} body={<>ประวัติของห้องขอทาง HTTP ธรรมดา ไม่ต้องใช้ socket</>} />

        <Objectives
          id="47-002"
          section="Opening"
          title={<>จบบทนี้คุณจะ…</>}
          items={[
            <>ชี้ได้ว่า <C>room</C> กับ <C>limit</C> เข้า handler ทางไหน</>,
            <>เรียก <C>findMany</C> พร้อม <C>where</C>, <C>orderBy</C>, <C>take</C> ได้</>,
          ]}
        />

        <Topic id="47-003" section={topic} title={<>{topic}</>} body={<>ประวัติของห้องคือหลายแถวในตาราง Message</>} visual={<QueryRows />} />

        <Explain
          id="47-004"
          section={topic}
          phase="know"
          title={<>findMany คัดแถวให้เหลือรายการสั้น ๆ</>}
          body={<>ตาราง Message เก็บทุกข้อความของทุกห้อง findMany เลือกแถวด้วย <C>where</C> เรียงด้วย <C>orderBy</C> ตัดด้วย <C>take</C> แล้วคืนเป็นรายการ</>}
          visual={<QueryRows mode="trace" />}
        />

        <Anatomy
          id="47-005"
          section={topic}
          phase="parts"
          title={<>findMany รับของสามอย่าง</>}
          pieces={[
            { text: 'prisma.message.findMany({ ' },
            { text: 'where', n: 1 },
            { text: ', ' },
            { text: 'orderBy', n: 2 },
            { text: ', ' },
            { text: 'take', n: 3 },
            { text: ' })' },
          ]}
          items={[
            <>เลือกแถวไหน — เฉพาะแถวของห้อง <C>room</C></>,
            <>เรียงอย่างไร — ใหม่สุดขึ้นก่อน</>,
            <>เอากี่แถว — ไม่ใส่คือทุกแถวของห้อง</>,
          ]}
        />

        <Anatomy
          id="47-006"
          section={topic}
          phase="parts"
          title={<>room กับ limit มาจากไหน</>}
          pieces={[
            { text: 'history(' },
            { text: "@Param('room')", n: 1 },
            { text: ' room, ' },
            { text: "@Query('limit')", n: 2 },
            { text: ' limit)' },
          ]}
          items={[
            <>path <C>/rooms/general/messages</C> → room = general</>,
            <>ส่ง <C>?limit=2</C> มา → limit = "2" (มาเป็น string)</>,
          ]}
          body={<>route นี้ให้มาแล้ว</>}
        />

        <Example
          id="47-007"
          section={topic}
          phase="example"
          title={<>ตัวอย่างที่ให้มา: count</>}
          body={<>คลาสเดียวกันมี route count ที่อ่านตาราง Message ด้วย where แบบเดียวกัน ต่างกันที่ count ตอบจำนวน findMany ตอบแถวเอง</>}
          snippet="example"
          lines={[[18, 21]]}
          highlight={[[20, 20]]}
        />

        <Error
          id="47-008"
          section={topic}
          phase="watchout"
          title={<>ลืม take: ได้ทุกแถวของห้อง</>}
          symptom={<>ขอ 2 แถว แต่ได้ทุกข้อความในห้อง</>}
          cause={<>findMany ไม่มี take จึงไม่จำกัดจำนวนแถว</>}
          fix={<>ใส่ take ทุกครั้ง ด้วยจำนวนจาก @Query</>}
          visual={<QueryRows mode="noTake" />}
        />

        <Steps
          id="47-009"
          section="Closing"
          title={<>ลงมือทำบท 47</>}
          items={[
            <>เปิด <C>lessons/47-chat-history-rest/server.ts</C></>,
            <>ใต้ 👉 ในเมธอด history ลบ <C>todo(1)</C> แล้วเขียนคำตอบ</>,
            <>รัน <C>pnpm chapter 47</C></>,
            <>route กับ <C>@Param</C>/<C>@Query</C> ให้มาแล้ว</>,
          ]}
        />

        <Output id="47-010" section="Closing" title={<>ก่อนทำ: ข้อ 1 ยังไม่ทำ</>} body={<>บน main ตัวอย่างผ่าน ข้อ 1 ถูกข้าม</>} snippet="runMain" />

        <Output id="47-011" section="Closing" title={<>ทำเสร็จ: ผ่านทั้งสองข้อ</>} body={<>บน solutions ผ่านทั้งตัวอย่างและข้อ 1</>} snippet="runSolutions" />

        <Summary
          id="47-012"
          section="Closing"
          title={<>สรุป และบทถัดไป</>}
          items={[
            <><C>findMany</C> คัดแถวด้วย <C>where</C>, <C>orderBy</C>, <C>take</C></>,
            <>ได้ array ของแถว NestJS ตอบกลับเป็น JSON</>,
            <>บท 48 เอาประวัติ REST มารวมกับข้อความสด</>,
          ]}
          visual={<QueryRows />}
        />

        <Sources
          id="47-013"
          section="Closing"
          title={<>แหล่งอ้างอิง</>}
          items={[
            <A href="https://www.prisma.io/docs/orm/fundamentals/reading-data">Prisma · Reading data (filter, sort, take)</A>,
            <A href="https://www.prisma.io/docs/orm/reference/prisma-client-reference#findmany">Prisma · findMany reference</A>,
            <A href="https://docs.nestjs.com/controllers">NestJS · Controllers</A>,
          ]}
        />
      </Deck>
    </>
  );
}
