import { A, Anatomy, C, Cover, Deck, Error, Example, Explain, Flow, Sources, Summary } from '../components';
import { Broadcast } from '../visuals/part-07';
import { listings, meta, outputs } from './part-07.data';

const T1 = 'wss.clients: ส่งหาทุกคน';

export default function Part07() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="7-001"
        section="Opening"
        title={<>ส่งหาทุกคนด้วยการวนลูปเอง</>}
        body={<>จบบทนี้: ให้ทุกแท็บในห้องแชทได้ข้อความเดียวกัน ด้วยการส่งลงทุกสายที่ต่ออยู่เอง</>}
      />

      <Explain
        id="7-002"
        section="Opening"
        title={<>บท 06: ตอบกลับได้คนเดียว</>}
        body={<><C>socket</C> ใน <C>on('connection')</C> คือสายของคนที่เพิ่งต่อ: <C>socket.send</C> จึงถึงแค่ A ส่วน B กับ C ไม่มีอะไรเกิดขึ้น</>}
        visual={<Broadcast step="reply" />}
      />

      <Explain
        id="7-003"
        section={T1}
        phase="know"
        title={<>ทุกคนได้ข้อความเดียวกัน</>}
        body={<>A พิมพ์ <C>hi</C>: ทุกสายที่เปิดอยู่ในชุดเดียวกันได้ <C>hi</C> คนละครั้ง รวมสายของ A เอง; server ไม่ได้ประชุมสาย แต่ส่งลงแต่ละสาย</>}
        visual={<Broadcast step="loop" />}
      />

      <Explain
        id="7-004"
        section={T1}
        phase="parts"
        title={<>ต่อไป: 4 ส่วนของการส่งหาทุกคน</>}
        body={<>4 สไลด์ต่อไปดูทีละส่วนตามเลขในภาพ: ชุดของทุกสาย, <C>socket</C> กับชุด, <C>readyState</C> ของสาย และการเช็ก <C>readyState</C> ก่อนส่ง</>}
        visual={<Broadcast step="loop" numbered />}
      />

      <Anatomy
        id="7-005"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 1 wss.clients: server กับชุดของสาย</>}
        body={<>server เก็บรายชื่อทุกสายไว้ที่นี่ที่เดียว</>}
        pieces={[
          { text: 'wss', n: 1 },
          { text: '.clients', n: 2 },
        ]}
        items={[<>server ที่เปิดพอร์ตในบท 05</>, <>Set ของ socket ทุกสายที่ต่ออยู่</>]}
      />

      <Explain
        id="7-006"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 2 socket กับ wss.clients คนละอย่าง</>}
        body={<><C>socket</C> ที่ได้ใน <C>on('connection')</C> คือสายของ A คนเดียว ส่วน <C>wss.clients</C> คือทุกสาย: ส่งถึงทุกคนต้องใช้ชุดนี้</>}
        visual={<Broadcast step="loop" highlight="A" />}
      />

      <Explain
        id="7-007"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 3 สายในชุดไม่ได้เปิดทุกสาย</>}
        body={<>C กดปิด: <C>readyState</C> ของ <C>socket</C> ฝั่ง server เป็น 2 (กำลังปิด) แต่ C ยังค้างใน <C>wss.clients</C> จน close จริง ส่งไปก็ไม่ถึงใคร</>}
        visual={<Broadcast step="stale" />}
      />

      <Explain
        id="7-008"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 4 ข้ามสายที่ไม่ OPEN</>}
        body={<><C>WebSocket.OPEN</C> (จาก <C>ws</C>) คือชื่อของเลข 1: เช็ก <C>readyState</C> ก่อน <C>send</C> แล้วข้ามสายที่ไม่ใช่ OPEN สายอื่นยังได้ต่อ</>}
        visual={<Broadcast step="guard" />}
      />

      <Example
        id="7-009"
        section={T1}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: นับสายที่ยังเปิด</>}
        body={<>ใน <C>server.ts</C> กรอง <C>wss.clients</C> ด้วย <C>readyState</C> แล้วนับ</>}
        notice={<><C>[...wss.clients]</C> แปลง Set เป็น array ก่อน</>}
        snippet="example"
        lines={[[21, 21]]}
      />

      <Explain
        id="7-010"
        section={T1}
        phase="watchout"
        title={<>ต่อไป: 3 ข้อผิดพลาดที่เจอบ่อย</>}
        body={<>3 สไลด์ต่อไปอ่านตามลำดับนี้: อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={['อาการ', 'สาเหตุ', 'วิธีแก้']} />}
      />

      <Error
        id="7-011"
        section={T1}
        phase="watchout"
        title={<>ข้ามคนส่ง แล้วเจ้าตัวไม่เห็นข้อความ</>}
        symptom={<>A ส่งแล้ว B กับ C ได้ แต่หน้าจอ A ว่าง</>}
        cause={<>ลูปข้ามสายของผู้ส่ง เพราะคิดว่าเจ้าตัวรู้อยู่แล้ว</>}
        fix={<>ส่งให้ทุกสายในชุด รวมสายของคนส่ง</>}
        visual={<Broadcast step="loop" wrong="sender" />}
      />

      <Error
        id="7-012"
        section={T1}
        phase="watchout"
        title={<>ส่งไปหาสายที่ปิดแล้ว</>}
        symptom={<>A กับ B ได้ แต่ C ไม่มีทางได้</>}
        cause={<>C ยังค้างในชุดจน close: send ไปหาสายที่ปิดถูกทิ้งเงียบ ๆ</>}
        fix={<>ส่งเฉพาะสายที่ <C>readyState</C> เป็น OPEN</>}
        visual={<Broadcast step="stale" wrong="closed" />}
      />

      <Error
        id="7-013"
        section={T1}
        phase="watchout"
        title={<>ทดสอบแท็บเดียวไม่พอ</>}
        symptom={<>แท็บเดียวส่งแล้วได้ข้อความของตัวเอง จึงคิดว่าเสร็จ</>}
        cause={<>ในชุดมีสายเดียว: <C>socket.send</C> ของบท 06 ก็ให้ผลเหมือนกัน</>}
        fix={<>เปิด 2-3 แท็บแล้วส่งจากแท็บหนึ่ง</>}
        visual={<Broadcast step="loop" wrong="oneTab" />}
      />

      <Summary
        id="7-014"
        section="Closing"
        title={<>ทำได้แล้ว</>}
        items={[
          <>ทุกสายที่เปิดอยู่ใน <C>wss.clients</C>: วนส่งทีละสาย ทุกคนได้เหมือนกัน</>,
          <>ส่งเฉพาะสายที่ <C>readyState</C> เป็น OPEN</>,
          <><C>socket</C> ใน <C>on('connection')</C> คือสายเดียว</>,
        ]}
        visual={<Broadcast step="loop" />}
      />

      <Summary
        id="7-015"
        section="Closing"
        title={<>บทถัดไป และแบบฝึก</>}
        items={[<>บท 08: สายหลุดแล้วไม่กลับมาเอง</>, <>แบบฝึก: <C>lessons/07-ws-broadcast</C></>]}
        visual={<Broadcast step="guard" />}
      />

      <Sources
        id="7-016"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://developer.mozilla.org/en-US/docs/Web/API/WebSocket/readyState">MDN Web Docs: WebSocket: readyState property</A>,
          <A href="https://developer.mozilla.org/en-US/docs/Web/API/WebSocket/send">MDN Web Docs: WebSocket: send() method</A>,
          <A href="https://github.com/websockets/ws/blob/master/doc/ws.md">websockets/ws documentation: WebSocketServer, server.clients</A>,
        ]}
      />
    </Deck>
  );
}
