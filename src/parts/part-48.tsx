import { A, C, Cover, Deck, Error, Example, Explain, Flow, Sources, Summary } from '../components';
import { MergeList } from '../visuals/part-48';
import { listings, meta, outputs } from './part-48.data';

const T1 = 'ประวัติ + ข้อความสด';

export default function Part48() {
  return (
    <>
      <style>{`
        .rs-phone [data-slide="48-009"] .rs-row {
          display: flex;
        }
        .rs-phone [data-slide="48-009"] .rs-ln {
          flex: none;
        }
        .rs-phone [data-slide="48-009"] .rs-src {
          min-width: 0;
          white-space: pre-wrap;
          overflow-wrap: anywhere;
        }
      `}</style>
      <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="48-001"
        section="Opening"
        title={<>ประวัติรวมกับข้อความสด</>}
        body={<>จบบทนี้: เปิดห้องแชทแล้วเห็นทั้งประวัติเก่าและข้อความที่เพิ่งเข้ามาในรายการเดียว</>}
      />

      <Explain
        id="48-002"
        section="Opening"
        title={<>เปิดหน้าแชทแล้วเห็นแต่ข้อความใหม่</>}
        body={<>ข้อความเก่าที่อยู่ในฐานข้อมูลยังไม่ถูกขอมา เห็นเฉพาะข้อความที่เข้ามาระหว่างเปิดหน้า</>}
        visual={<MergeList step="live" />}
      />

      <Explain
        id="48-003"
        section={T1}
        phase="know"
        title={<>หนึ่งรายการ สองทางเข้า</>}
        body={<>ขอประวัติทาง REST ไปพร้อมกับฟัง <C>chat:message</C> ระหว่างรอ ข้อความใหม่อาจเข้ามาต่อท้ายก่อน</>}
        visual={<MergeList step="race" />}
      />

      <Explain
        id="48-004"
        section={T1}
        phase="know"
        title={<>ประวัติมาถึงก็ต่อไว้ข้างหน้า</>}
        body={<>ประวัติเป็นข้อความเก่า จึงอยู่ข้างหน้าข้อความสดที่มาก่อน</>}
        visual={<MergeList step="result" />}
      />

      <Explain
        id="48-005"
        section={T1}
        phase="parts"
        title={<>ต่อไป: 3 ส่วนของการรวม</>}
        body={<>3 สไลด์ต่อไป: ขอประวัติ กลับลำดับ แล้วรวมกับข้อความสดที่มีอยู่ตอนนั้น</>}
        visual={<MergeList step="numbered" />}
      />

      <Explain
        id="48-006"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 1 ขอประวัติของห้อง</>}
        body={<>route นี้ให้มาแล้วใน <C>server.ts</C> ของบท (แบบบท 47): <C>{'/lesson48/rooms/<room>/messages'}</C> ตอบเป็น array ของ <C>{'{ from, text }'}</C></>}
        visual={<MergeList step="result" highlight="rest" />}
      />

      <Explain
        id="48-007"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 2 กลับลำดับประวัติ</>}
        body={<>route นี้ตอบใหม่ไปเก่า แต่รายการแชทอ่านเก่าไปใหม่ ต้องกลับลำดับก่อนวางไว้หน้า</>}
        visual={<MergeList step="reverse" />}
      />

      <Explain
        id="48-008"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 3 รวมกับข้อความสดที่มีอยู่</>}
        body={<>ตอนประวัติมาถึง อ่าน <C>messages</C> จาก store ตอนนั้น ไม่ใช่ค่าก่อน <C>await</C> แล้ววางประวัติไว้หน้า ข้อความสดอยู่ต่อท้าย</>}
        visual={<MergeList step="merge" />}
      />

      <Example
        id="48-009"
        section={T1}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: ต่อข้อความสด</>}
        body={<>ตัวฟัง <C>chat:message</C> ใน <C>connect</C> ต่อข้อความลง <C>messages</C> โดยอ่าน state ตอนนั้น; รูปแบบนี้จะใช้ตอนรวมประวัติ</>}
        snippet="example"
        lines={[[29, 30]]}
        highlight={[[30, 30]]}
      />

      <Explain
        id="48-010"
        section={T1}
        phase="watchout"
        title={<>ต่อไป: 2 ข้อผิดพลาดตอนรวม</>}
        body={<>2 สไลด์ต่อไปอ่านตามลำดับ: อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={['อาการ', 'สาเหตุ', 'วิธีแก้']} />}
      />

      <Error
        id="48-011"
        section={T1}
        phase="watchout"
        title={<>ประวัติทับข้อความสด</>}
        symptom={<>ข้อความสดที่มาก่อนหายจากรายการ</>}
        cause={<>ใช้ประวัติแทน <C>messages</C> ทั้งก้อน</>}
        fix={<>รวมกับข้อความสดที่อยู่ใน store ตอนนั้น</>}
        visual={<MergeList step="result" wrong="replace" />}
      />

      <Error
        id="48-012"
        section={T1}
        phase="watchout"
        title={<>ประวัติขึ้นกลับด้าน</>}
        symptom={<>ข้อความใหม่ในประวัติขึ้นก่อนข้อความเก่า</>}
        cause={<>route นี้เรียงใหม่→เก่า แต่รายการอ่านเก่า→ใหม่</>}
        fix={<>กลับลำดับประวัติก่อนวางไว้หน้า</>}
        visual={<MergeList step="result" wrong="noReverse" />}
      />

      <Summary
        id="48-013"
        section="Closing"
        title={<>ทำได้แล้ว และบทถัดไป</>}
        items={[
          <>ขอประวัติทาง REST ไว้หน้าข้อความสด</>,
          <>กลับลำดับประวัติ ไม่ทับข้อความที่เข้ามา</>,
          <>บท 49: ใครอยู่ในห้อง</>,
          <>แบบฝึก: <C>lessons/48-chat-history-page</C></>,
        ]}
        visual={<MergeList step="result" />}
      />

      <Sources
        id="48-014"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch">MDN Web Docs: Using the Fetch API</A>,
          <A href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax">MDN Web Docs: Spread syntax (...)</A>,
          <A href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reverse">MDN Web Docs: Array.prototype.reverse()</A>,
          <A href="https://socket.io/docs/v4/listening-to-events/">Socket.IO Documentation: Listening to events</A>,
        ]}
      />
    </Deck>
    </>
  );
}
