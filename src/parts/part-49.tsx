import { A, Anatomy, B, C, Cover, Deck, Error, Example, Explain, Flow, Sources, Summary } from '../components';
import { WhoInRoom } from '../visuals/part-49';
import { listings, meta, outputs } from './part-49.data';

const T1 = 'fetchSockets: ใครอยู่ในห้อง';

export default function Part49() {
  return (
    <>
      <style>{`
        .rs-phone [data-slide="49-013"] .rs-code { padding-inline: 0.45em; }
        .rs-phone [data-slide="49-013"] .rs-ln { min-width: 1.3em; margin-right: 0.45em; }
        .rs-phone [data-slide="49-013"] .rs-src { white-space: normal; overflow-wrap: anywhere; }
        [data-slide="49-006"] .rs-anatomy-strip { margin-top: 2.2em; }
      `}</style>
      <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="49-001"
        section="Opening"
        title={<>ใครอยู่ในห้อง</>}
        body={<>จบบทนี้: ถาม server ว่าในห้องมีใครอยู่ แล้วได้รายชื่อของคนในห้องนั้น</>}
      />

      <Explain
        id="49-002"
        section="Opening"
        title={<>หน้าแชทที่คุณมีอยู่</>}
        body={<>บท 44–48 ให้หน้าแชทที่ข้อความมาจากสองทาง และมีคนอยู่ในห้องแล้ว แต่หน้ายังบอกไม่ได้ว่า<B>มีใคร</B></>}
        visual={<WhoInRoom step="known" />}
      />

      <Explain
        id="49-003"
        section={T1}
        phase="know"
        title={<>ถามห้องเดียว ได้รายชื่อของห้องนั้น</>}
        body={<>แท็บ dao ถามห้อง <B>general</B>; server เปิดรายชื่อของห้องนั้นแล้วตอบว่า dao กับ bob ส่วน ploy อยู่ห้อง other จึงไม่ติดมา</>}
        visual={<WhoInRoom step="trace" />}
      />

      <Explain
        id="49-004"
        section={T1}
        phase="know"
        title={<>ห้องจด socket ไว้ตั้งแต่ join</>}
        body={<>เราไม่ต้องเก็บรายชื่อสมาชิกเอง ตอน <C>join</C> (บท 36) socket ถูกจดเข้าห้องนั้น <C>fetchSockets</C> แค่อ่านรายการเดิมกลับมา</>}
        visual={<WhoInRoom step="trace" highlight="tags" />}
      />

      <Explain
        id="49-005"
        section={T1}
        phase="parts"
        title={<>ต่อไป: 7 สไลด์ของ fetchSockets</>}
        body={<>ดูหน้าตาคำสั่งก่อน แล้วไล่ทีละส่วนตามเลขในภาพ: server สองสไลด์, <C>.in(ห้อง)</C>, <C>.fetchSockets()</C>, <C>await</C> และ <C>data</C></>}
        visual={<WhoInRoom step="numbered" />}
      />

      <Anatomy
        id="49-006"
        section={T1}
        phase="parts"
        title={<>คำสั่งเดียว 3 ส่วน: this.server.in(&lt;ชื่อห้อง&gt;).fetchSockets()</>}
        pieces={[
          { text: 'this.server', n: 1 },
          { text: '.in(<ชื่อห้อง>)', n: 2 },
          { text: '.fetchSockets()', n: 3 },
        ]}
        items={[
          <>ที่ถือ socket ทุกตัว</>,
          <>ห้องที่เลือก</>,
          <>ขอ socket ของห้องนั้น</>,
        ]}
      />

      <Explain
        id="49-007"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 1 this.server: ของที่ให้มาแล้ว</>}
        body={<><C>this.server</C> คือ field ที่ <C>@WebSocketServer()</C> ใส่ให้ (บท 34) พร้อม type <C>Namespace</C> เราไม่ต้องสร้างเอง</>}
        visual={<WhoInRoom step="trace" highlight="server" />}
      />

      <Explain
        id="49-008"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 1 (ต่อ) มันถือ socket ทุกตัว</>}
        body={<>namespace นี้ถือ socket ทุกตัวที่ต่อเข้า <C>/lesson49</C> ทั้งห้อง general และ other ยังไม่แยกห้อง</>}
        visual={<WhoInRoom step="trace" highlight="all" />}
      />

      <Explain
        id="49-009"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 2 .in(&lt;ชื่อห้อง&gt;): เลือกห้องที่จะถาม</>}
        body={<><C>in</C> เลือกห้องเดียวเหมือน <C>to</C> ของบท 37 ต่างกันที่ <C>to</C> ใช้ส่ง ส่วน <C>in</C> ใช้ถาม</>}
        visual={<WhoInRoom step="trace" highlight="room" />}
      />

      <Explain
        id="49-010"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 3 .fetchSockets(): ขอ socket ของห้องนั้น</>}
        body={<>คืน <B>Promise</B> ของ array ที่เป็น socket แต่ละตัวมี <C>id</C> และ <C>data</C> ไม่ใช่ชื่อคน</>}
        visual={<WhoInRoom step="trace" highlight="arrow" />}
      />

      <Explain
        id="49-011"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 4 await: รอรายการมาก่อน</>}
        body={<><C>fetchSockets</C> คืน <B>Promise</B> จึงต้อง <C>await</C> ก่อนอ่านหรือส่งกลับ ถ้าไม่รอจะได้ Promise มาทั้งก้อน</>}
        visual={<WhoInRoom step="trace" highlight="reply" />}
      />

      <Explain
        id="49-012"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 5 แต่ละ socket มี data ติดมา</>}
        body={<>ชื่อถูกเก็บไว้กับ socket ตั้งแต่ตอนต่อ (บท 43) จึงติดมากับ socket ทุกตัว ตัวที่ถามเองก็อยู่ในรายชื่อนั้น</>}
        visual={<WhoInRoom step="trace" highlight="data" />}
      />

      <Example
        id="49-013"
        section={T1}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: room:count</>}
        body={<>ไม่มี <C>.in(ห้อง)</C> จึงนับทุก socket ที่ต่ออยู่ มีสอง socket ต่ออยู่ ผลรันจริงจึงได้ 2</>}
        snippet="example"
        lines={[[21, 25]]}
        highlight={[[24, 24]]}
      />

      <Explain
        id="49-014"
        section={T1}
        phase="watchout"
        title={<>ต่อไป: 4 ข้อที่พลาดได้ง่าย</>}
        body={<>4 สไลด์ต่อไปอ่านตามลำดับนี้: อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={['อาการ', 'สาเหตุ', 'วิธีแก้']} />}
      />

      <Error
        id="49-015"
        section={T1}
        phase="watchout"
        title={<>ลืม await หน้า fetchSockets()</>}
        symptom={<><C>room:count</C> ตอบ <C>undefined</C></>}
        cause={<>อ่าน <C>.length</C> ของ Promise ไม่ใช่ของ array</>}
        fix={<>ใส่ <C>await</C> ก่อนใช้ผลลัพธ์</>}
        visual={<WhoInRoom step="trace" wrong="promise" />}
      />

      <Error
        id="49-016"
        section={T1}
        phase="watchout"
        title={<>ไม่ได้เลือกห้องก่อนถาม</>}
        symptom={<>รายชื่อมี ploy ที่อยู่ห้องอื่นติดมาด้วย</>}
        cause={<>ไม่มี <C>.in(ห้อง)</C> จึงคืนทุก socket ของ namespace</>}
        fix={<>เลือกห้องก่อนเรียก <C>fetchSockets()</C></>}
        visual={<WhoInRoom step="trace" wrong="noroom" />}
      />

      <Error
        id="49-017"
        section={T1}
        phase="watchout"
        title={<>เอา socket.id แทนชื่อคน</>}
        symptom={<>รายชื่อเป็นรหัสยาว ๆ แทนชื่อ</>}
        cause={<>หยิบ <C>id</C> จาก socket ที่ได้มา</>}
        fix={<>อ่านค่าที่เก็บไว้กับ socket ตั้งแต่ตอนต่อ</>}
        visual={<WhoInRoom step="trace" wrong="id" />}
      />

      <Error
        id="49-018"
        section={T1}
        phase="watchout"
        title={<>id เปลี่ยนทุกครั้งที่ต่อใหม่</>}
        symptom={<>รีเฟรชแล้วคนเดิมกลายเป็นคนใหม่</>}
        cause={<><C>socket.id</C> ถูกสร้างใหม่ทุกครั้งที่ต่อ</>}
        fix={<>เก็บชื่อไว้ที่ socket ไม่ใช่ id</>}
        visual={<WhoInRoom step="trace" wrong="reconnect" />}
      />

      <Summary
        id="49-019"
        section="Closing"
        title={<>ทำได้แล้ว</>}
        items={[
          <><C>server.in(ห้อง).fetchSockets()</C> คืน socket ของห้องนั้น</>,
          <><C>await</C> ให้ได้รายการก่อน</>,
          <>อ่านชื่อจาก <C>data</C> ของแต่ละตัว</>,
        ]}
        visual={<WhoInRoom step="trace" />}
      />

      <Summary
        id="49-020"
        section="Closing"
        title={<>บทถัดไป: รู้ห้องก่อนสายหลุด</>}
        items={[
          <>บท 50: รู้ห้องก่อนสายหลุด</>,
          <>แบบฝึก: <C>lessons/49-chat-members</C></>,
        ]}
        visual={<WhoInRoom step="trace" highlight="tags" />}
      />

      <Sources
        id="49-021"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://socket.io/docs/v4/server-api/#namespacefetchsockets">Socket.IO Documentation: Server API — namespace.fetchSockets()</A>,
          <A href="https://socket.io/docs/v4/server-api/#namespaceinroom">Socket.IO Documentation: Server API — namespace.in(room)</A>,
          <A href="https://socket.io/docs/v4/server-instance/#fetchsockets">Socket.IO Documentation: The Server instance — fetchSockets</A>,
          <A href="https://socket.io/docs/v4/server-socket-instance/#socketdata">Socket.IO Documentation: The Socket instance — socket.data</A>,
        ]}
      />
      </Deck>
    </>
  );
}
