import { A, Anatomy, B, C, Cover, Deck, Error, Example, Explain, Flow, Sources, Summary } from '../components';
import { Wire } from '../visuals/part-03';
import { listings, meta, outputs } from './part-03.data';

const T1 = 'WebSocket: เปิดสายแล้วรอ';

export default function Part03() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="3-001"
        section="Opening"
        title={<>WebSocket: ต่อและรอให้สายเปิด</>}
        body={<>จบบทนี้: เปิดสายที่เปิดค้างไว้ และรู้ว่าสายพร้อมใช้ตอนไหน</>}
      />

      <Explain
        id="3-002"
        section="Opening"
        title={<>สิ่งที่คุณทำอยู่: ถามซ้ำทุก N วินาที</>}
        body={<>บทที่แล้ว browser ถาม server ซ้ำทุก N วินาที เพราะ server เรียกเราเองไม่ได้</>}
        visual={<Wire step="polling" />}
      />

      <Explain
        id="3-003"
        section={T1}
        phase="know"
        title={<>ต่อครั้งเดียว แล้วคุยกันได้ตลอด</>}
        body={<>บทนี้มี server ให้แล้ว: เปิดสายไปครั้งเดียวแล้วเปิดค้างไว้ ทั้งสองฝั่งคุยกันได้ทุกเมื่อ เรียก <B>WebSocket</B></>}
        visual={<Wire step="open" highlight="line" />}
      />

      <Explain
        id="3-004"
        section={T1}
        phase="know"
        title={<>สายเปิดทันทีไม่ได้</>}
        body={<>ตอนเปิดสาย browser กับ server คุยกันครั้งหนึ่งก่อน (<B>handshake</B>) พอ server ตอบ <B>101</B> (ตกลงเปิดสาย) สายเดิมจึงเปิดค้าง ระหว่างนั้นยังใช้งานไม่ได้</>}
        visual={<Wire step="dial" />}
      />

      <Explain
        id="3-005"
        section={T1}
        phase="parts"
        title={<>ต่อไป: 4 ส่วนของการเปิดสาย</>}
        body={<>4 สไลด์ต่อไป: ที่อยู่, <C>new WebSocket</C> กับ <C>onopen</C> และ <C>readyState</C> เรียงตามลำดับที่ใช้</>}
        visual={<Wire step="open" highlight="parts" />}
      />

      <Anatomy
        id="3-006"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 1 ที่อยู่: ws:// + host + port</>}
        pieces={[
          { text: 'ws://', n: 1 },
          { text: 'localhost', n: 2 },
          { text: ':3103', n: 3 },
        ]}
        items={[
          <>ws:// ไม่เข้ารหัส · wss:// เข้ารหัส</>,
          <>host: เครื่องที่รัน server</>,
          <>3103: พอร์ตของ server บทนี้</>,
        ]}
      />

      <Anatomy
        id="3-007"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 2 new WebSocket(url): สร้างแล้วเริ่มต่อ</>}
        pieces={[
          { text: 'new WebSocket', n: 1 },
          { text: '(' },
          { text: 'url', n: 2 },
          { text: ')' },
        ]}
        items={[
          <>สร้าง socket (object แทนสาย) แล้วเริ่มต่อทันที</>,
          <>คืน socket มาก่อนสายจะเปิด</>,
          <>ยังใช้งานไม่ได้จนกว่าสายจะเปิด</>,
        ]}
      />

      <Anatomy
        id="3-008"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 3 onopen: ฟังก์ชันที่รอสายเปิด</>}
        pieces={[
          { text: 'socket' },
          { text: '.onopen', n: 1 },
          { text: ' = ' },
          { text: '() =>', n: 2 },
          { text: ' { … }', n: 3 },
        ]}
        items={[
          <>onopen คือ event ที่ browser เรียกครั้งเดียวตอนสายเปิด</>,
          <>ฟังก์ชันที่ฝากไว้ยังไม่รันตอนนี้</>,
          <>ข้างในคือสิ่งที่จะทำ</>,
        ]}
      />

      <Explain
        id="3-009"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 4 readyState: เลขบอกสถานะสาย</>}
        body={<>0 = กำลังต่อ (CONNECTING) · 1 = เปิด (OPEN) · 2 = กำลังปิด · 3 = ปิดแล้ว ค่าจะเปลี่ยนตามขั้นของสาย</>}
        visual={<Wire step="dial" highlight="states" />}
      />

      <Example
        id="3-010"
        section={T1}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: describe อ่าน readyState</>}
        body={<>describe เอาค่า readyState ไปเปิดตาราง text (0–3) ผลรันจริงตอนเพิ่งสร้างสายยังเป็น CONNECTING</>}
        snippet="example"
        lines={[[25, 25], [27, 28]]}
        highlight={[[28, 28]]}
      />

      <Explain
        id="3-011"
        section={T1}
        phase="watchout"
        title={<>ต่อไป: 2 ข้อที่พลาดง่ายตอนรอสาย</>}
        body={<>2 สไลด์ต่อไปอ่านตามลำดับ อาการ → สาเหตุ → วิธีแก้: ใช้สายก่อนเปิด และรอด้วยการถามซ้ำ</>}
        visual={<Flow steps={['อาการ', 'สาเหตุ', 'วิธีแก้']} />}
      />

      <Error
        id="3-012"
        section={T1}
        phase="watchout"
        title={<>ใช้สายก่อนสายเปิด</>}
        symptom={<>โค้ดบรรทัดถัดไปทำงานทันที ทั้งที่ <C>readyState</C> ยังเป็น 0</>}
        cause={<><C>new WebSocket</C> คืนมาก่อนสายเปิด</>}
        fix={<>เริ่มใช้สายใน <C>onopen</C></>}
        visual={<Wire step="dial" wrong="talk" />}
      />

      <Error
        id="3-013"
        section={T1}
        phase="watchout"
        title={<>รอสายด้วยการถามซ้ำ</>}
        symptom={<>เขียน <C>setInterval</C> เรียก <C>describe</C> ทุก 100 ms เพื่อรอ OPEN</>}
        cause={<><C>onopen</C> คือสัญญาณว่าสายเปิด ไม่ต้องถามซ้ำ</>}
        fix={<>ตั้ง <C>onopen</C> ครั้งเดียว</>}
        visual={<Wire step="dial" wrong="poll" />}
      />

      <Summary
        id="3-014"
        section="Closing"
        title={<>สรุป และบทถัดไป</>}
        items={[
          <>เปิดสายด้วย <C>new WebSocket</C> แล้วรอ <C>onopen</C></>,
          <><C>readyState</C> 0 กำลังต่อ · 1 เปิด</>,
          <>บท 04: WebSocket: ส่งและรับข้อความ</>,
          <>แบบฝึก: <C>lessons/03-ws-open</C></>,
        ]}
        visual={<Wire step="open" />}
      />

      <Sources
        id="3-015"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://developer.mozilla.org/en-US/docs/Web/API/WebSocket/WebSocket">MDN Web Docs: WebSocket() constructor</A>,
          <A href="https://developer.mozilla.org/en-US/docs/Web/API/WebSocket/readyState">MDN Web Docs: WebSocket.readyState</A>,
          <A href="https://developer.mozilla.org/en-US/docs/Web/API/WebSocket/open_event">MDN Web Docs: WebSocket: open event</A>,
          <A href="https://www.rfc-editor.org/rfc/rfc6455">IETF RFC 6455: The WebSocket Protocol</A>,
        ]}
      />
    </Deck>
  );
}
