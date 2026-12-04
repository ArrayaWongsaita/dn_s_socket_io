import { A, Anatomy, B, C, Cover, Deck, Error, Example, Explain, Flow, Sources, Summary } from '../components';
import { Line } from '../visuals/part-08';
import { listings, meta, outputs } from './part-08.data';

const T1 = 'onclose: ต่อใหม่ด้วยมือ';

export default function Part08() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="8-001"
        section="Opening"
        title={<>สายหลุดแล้วไม่กลับมาเอง</>}
        body={<>จบบทนี้: รู้ว่าสายหลุดด้วย <C>onclose</C> แล้วต่อใหม่เองได้</>}
      />

      <Explain
        id="8-002"
        section="Opening"
        title={<>ห้องแชทจิ๋วที่สายยังเปิดอยู่</>}
        body={<>บท 07 วนส่งข้อความหาทุกสายที่ <C>OPEN</C> บทนี้เริ่มจากสายเส้นเดิมของห้องนั้น</>}
        visual={<Line step="open" />}
      />

      <Explain
        id="8-003"
        section={T1}
        phase="know"
        title={<>สายขาด แต่หน้าเว็บยังบอกเปิดอยู่</>}
        body={<>สายหลุดได้ทุกเมื่อ server ตัด เน็ตหลุด หรือปิดหน้า พอหลุดแล้ว <C>send</C> ไปก็หายเงียบ ๆ</>}
        visual={<Line step="drop" />}
      />

      <Explain
        id="8-004"
        section={T1}
        phase="know"
        title={<>onclose: ที่เดียวที่รู้ว่าสายปิด</>}
        body={<>สายโทรศัพท์ขาดแล้วเราไม่ได้ยินอะไร browser จึงเรียก <C>onclose</C> ให้ครั้งเดียวแล้วจบ ไม่มีใครต่อใหม่ให้</>}
        visual={<Line step="onclose" />}
      />

      <Explain
        id="8-005"
        section={T1}
        phase="parts"
        title={<>ต่อไป: 5 ส่วนของการต่อใหม่</>}
        body={<>5 สไลด์ต่อไปดูทีละส่วนตามเลขในภาพ: onclose, status, สายใหม่, ข้อความ, หน่วงก่อนต่อ</>}
        visual={<Line step="numbered" />}
      />

      <Anatomy
        id="8-006"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 1 onclose อยู่บน socket</>}
        body={<>onclose เป็น property ของ socket: ใส่ฟังก์ชันลงไป</>}
        pieces={[{ text: 'socket', n: 1 }, { text: '.onclose', n: 2 }, { text: ' = ' }, { text: '() => { … }', n: 3 }]}
        items={[<>socket ที่ต่ออยู่</>, <>event ตอนสายปิด</>, <>ฟังก์ชันที่ทำตอนนั้น</>]}
      />

      <Explain
        id="8-007"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 2 บอกผู้ใช้ว่าสายหลุด</>}
        body={<><C>status</C> คือ state ที่เราตั้งเอง ไม่ได้มาจากสาย ใน <C>onclose</C> เราจึงตั้งเป็น <B>หลุด</B> และนับ <C>attempts</C> = จำนวนครั้งที่ต่อใหม่</>}
        visual={<Line step="status" highlight="status" />}
      />

      <Explain
        id="8-008"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 3 ต่อใหม่ = สร้าง socket ใหม่</>}
        body={<>socket ปิดแล้วใช้ต่อไม่ได้: <C>new WebSocket(url)</C> ใหม่ หรือ <C>connect(url)</C> ซึ่งตั้ง handler ให้ socket ใหม่ ไม่ต้องถอดของเก่า</>}
        visual={<Line step="newline" highlight="newline" />}
      />

      <Explain
        id="8-009"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 4 ข้อความเก่าไม่หาย</>}
        body={<>ข้อความอยู่ที่ <C>messages</C> ใน store ไม่ได้อยู่ในสาย สายใหม่จึงไม่ล้างสิ่งที่คุยไว้</>}
        visual={<Line step="kept" highlight="messages" />}
      />

      <Explain
        id="8-010"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 5 หน่วงก่อนต่อใหม่</>}
        body={<><C>setTimeout(ทำอะไร, กี่ ms)</C> รันโค้ดนั้นช้าลง ใช้เว้น 300 ms ก่อนสร้างสายใหม่ server ที่ยังไม่กลับมาจะได้ไม่ถูกกระหน่ำ</>}
        visual={<Line step="delay" highlight="wait" />}
      />

      <Example
        id="8-011"
        section={T1}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: close()</>}
        body={<><C>close()</C> ของเราตั้ง <C>onclose</C> ใหม่ก่อนเรียก <C>socket.close()</C> ไม่งั้น <C>onclose</C> ที่ต่อใหม่อยู่จะพากลับมา สถานะจึงเป็น <B>ยังไม่ต่อ</B></>}
        snippet="example"
        lines={[[45, 50]]}
        highlight={[[48, 49]]}
      />

      <Explain
        id="8-012"
        section={T1}
        phase="watchout"
        title={<>ต่อไป: 2 ข้อที่ทำให้สายไม่กลับมา</>}
        body={<>2 สไลด์ต่อไปอ่านตามลำดับนี้</>}
        visual={<Flow steps={['อาการ', 'สาเหตุ', 'วิธีแก้']} />}
      />

      <Error
        id="8-013"
        section={T1}
        phase="watchout"
        title={<>โชว์ หลุด แล้วจบ</>}
        symptom={<>หน้าเว็บบอก หลุด แต่ไม่มีสายใหม่ ต้องกดต่อเองทุกครั้ง</>}
        cause={<><C>onclose</C> แค่บอกว่าสายปิด ไม่ได้ต่อให้</>}
        fix={<>สั่งต่อใน <C>onclose</C> เดียวกัน หลังหน่วงก่อน</>}
        visual={<Line step="status" wrong="onlyStatus" />}
      />

      <Error
        id="8-014"
        section={T1}
        phase="watchout"
        title={<>ต่อใหม่ทันทีทุกครั้ง = ลูป</>}
        symptom={<>หลุด ต่อ หลุด ต่อ <C>attempts</C> พุ่งไม่หยุด</>}
        cause={<>ต่อทันทีก็ได้สายที่หลุดอีก server ยังไม่กลับมา</>}
        fix={<>เว้นด้วย <C>setTimeout(…, 300)</C> ก่อนต่อทุกครั้ง</>}
        visual={<Line step="newline" wrong="loop" />}
      />

      <Summary
        id="8-015"
        section="Closing"
        title={<>ทำได้แล้ว และบทถัดไป</>}
        items={[
          <><C>onclose</C> ครั้งเดียว</>,
          <>ต่อใหม่เอง: socket ใหม่หลังหน่วง</>,
          <>ต่อทันที = ลูป</>,
          <>บท 09: Socket.IO คืออะไร</>,
          <>แบบฝึก: lessons/08-ws-reconnect</>,
        ]}
        visual={<Line step="delay" />}
      />

      <Sources
        id="8-016"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://developer.mozilla.org/en-US/docs/Web/API/WebSocket/close_event">MDN Web Docs: WebSocket: close event</A>,
          <A href="https://developer.mozilla.org/en-US/docs/Web/API/WebSocket/send">MDN Web Docs: WebSocket: send() method</A>,
          <A href="https://developer.mozilla.org/en-US/docs/Web/API/WebSocket">MDN Web Docs: WebSocket</A>,
          <A href="https://developer.mozilla.org/en-US/docs/Web/API/CloseEvent">MDN Web Docs: CloseEvent</A>,
        ]}
      />
    </Deck>
  );
}
