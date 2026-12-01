import { A, Anatomy, B, C, Cover, Cycle, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { Lifeline } from '../visuals/part-08';
import { listings, meta, outputs } from './part-08.data';

const T1 = 'สายหลุดได้ และไม่กลับมาเอง';
const T2 = 'onclose: สายปิดแล้ว ต่อใหม่เอง';

export default function Part08() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="8-001"
        section="Opening"
        title={<>สายหลุดแล้วไม่กลับมาเอง</>}
        body={<>บท 07 ส่งหาทุกสายได้แล้ว · บทนี้: สายขาด แล้วไม่มีใครต่อให้</>}
      />

      <Objectives
        id="8-002"
        section="Opening"
        title={<>จบบทนี้คุณจะ…</>}
        items={[
          <>บอกได้ว่าทำไม status ค้างที่ 'เปิดอยู่' ทั้งที่สายขาด</>,
          <>ใช้ <C>onclose</C> รู้ว่าสายปิด แล้วต่อใหม่เอง</>,
          <>รู้ว่า <C>onclose</C> เรียกครั้งเดียวแล้วจบ</>,
        ]}
      />

      <Topic id="8-003" section={T1} title={<>{T1}</>} body={<>สายขาดได้ทุกเมื่อ แต่ไม่มีใครบอก client และไม่มีใครต่อให้</>} visual={<Lifeline />} />

      <Explain
        id="8-004"
        section={T1}
        phase="know"
        title={<>สายขาด แต่ client ยังบอกว่าเปิดอยู่</>}
        body={<>status ไม่ได้มาจากสาย แต่มาจาก <B>state ที่เราตั้งเอง</B> พอสายตาย status จึงค้างที่ 'เปิดอยู่' ถ้าไม่มีใครแก้</>}
        visual={<Lifeline focus="status" />}
      />

      <Output
        id="8-005"
        section={T1}
        phase="know"
        title={<>หลังสายหลุด status ยังเป็น เปิดอยู่</>}
        body={<>ผลรันจริงของ check บทนี้บน branch main</>}
        snippet="statusMain"
      />

      <Topic id="8-006" section={T2} title={<>{T2}</>} body={<>onclose บอกว่าสายปิดแล้ว — ที่เหลือเราต้องสั่งเอง</>} visual={<Lifeline mode="retry" />} />

      <Explain
        id="8-007"
        section={T2}
        phase="know"
        title={<>onclose ถูกเรียกครั้งเดียวตอนสายปิด</>}
        body={<>ปิดเอง server ตัด หรือเน็ตหลุด ก็ผ่าน <C>onclose</C> ทั้งนั้น ครั้งเดียวแล้วจบ ไม่มีใครต่อใหม่ให้</>}
        visual={<Lifeline mode="onclose" />}
      />

      <Anatomy
        id="8-008"
        section={T2}
        phase="parts"
        title={<><C>socket.onclose</C>: ฟังก์ชันที่ถูกเรียกตอนสายปิด</>}
        pieces={[
          { text: 'socket', n: 1 },
          { text: '.onclose', n: 2 },
          { text: ' = ' },
          { text: '() => { ' },
          { text: '…', n: 3 },
          { text: ' }' },
        ]}
        items={[<>ตัว socket ที่ต่ออยู่</>, <>event สายปิด — ถูกเรียกครั้งเดียว</>, <>สิ่งที่ทำตอนนั้น: ต่อใหม่ตรงนี้</>]}
      />

      <Example
        id="8-009"
        section={T2}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: close() ตั้ง onclose เอง</>}
        body={<>ปิดสายเองแล้ว status กลับเป็น 'ยังไม่ต่อ' เพราะ <C>onclose</C> ที่ตั้งไว้ทำงาน</>}
        snippet="example"
        lines={[[45, 49]]}
        highlight={[[48, 49]]}
      />

      <Error
        id="8-010"
        section={T2}
        phase="watchout"
        title={<>ต่อใหม่ทันทีทุกครั้ง = ลูปถล่ม server</>}
        symptom={<>หลุด ต่อ หลุด ต่อ วนไม่หยุด</>}
        cause={<>ต่อใหม่ทันทีก็ได้สายที่อาจหลุดอีกทันที</>}
        fix={<>หน่วงก่อนต่อใหม่ เช่นด้วย <C>setTimeout</C></>}
        visual={<Cycle steps={['หลุด', 'onclose', 'ต่อใหม่ทันที']} highlight={2} />}
      />

      <Steps
        id="8-011"
        section="Closing"
        title={<>ลงมือทำบท 08</>}
        items={[
          <>เปิด <C>lessons/08-ws-reconnect/client.ts</C></>,
          <>ใต้ 👉 ลบ <C>todo(1)</C> แล้วเขียนคำตอบ</>,
          <><C>server.ts</C> ให้มาแล้ว</>,
          <>รัน <C>pnpm chapter 08</C></>,
          <><C>pnpm dev</C> เปิดหน้าบท 08</>,
        ]}
      />

      <Output id="8-012" section="Closing" title={<>ก่อนทำ: ข้อ 1 ยังไม่ทำ</>} body={<>ผลรันจริงบน branch main</>} snippet="runMain" />

      <Output id="8-013" section="Closing" title={<>ทำเสร็จ: ผ่านทุกข้อ</>} body={<>ผลรันจริงบน branch solutions</>} snippet="runSolutions" />

      <Summary
        id="8-014"
        section="Closing"
        title={<>สรุป และบทถัดไป</>}
        items={[
          <>สายหลุดได้ และไม่ต่อใหม่ให้เอง</>,
          <><C>onclose</C> เรียกครั้งเดียว — ต่อใหม่ต้องสั่งเอง</>,
          <>ต่อใหม่ถี่เกินไป = ลูปถล่ม server</>,
          <>บท 09+: Socket.IO ต่อใหม่ให้เอง</>,
        ]}
        visual={<Lifeline mode="retry" />}
      />

      <Sources
        id="8-015"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://developer.mozilla.org/en-US/docs/Web/API/WebSocket/close_event">MDN: WebSocket close event</A>,
          <A href="https://developer.mozilla.org/en-US/docs/Web/API/CloseEvent">MDN: CloseEvent</A>,
          <A href="https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API/Writing_WebSocket_client_applications">MDN: Writing a WebSocket client</A>,
        ]}
      />
    </Deck>
  );
}
