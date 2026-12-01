import { A, Anatomy, B, C, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { Handshake, Scheme, States } from '../visuals/part-03';
import { listings, meta, outputs } from './part-03.data';

const T1 = 'new WebSocket: เปิดสายแล้วรอ';

export default function Part03() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover id="3-001" section="Opening" title={<>WebSocket: ต่อและรอให้สายเปิด</>} body={<>บท 02 ถามซ้ำทุก N วินาที · บทนี้เปลี่ยนเป็นสายที่เปิดค้างไว้</>} />

      <Objectives
        id="3-002"
        section="Opening"
        title={<>จบบทนี้คุณจะ…</>}
        items={[
          <>เปิดสายด้วย <C>new WebSocket</C> ที่อยู่แบบ <C>ws://</C></>,
          <>ตั้ง <C>onopen</C> ให้ browser เรียกตอนสายเปิดแล้ว</>,
          <>อ่าน <C>readyState</C>: 0 ระหว่างรอ · 1 เมื่อเปิด</>,
        ]}
      />

      <Topic id="3-003" section={T1} title={<>{T1}</>} body={<>ขอเปลี่ยน HTTP ให้เป็นสายที่เปิดค้าง แล้วรอจนมันเปิด</>} visual={<Handshake />} />

      <Explain
        id="3-004"
        section={T1}
        phase="know"
        title={<>handshake: ขอ Upgrade แล้วได้ 101</>}
        body={<>เริ่มจาก HTTP request ที่ขอ <C>Upgrade</C> พอ server ตอบ <B>101</B> สายเดิมก็ไม่ปิด ต่อไปคุยกันได้ตลอด</>}
        visual={<Handshake focus="pipe" />}
      />

      <Anatomy
        id="3-005"
        section={T1}
        phase="parts"
        title={<>new WebSocket(url): สร้างสายขึ้นมา</>}
        body={<>ได้ socket กลับมาทันที ทั้งที่สายยังไม่เปิด</>}
        pieces={[
          { text: 'new WebSocket', n: 1 },
          { text: '(' },
          { text: 'url', n: 2 },
          { text: ')' },
        ]}
        items={[
          <>สร้าง socket ใหม่ ยังไม่ต่อติดทันที</>,
          <>ที่อยู่ของ server ขึ้นต้นด้วย <C>ws://</C></>,
        ]}
      />

      <Anatomy
        id="3-006"
        section={T1}
        phase="parts"
        title={<>socket.onopen: browser เรียกตอนเปิด</>}
        pieces={[
          { text: 'socket' },
          { text: '.onopen', n: 1 },
          { text: ' = ' },
          { text: '() =>', n: 2 },
          { text: ' { … }', n: 3 },
        ]}
        items={[
          <>ชื่อ property ที่ browser เรียกให้ตอนสายเปิด</>,
          <>ฟังก์ชันที่ยังไม่ทำงานตอนนี้ — เก็บไว้เรียกตอนนั้น</>,
          <>ข้างในคือสิ่งที่ทำตอนสายเปิด</>,
        ]}
      />

      <Explain
        id="3-007"
        section={T1}
        phase="parts"
        title={<>readyState: 0 ระหว่างรอ 1 เมื่อเปิด</>}
        body={<>เลขบอกขั้นของสาย: <B>0</B> = กำลังต่อ (CONNECTING) · <B>1</B> = เปิดอยู่ (OPEN) สองขั้นที่เหลือใช้ตอนปิดสาย</>}
        visual={<States current={[0, 1]} />}
      />

      <Example
        id="3-008"
        section={T1}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: describe อ่าน readyState</>}
        body={<>describe เอาตัวเลข <C>readyState</C> ไปเปิดในตาราง <C>text</C> (0–3) ทันทีหลังสร้างสายจึงได้ CONNECTING</>}
        snippet="example"
        lines={[[27, 28]]}
        highlight={[[28, 28]]}
      />

      <Error
        id="3-009"
        section={T1}
        phase="watchout"
        title={<>ใส่ http:// แทน ws://</>}
        symptom={<>connect โยน error ทันที ยังไม่ทันต่อ</>}
        cause={<><C>new WebSocket</C> รับได้แค่ <C>ws://</C> หรือ <C>wss://</C></>}
        fix={<>แก้ที่อยู่ให้ขึ้นต้นด้วย <C>ws://</C></>}
        visual={<Scheme />}
      />

      <Steps
        id="3-010"
        section="Closing"
        title={<>ลงมือทำบท 03</>}
        items={[
          <>เปิด <C>lessons/03-ws-open/client.ts</C></>,
          <>ใต้ 👉 ลบ <C>todo(1)</C> แล้วเขียน</>,
          <><C>describe</C> กับ <C>close</C> ให้มาแล้ว</>,
          <>รัน <C>pnpm chapter 03</C></>,
          <><C>pnpm dev</C> แล้วเปิด <C>/lessons/03-ws-open</C></>,
        ]}
      />

      <Output id="3-011" section="Closing" title={<>ก่อนทำ: ข้อ 1 ยังไม่ทำ</>} body={<>ผลรันจริงบน branch main</>} snippet="runMain" />

      <Output id="3-012" section="Closing" title={<>ทำเสร็จ: ผ่านทุกข้อ</>} body={<>ผลรันจริงบน branch solutions</>} snippet="runSolutions" />

      <Summary
        id="3-013"
        section="Closing"
        title={<>สรุป และบทถัดไป</>}
        items={[
          <><C>new WebSocket(ws://…)</C> เปิดสาย แต่ยังไม่เปิดทันที</>,
          <><C>onopen</C> คือจุดที่บอกว่าสายเปิดแล้ว</>,
          <><C>readyState</C> 0 ระหว่างรอ · 1 เมื่อเปิด</>,
          <>บท 04: ส่งและรับข้อความ</>,
        ]}
      />

      <Sources
        id="3-014"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://developer.mozilla.org/en-US/docs/Web/API/WebSocket">MDN: WebSocket</A>,
          <A href="https://developer.mozilla.org/en-US/docs/Web/API/WebSocket/readyState">MDN: WebSocket.readyState</A>,
          <A href="https://developer.mozilla.org/en-US/docs/Web/API/WebSocket/open_event">MDN: open event</A>,
          <A href="https://www.rfc-editor.org/rfc/rfc6455">RFC 6455: The WebSocket Protocol</A>,
        ]}
      />
    </Deck>
  );
}
