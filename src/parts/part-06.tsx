import { A, Anatomy, B, C, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { OnWire, Typed } from '../visuals/part-06';
import { listings, meta, outputs } from './part-06.data';

const T1 = 'JSON.stringify: object ต้องกลายเป็น string';
const T2 = 'JSON.parse: string กลับเป็น object';

export default function Part06() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover id="6-001" section="Opening" title={<>ข้อความในสายเป็นแค่ string</>} body={<>บท 05 เขียน echo server แล้ว · บทนี้ส่ง object ผ่านสายเดิม</>} />

      <Objectives
        id="6-002"
        section="Opening"
        title={<>จบบทนี้คุณจะ…</>}
        items={[
          <>บอกได้ว่าทำไม object ขึ้นสายตรง ๆ ไม่ได้</>,
          <>แปลงไป-กลับด้วย <C>JSON.stringify</C> และ <C>JSON.parse</C></>,
          <>อ่านฟิลด์ <C>type</C> ว่าข้อความเป็นชนิดไหน</>,
        ]}
      />

      <Topic id="6-003" section={T1} title={<>{T1}</>} body={<>สายรับได้แค่ string object จึงต้องแปลงก่อน</>} visual={<OnWire />} />

      <Explain
        id="6-004"
        section={T1}
        phase="know"
        title={<>object ขึ้นสายได้แค่เป็นข้อความ</>}
        body={<>ส่ง <C>{'{ type, text }'}</C> ตรง ๆ server ได้ <C>[object Object]</C> ฟิลด์หายหมด ต้องแปลงเป็น string ก่อน</>}
        visual={<OnWire focus="object" />}
      />

      <Anatomy
        id="6-005"
        section={T1}
        phase="parts"
        title={<>JSON.stringify: ห่อ object เป็น string</>}
        body={<>ได้ string ที่พาข้อมูลไปครบ ใช้ทุกครั้งก่อน <C>send</C></>}
        pieces={[{ text: 'JSON.stringify', n: 1 }, { text: '(' }, { text: 'object', n: 2 }, { text: ')' }]}
        items={[<>ตัวแปลงที่มากับ JavaScript</>, <>object ที่จะส่ง พร้อมฟิลด์ที่ต้องการ</>]}
      />

      <Example
        id="6-006"
        section={T1}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: sendChat</>}
        body={<>แปลง <C>{'{ type, text }'}</C> เป็น string ก่อนส่ง · บรรทัดที่พิมพ์คือ string ที่ server ได้รับ</>}
        snippet="example"
        lines={[[46, 47]]}
        highlight={[[47, 47]]}
      />

      <Topic id="6-007" section={T2} title={<>{T2}</>} body={<>ฝั่งรับได้ string มา ต้องแปลงกลับก่อนอ่านฟิลด์</>} visual={<Typed />} />

      <Explain
        id="6-008"
        section={T2}
        phase="know"
        title={<>ก้อนที่มาถึงเป็น string ไม่ใช่ object</>}
        body={<>ฟิลด์ <C>type</C> กับ <C>text</C> อยู่ในนั้น แต่หยิบมาใช้ไม่ได้จนกว่าจะแปลงกลับเป็น object</>}
        visual={<Typed focus="parse" />}
      />

      <Anatomy
        id="6-009"
        section={T2}
        phase="parts"
        title={<>JSON.parse(text): string กลับเป็น object</>}
        body={<>ได้ object ที่มีฟิลด์ครบเหมือนตอนส่ง</>}
        pieces={[{ text: 'JSON.parse', n: 1 }, { text: '(' }, { text: 'text', n: 2 }, { text: ')' }]}
        items={[<>คู่กับ JSON.stringify</>, <>string ที่ได้มา เช่น จาก event.data</>]}
      />

      <Explain
        id="6-010"
        section={T2}
        phase="parts"
        title={<>type บอกว่าข้อความนี้เป็นชนิดไหน</>}
        body={<><C>type: 'chat'</C> คือข้อความแชท · บทหลังมีหลายชนิด ชื่อ <B>event</B> ของ Socket.IO จะมาแทนฟิลด์นี้</>}
        visual={<Typed focus="type" />}
      />

      <Error
        id="6-011"
        section={T2}
        phase="watchout"
        title={<>parse ของที่ไม่ใช่ JSON จะ throw</>}
        symptom={<>ได้ <C>SyntaxError</C> แล้วข้อความไม่เข้า state</>}
        cause={<>string ในสายไม่จำเป็นต้องเป็น JSON</>}
        fix={<>ส่งด้วย <C>JSON.stringify</C> ทุกครั้ง</>}
        visual={<Typed focus="broken" />}
      />

      <Steps
        id="6-012"
        section="Closing"
        title={<>ลงมือทำบท 06</>}
        items={[
          <>เปิด <C>lessons/06-ws-json/client.ts</C></>,
          <>ใน <C>connect</C> ใต้ 👉 ลบ <C>todo(1)</C> แล้วเขียน</>,
          <><C>sendChat</C> ให้มาแล้ว</>,
          <>รัน <C>pnpm chapter 06</C></>,
          <><C>pnpm dev</C> แล้วเปิดหน้าบท 06</>,
        ]}
      />

      <Output id="6-013" section="Closing" title={<>ก่อนทำ: ข้อ 1 ยังไม่ทำ</>} body={<>ผลรันจริงบน branch main</>} snippet="runMain" />

      <Output id="6-014" section="Closing" title={<>ทำเสร็จ: ผ่านทุกข้อ</>} body={<>ผลรันจริงบน branch solutions</>} snippet="runSolutions" />

      <Summary
        id="6-015"
        section="Closing"
        title={<>สรุป และบทถัดไป</>}
        items={[
          <>ส่ง: <C>JSON.stringify</C> ก่อน <C>send</C></>,
          <>รับ: <C>JSON.parse</C> แล้วอ่านฟิลด์</>,
          <><C>type</C> บอกว่าข้อความนี้เป็นชนิดไหน</>,
          <>บท 07: ส่งหาทุกคนด้วยการวนลูปเอง</>,
        ]}
        visual={<OnWire focus="stringify" />}
      />

      <Sources
        id="6-016"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify">MDN: JSON.stringify()</A>,
          <A href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse">MDN: JSON.parse()</A>,
          <A href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON">MDN: JSON</A>,
        ]}
      />
    </Deck>
  );
}
