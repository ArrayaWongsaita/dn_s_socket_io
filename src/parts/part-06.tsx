import { A, Anatomy, B, C, Cover, Deck, Error, Example, Explain, Flow, Sources, Summary } from '../components';
import { Wire } from '../visuals/part-06';
import { listings, meta, outputs } from './part-06.data';

const T1 = 'ข้อความบนสาย: JSON';

export default function Part06() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="6-001"
        section="Opening"
        title={<>ข้อความในสายเป็นแค่ string</>}
        body={<>จบบทนี้: ส่ง object ผ่านสาย และแปลงกลับมาอ่านฟิลด์ได้</>}
      />

      <Explain
        id="6-002"
        section="Opening"
        title={<>ตอนนี้คุณส่งได้แต่ string</>}
        body={<>บท 05: server ตอบ string เดิมกลับมา หน้าจอแสดงข้อความได้ แต่ยังส่ง object ให้ถึงอีกฝั่งไม่ได้</>}
        visual={<Wire step="echo" />}
      />

      <Explain
        id="6-003"
        section={T1}
        phase="know"
        title={<>object ขึ้นสายตรง ๆ ไม่ได้</>}
        body={<>เหมือนสายที่พูดได้แต่คำ: ส่ง object ไปทั้งก้อน server ได้ <C>[object Object]</C> ฟิลด์หายหมด เพราะ <C>send</C> แปลง object เป็น string ให้</>}
        visual={<Wire step="raw" />}
      />

      <Explain
        id="6-004"
        section={T1}
        phase="know"
        title={<>ข้อมูลเดียวกัน เขียนเป็นข้อความได้</>}
        body={<>หน้าตาเหมือน object แต่ใส่เครื่องหมายคำพูด เรียกว่า <B>JSON</B>; ต่างจากการเล่าทางโทรศัพท์: ปลายทางได้ค่าเดิมเป๊ะ</>}
        visual={<Wire step="json" />}
      />

      <Explain
        id="6-005"
        section={T1}
        phase="parts"
        title={<>ต่อไป: 3 ส่วนของการคุยกันด้วย JSON</>}
        body={<>3 สไลด์ต่อไป: <C>stringify</C> ตอนส่ง, <C>parse</C> ตอนรับ และฟิลด์ <C>type</C> ที่บอกว่าเป็นข้อความชนิดไหน</>}
        visual={<Wire step="parts" />}
      />

      <Anatomy
        id="6-006"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 1 JSON.stringify: แปลงก่อนส่ง</>}
        body={<>ห่อ object เป็น string ที่พาข้อมูลไปครบ</>}
        pieces={[
          { text: 'JSON.stringify', n: 1 },
          { text: '(value)', n: 2 },
        ]}
        items={[
          <>ตัวแปลงที่มากับ JavaScript</>,
          <>value คือ object ที่จะส่ง ฟิลด์ครบตามต้องการ</>,
        ]}
      />

      <Anatomy
        id="6-007"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 2 JSON.parse: แปลงตอนรับ</>}
        body={<>แปลง string กลับเป็น object ก่อนอ่านฟิลด์</>}
        pieces={[
          { text: 'JSON.parse', n: 1 },
          { text: '(text)', n: 2 },
        ]}
        items={[
          <>คู่กับ stringify คนละฝั่งของสาย</>,
          <>text คือ string ที่ได้จาก <C>onmessage</C></>,
        ]}
      />

      <Explain
        id="6-008"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 3 ฟิลด์ type: ข้อความชนิดไหน</>}
        body={<>ข้อความแชทมี 2 ฟิลด์: <C>type</C> กับ <C>text</C>; <C>type</C> บอกปลายทางว่าต้องทำอะไร ต้อง <C>parse</C> ก่อนอ่าน; ตอนนี้มีชนิดเดียว</>}
        visual={<Wire step="json" highlight="type" />}
      />

      <Example
        id="6-009"
        section={T1}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: sendChat</>}
        body={<><C>sendChat</C> แปลง object เป็น string ด้วย <C>JSON.stringify</C> ก่อน <C>send</C>; ผลรันจริงพิมพ์ string ที่ server ได้รับ</>}
        snippet="example"
        lines={[[46, 47]]}
        highlight={[[47, 47]]}
      />

      <Explain
        id="6-010"
        section={T1}
        phase="watchout"
        title={<>ต่อไป: 2 ข้อผิดพลาดที่เจอบ่อย</>}
        body={<>ข้อแรกได้ <C>undefined</C> เงียบ ๆ; ข้อสองได้ <C>SyntaxError</C> แล้วข้อความหายไป อ่านตามลำดับนี้</>}
        visual={<Flow steps={['อาการ', 'สาเหตุ', 'วิธีแก้']} />}
      />

      <Error
        id="6-011"
        section={T1}
        phase="watchout"
        title={<>อ่านฟิลด์จาก string ตรง ๆ</>}
        symptom={<>อ่าน <C>text</C> จาก string ตรง ๆ ได้ <C>undefined</C></>}
        cause={<>string ไม่มีฟิลด์ <C>text</C> ต้องแปลงกลับเป็น object ก่อน</>}
        fix={<>รับมาแล้ว <C>JSON.parse</C> ก่อนอ่านฟิลด์</>}
        visual={<Wire step="json" wrong="noparse" />}
      />

      <Error
        id="6-012"
        section={T1}
        phase="watchout"
        title={<>parse สิ่งที่ไม่ใช่ JSON</>}
        symptom={<>ได้ <C>SyntaxError</C> ข้อความนั้นหายไป</>}
        cause={<>ฝั่งส่งไม่ได้ <C>stringify</C> ส่ง string ธรรมดามา</>}
        fix={<>ส่งด้วย <C>JSON.stringify</C> ทุกครั้ง</>}
        visual={<Wire step="json" wrong="notjson" />}
      />

      <Summary
        id="6-013"
        section="Closing"
        title={<>ทำได้แล้ว และบทถัดไป</>}
        items={[
          <>ส่ง: <C>JSON.stringify</C></>,
          <>รับ: <C>JSON.parse</C> แล้วอ่านฟิลด์</>,
          <><C>type</C> บอกชนิดของข้อความ</>,
          <>บท 07: ส่งหาทุกคนด้วยการวนลูปเอง</>,
          <>แบบฝึก: <C>lessons/06-ws-json</C></>,
        ]}
        visual={<Wire step="json" />}
      />

      <Sources
        id="6-014"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify">MDN Web Docs: JSON.stringify()</A>,
          <A href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse">MDN Web Docs: JSON.parse()</A>,
          <A href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON">MDN Web Docs: JSON</A>,
          <A href="https://developer.mozilla.org/en-US/docs/Web/API/WebSocket/send">MDN Web Docs: WebSocket: send() method</A>,
        ]}
      />
    </Deck>
  );
}
