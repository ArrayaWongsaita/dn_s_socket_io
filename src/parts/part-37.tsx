import { A, Anatomy, C, Compare, Cover, Deck, Error, Example, Explain, Flow, Sources, Summary } from '../components';
import { RoomSend } from '../visuals/part-37';
import { listings, meta, outputs } from './part-37.data';

const TOPIC = 'to(room): ส่งเข้าห้อง';

export default function Part37() {
  return (
    <>
      <style>{`
        .rs-phone [data-slide="37-010"] .rs-code { padding-inline: 0.45em; }
        .rs-phone [data-slide="37-010"] .rs-row { padding-right: 0; }
        .rs-phone [data-slide="37-010"] .rs-ln { min-width: 1.3em; margin-right: 0.45em; }
        .rs-phone [data-slide="37-010"] .rs-src { white-space: normal; overflow-wrap: anywhere; }
      `}</style>
      <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="37-001"
        section="Opening"
        title={<>ส่งเข้าห้อง</>}
        body={<>จบบทนี้: ส่ง event ให้ทุกแท็บในห้องที่เลือกด้วย <C>server.to(room).emit</C></>}
      />

      <Explain
        id="37-002"
        section="Opening"
        title={<>สิ่งที่คุณมีอยู่: ห้อง red กับ blue</>}
        body={<>บท 36 ให้ทุกแท็บเข้าห้อง red หรือ blue แล้ว server จดรายชื่อไว้ แต่ <C>server.emit</C> ยังส่งถึงทุก socket ไม่ว่าอยู่ห้องไหน</>}
        visual={<RoomSend step="known" />}
      />

      <Explain
        id="37-003"
        section={TOPIC}
        phase="know"
        title={<>to(room): ส่งครั้งเดียว ถึงห้องที่เลือก</>}
        body={<>server เลือกห้อง blue แล้วส่ง event <C>joined</C> (ตั้งชื่อเอง) ครั้งเดียว: ทุกแท็บใน blue ได้รับ red ไม่ได้รับ</>}
        visual={<RoomSend step="trace" />}
      />

      <Compare
        id="37-004"
        section={TOPIC}
        phase="know"
        title={<>ส่งทุกคน หรือห้องเดียว</>}
        left={<><C>server.emit</C> ถึงทุก socket</>}
        right={<><C>to('blue')</C> ถึงเฉพาะห้อง blue</>}
        takeaway={<><C>to</C> เลือกห้องก่อน <C>emit</C></>}
        visual={<RoomSend step="compare" />}
      />

      <Explain
        id="37-005"
        section={TOPIC}
        phase="parts"
        title={<>ต่อไป: 3 ส่วนของ to(room)</>}
        body={<>ดูทีละส่วนตามเลขในภาพ: <C>server</C>, <C>to(room)</C>, <C>emit</C></>}
        visual={<RoomSend step="numbered" />}
      />

      <Anatomy
        id="37-006"
        section={TOPIC}
        phase="parts"
        title={<>รูปเต็ม: server.to(room).emit</>}
        body={<>คำสั่งเดียว 3 ส่วนตามเลขในภาพ</>}
        pieces={[
          { text: 'server', n: 1 },
          { text: '.to(room)', n: 2 },
          { text: ".emit('event', data)", n: 3 },
        ]}
        items={[
          <>namespace ที่เริ่มส่ง</>,
          <>ห้องที่เลือก ยังไม่ส่ง</>,
          <>event กับ data ที่ส่ง</>,
        ]}
      />

      <Explain
        id="37-007"
        section={TOPIC}
        phase="parts"
        title={<>ส่วนที่ 1 server: namespace ที่ถือทุกห้อง</>}
        body={<><C>server</C> คือ namespace จาก <C>@WebSocketServer</C> (บท 34) ซึ่งเก็บ socket และรายชื่อห้องไว้</>}
        visual={<RoomSend step="trace" highlight="server" />}
      />

      <Explain
        id="37-008"
        section={TOPIC}
        phase="parts"
        title={<>ส่วนที่ 2 to(room): เลือกห้อง ยังไม่ส่ง</>}
        body={<><C>to('blue')</C> เลือกห้องจากรายชื่อที่ server จดไว้ ชื่อต้องตรงกับตอน join; ห้องว่างหรือชื่อผิด = ไม่มีใครได้</>}
        visual={<RoomSend step="trace" highlight="room" />}
      />

      <Explain
        id="37-009"
        section={TOPIC}
        phase="parts"
        title={<>ส่วนที่ 3 emit: ส่งเข้าห้อง</>}
        body={<><C>emit('joined', 'blue')</C> ส่ง event <C>joined</C> พร้อมข้อมูล <C>'blue'</C> ไปทุก socket ในห้องที่เลือก — ห้องอื่นไม่ได้รับ</>}
        visual={<RoomSend step="trace" highlight="emit" />}
      />

      <Example
        id="37-010"
        section={TOPIC}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: join แล้วแจ้ง joined</>}
        body={<>หลัง <C>client.join(room)</C> server ส่ง <C>joined</C> เข้าห้องนั้น ผลรันจริง: <C>joined ได้: blue</C></>}
        snippet="example"
        lines={[[28, 28], [30, 31]]}
        highlight={[[30, 30]]}
      />

      <Explain
        id="37-011"
        section={TOPIC}
        phase="watchout"
        title={<>ต่อไป: 2 ข้อผิดพลาดที่เงียบ</>}
        body={<>สองข้อนี้ไม่มี error ขึ้น แต่ผลที่ได้ไม่ใช่อย่างที่คิด อ่านทีละข้อ: อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={['อาการ', 'สาเหตุ', 'วิธีแก้']} />}
      />

      <Error
        id="37-012"
        section={TOPIC}
        phase="watchout"
        title={<>คนส่งก็ได้ joined ของตัวเอง</>}
        cause={<><C>to(room)</C> ถึงทุก socket รวมคนส่ง</>}
        fix={<>ใช้ <C>client.to(room).emit(...)</C> (socket ของคนส่ง) ส่งถึงห้องนั้นยกเว้นคนส่ง</>}
        visual={<RoomSend step="trace" wrong="sender" />}
      />

      <Error
        id="37-013"
        section={TOPIC}
        phase="watchout"
        title={<>to(room) อย่างเดียว ยังไม่ส่ง</>}
        symptom={<><C>server.to('blue')</C> แล้วไม่มีใครได้ joined</>}
        cause={<><C>to</C> เลือกห้อง ต้องต่อ <C>emit</C></>}
        fix={<>ต่อ <C>.emit('event', data)</C> ท้าย <C>server.to(...)</C></>}
        visual={<RoomSend step="trace" wrong="noemit" />}
      />

      <Summary
        id="37-014"
        section="Closing"
        title={<>ทำได้แล้ว และบทถัดไป</>}
        items={[
          <><C>to(room).emit</C> ถึงทุก socket ในห้อง</>,
          <>คนส่งก็ได้ · ห้องว่าง = เงียบ</>,
          <>บท 38: ส่งหาคนเดียวด้วย socket id</>,
          <>แบบฝึก: <C>lessons/37-to-room</C></>,
        ]}
        visual={<RoomSend step="trace" highlight="one" />}
      />

      <Sources
        id="37-015"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://socket.io/docs/v4/rooms/">Socket.IO Documentation: Rooms</A>,
          <A href="https://socket.io/docs/v4/server-api/#namespacetoroom">Socket.IO Documentation: Server API — namespace.to(room)</A>,
          <A href="https://docs.nestjs.com/websockets/gateways#server-and-namespace">NestJS Documentation: Gateways (Server and Namespace)</A>,
        ]}
      />
      </Deck>
    </>
  );
}
