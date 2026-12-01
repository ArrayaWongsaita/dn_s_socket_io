import { A, Anatomy, B, C, Compare, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { Ticks } from '../visuals/part-02';
import { listings, meta, outputs } from './part-02.data';

const T1 = 'setInterval: ถามซ้ำทุก N ms';
const T2 = 'ราคาของ polling';

export default function Part02() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover id="2-001" section="Opening" title={<>Polling: ถามซ้ำทุก N วินาที</>} body={<>บท 01 ถามครั้งเดียวจบ · บทนี้ให้ browser ถามเองทุกช่วงเวลา</>} />

      <Objectives
        id="2-002"
        section="Opening"
        title={<>จบบทนี้คุณจะ…</>}
        items={[
          <>ใช้ <B>setInterval</B> สั่งให้ถามซ้ำทุก N ms</>,
          <>เก็บ timer ที่ได้คืนมาไว้หยุด polling</>,
          <>บอกราคาได้: ถี่ยิ่งเปลือง ห่างยิ่งช้า</>,
        ]}
      />

      <Topic id="2-003" section={T1} title={<>{T1}</>} body={<>ให้ browser ถามเองทุก N ms ไม่ต้องรอใครกด</>} visual={<Ticks mode="every" />} />

      <Explain
        id="2-004"
        section={T1}
        phase="know"
        title={<>setInterval เรียกฟังก์ชันซ้ำให้เอง</>}
        body={<>ส่งฟังก์ชันหนึ่งตัวกับระยะเวลา N ms: <C>setInterval</C> เรียกมันใหม่ทุก N ms ไม่หยุดเอง จนกว่าจะสั่งหยุด</>}
        visual={<Ticks mode="trace" />}
      />

      <Anatomy
        id="2-005"
        section={T1}
        phase="parts"
        title={<>setInterval(fn, ms): ฟังก์ชันกับระยะห่าง</>}
        body={<>คืน timer ให้เก็บไว้หยุดภายหลัง</>}
        pieces={[
          { text: 'const timer = ' },
          { text: 'setInterval', n: 1 },
          { text: '(' },
          { text: 'fn', n: 2 },
          { text: ', ' },
          { text: 'ms', n: 3 },
          { text: ')' },
        ]}
        items={[
          <>เรียกฟังก์ชันซ้ำทุกช่วงเวลา</>,
          <>ฟังก์ชันที่จะถูกเรียกซ้ำ</>,
          <>ระยะห่างเป็น ms (1000 = 1 วินาที)</>,
        ]}
      />

      <Example
        id="2-006"
        section={T1}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: loadNotice</>}
        body={<>loadNotice ขอประกาศหนึ่งครั้ง — setInterval จะเรียกซ้ำให้เอง</>}
        snippet="example"
        lines={[[21, 24]]}
        highlight={[[22, 23]]}
      />

      <Error
        id="2-007"
        section={T1}
        phase="watchout"
        title={<>ใส่ () ท้ายชื่อ แล้วถามครั้งเดียว</>}
        symptom={<>ถามครั้งเดียวตอนกด แล้วเงียบไปเลย</>}
        cause={<><C>loadNotice(url)</C> คือเรียกเลย ได้ผลลัพธ์ ไม่ใช่ฟังก์ชัน</>}
        fix={<>ส่งตัวฟังก์ชัน ไม่ใส่ ()</>}
        visual={<Ticks mode="once" />}
      />

      <Topic id="2-008" section={T2} title={<>{T2}</>} body={<>ทุกครั้งที่ถามคือหนึ่ง request แม้คำตอบจะเหมือนเดิม</>} visual={<Ticks mode="price" />} />

      <Output
        id="2-009"
        section={T2}
        phase="example"
        title={<>ถาม 6 ครั้ง ใน 600 ms</>}
        body={<>ผลรันจริงของข้อ 1 บน branch solutions: ถามทุก 100 ms</>}
        notice={<>ทั้ง 6 ครั้งได้ประกาศเดิม: ของใหม่ 0 ครั้ง</>}
        snippet="pollingCount"
      />

      <Compare
        id="2-010"
        section={T2}
        phase="example"
        title={<>ถามถี่ หรือ ถามห่าง</>}
        left={<>ถี่ <B>ทุก 1 วินาที</B>: 60 request ต่อนาที</>}
        right={<>ห่าง <B>ทุก 10 วินาที</B>: 6 request ต่อนาที</>}
        takeaway={<>ถี่ = ใหม่เร็วแต่ถามเปลือง · ห่าง = ประหยัดแต่ช้า</>}
        visual={<Ticks mode="spacing" />}
      />

      <Steps
        id="2-011"
        section="Closing"
        title={<>ลงมือทำบท 02</>}
        items={[
          <>เปิด <C>lessons/02-polling/client.ts</C></>,
          <>ใต้ 👉 ลบ <C>todo(1)</C> แล้วเขียน</>,
          <><C>clearInterval</C> ใน <C>stopPolling</C> ให้มาแล้ว</>,
          <>รัน <C>pnpm chapter 02</C></>,
        ]}
      />

      <Output id="2-012" section="Closing" title={<>ก่อนทำ: ข้อ 1 ยังไม่ทำ</>} body={<>ผลรันจริงบน branch main</>} snippet="runMain" />

      <Output id="2-013" section="Closing" title={<>ทำเสร็จ: ผ่านทุกข้อ</>} body={<>ผลรันจริงบน branch solutions</>} snippet="runSolutions" />

      <Summary
        id="2-014"
        section="Closing"
        title={<>สรุป และบทถัดไป</>}
        items={[
          <>polling = ถามซ้ำเองทุก N ms ด้วย <C>setInterval</C></>,
          <>ถี่ = ใหม่เร็วแต่ถามเปลือง · ห่าง = ประหยัดแต่ช้า</>,
          <>บท 03: WebSocket เปิดสายค้างไว้ ให้ server ส่งเอง</>,
        ]}
      />

      <Sources
        id="2-015"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://developer.mozilla.org/en-US/docs/Web/API/Window/setInterval">MDN: setInterval()</A>,
          <A href="https://developer.mozilla.org/en-US/docs/Web/API/Window/clearInterval">MDN: clearInterval()</A>,
          <A href="https://www.rfc-editor.org/rfc/rfc6202">RFC 6202: Long Polling</A>,
        ]}
      />
    </Deck>
  );
}
