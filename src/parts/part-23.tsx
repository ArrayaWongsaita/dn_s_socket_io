import { A, Anatomy, C, Cover, Deck, Error, Example, Explain, Flow, Sources, Summary } from '../components';
import { EmitLine } from '../visuals/part-23';
import { listings, meta, outputs } from './part-23.data';

const T1 = 'socket.emit: ส่ง event หา server';

export default function Part23() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="23-001"
        section="Opening"
        title={<>client ส่ง event หา server</>}
        body={<>จบบทนี้: ส่ง event พร้อมข้อมูลจาก client ไปให้ server ด้วย <C>socket.emit</C> แล้วไปต่อได้โดยไม่รอคำตอบ</>}
      />

      <Explain
        id="23-002"
        section="Opening"
        title={<>สายเปิดแล้ว แต่ยังไม่มีอะไรส่ง</>}
        body={<><C>socket</C> อยู่ใน store (บท 20), hook ติด/ถอด <C>listener</C> ให้ (บท 21–22), สายเปิด แต่ browser ยังไม่เคยส่ง event</>}
        visual={<EmitLine step="have" />}
      />

      <Explain
        id="23-003"
        section={T1}
        phase="know"
        title={<>browser เริ่มพูดก่อนได้</>}
        body={<>บนสายที่เปิดค้าง browser ส่ง event เองได้: <C>emit</C> พา event <C>note:send</C> พร้อมข้อมูลไปถึง method ที่ server รอชื่อนั้น ไม่ถึง browser อื่น</>}
        visual={<EmitLine step="send" />}
      />

      <Explain
        id="23-004"
        section={T1}
        phase="know"
        title={<>ส่งแล้วไปต่อ ไม่รอคำตอบ</>}
        body={<><C>emit</C> ส่งเสร็จแล้วไปต่อทันที ไม่ได้ขอคำตอบ ค่าที่ server <C>return</C> จึงไม่วิ่งกลับมา (<C>emitWithAck</C> = emit แล้วรอคำตอบ, บท 28)</>}
        visual={<EmitLine step="noreply" />}
      />

      <Explain
        id="23-005"
        section={T1}
        phase="parts"
        title={<>ต่อไป: 2 ส่วนของ emit</>}
        body={<>2 สไลด์ต่อไปดูทีละส่วนตามเลขในภาพ: ชื่อ event ที่ใช้หา method, และ <C>data</C> ที่ส่งไปกับ event</>}
        visual={<EmitLine step="numbered" />}
      />

      <Anatomy
        id="23-006"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 1 ชื่อ event: ต้องตรงกับ server</>}
        body={<>เรียกบน <C>socket</C> ใน store</>}
        pieces={[
          { text: 'socket.emit(' },
          { text: "'event'", n: 1 },
          { text: ', …)' },
        ]}
        items={[
          <>ชื่อที่ server.ts ประกาศด้วย <C>@SubscribeMessage</C>: ต้องตรงทุกตัวอักษร ส่วนชื่อ method ไม่เกี่ยว</>,
        ]}
      />

      <Explain
        id="23-007"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 2 data: สิ่งที่ส่งไป</>}
        body={<>argument ที่สองคือข้อมูลที่ส่งไป; ถึง parameter ของ method; <C>@MessageBody</C> ดึงข้อมูลออกมา (บท 24); ที่นี่ server รับ string</>}
        visual={<EmitLine step="send" highlight="data" />}
      />

      <Example
        id="23-008"
        section={T1}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: emit ตอนต่อติด</>}
        body={<>เมื่อต่อติด ตัวอย่างส่ง <C>note:send</C> พร้อม <C>'ต่อแล้ว'</C>; server ได้โน้ต 1 ใบ ผลรันจริง <C>load ได้: 1</C></>}
        snippet="example"
        lines={[[26, 27]]}
        highlight={[[27, 27]]}
      />

      <Explain
        id="23-009"
        section={T1}
        phase="watchout"
        title={<>ต่อไป: 3 ข้อผิดพลาดของ emit</>}
        body={<>3 สไลด์ต่อไป: ทั้งสามไม่มี error ขึ้นตรง ๆ; อ่านตามลำดับ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={['อาการ', 'สาเหตุ', 'วิธีแก้']} />}
      />

      <Error
        id="23-010"
        section={T1}
        phase="watchout"
        title={<>ชื่อ event ที่ server ไม่มี</>}
        symptom={<><C>received</C> (รายการโน้ต) ยังว่าง ไม่มี error</>}
        cause={<>ส่ง <C>note:add</C> แต่ server รับ <C>note:send</C></>}
        fix={<>ใช้ชื่อจาก <C>@SubscribeMessage</C> ให้ตรง</>}
        visual={<EmitLine step="send" wrong="name" />}
      />

      <Error
        id="23-011"
        section={T1}
        phase="watchout"
        title={<>data ผิดที่ server ได้สิ่งผิด</>}
        symptom={<>ได้ <C>undefined</C> หรือ object แทนข้อความ</>}
        cause={<>ลืมใส่หรือห่อเป็น object (server รับ string)</>}
        fix={<>ใส่ string ตรง ๆ เป็น argument ที่สอง</>}
        visual={<EmitLine step="send" wrong="data" />}
      />

      <Error
        id="23-012"
        section={T1}
        phase="watchout"
        title={<>รอ return ของ server จาก emit</>}
        symptom={<>รอคำตอบแต่ไม่มีอะไรกลับมา</>}
        cause={<><C>emit('note:list')</C> ที่ <C>load</C> ใช้ ไม่ได้ขอคำตอบ รายการที่ <C>return</C> จึงไม่มา</>}
        fix={<>ใช้ <C>emitWithAck</C> (บท 28)</>}
        visual={<EmitLine step="send" wrong="reply" />}
      />

      <Summary
        id="23-013"
        section="Closing"
        title={<>ทำได้แล้ว และบทถัดไป</>}
        items={[
          <><C>emit</C> ส่ง event พร้อม <C>data</C> แล้วไปต่อ</>,
          <>ชื่อ event ต้องตรงกับ server</>,
          <>บท 24: server แกะข้อมูลด้วย <C>@MessageBody</C></>,
          <>แบบฝึก: <C>lessons/23-emit</C></>,
        ]}
        visual={<EmitLine step="send" />}
      />

      <Sources
        id="23-014"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://socket.io/docs/v4/emitting-events/">Socket.IO Documentation: Emitting events</A>,
          <A href="https://socket.io/docs/v4/client-api/">Socket.IO Documentation: Client API (socket.emit)</A>,
          <A href="https://docs.nestjs.com/websockets/gateways">NestJS Documentation: Gateways</A>,
        ]}
      />
    </Deck>
  );
}
