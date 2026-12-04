import { A, Anatomy, B, C, Cover, Deck, Error, Example, Explain, Flow, Sources, Summary } from '../components';
import { RoomBoard } from '../visuals/part-36';
import { listings, meta, outputs } from './part-36.data';

const TOPIC = 'ห้อง: เข้าและออก';

export default function Part36() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="36-001"
        section="Opening"
        title={<>เข้าห้องและออกจากห้อง</>}
        body={<>จบบทนี้: ให้ socket ของผู้ใช้เข้าห้อง red/blue และออกจากห้องได้ และรู้ว่าห้องอยู่ที่ server</>}
      />

      <Explain
        id="36-002"
        section="Opening"
        title={<>ส่งถึงทุกคนได้แล้ว</>}
        body={<>บท 34–35 ให้ server ส่งถึงทุก socket และยกเว้นตัวที่ส่งได้ แต่ยังเลือกไม่ได้ว่าจะส่งถึงกลุ่มไหน</>}
        visual={<RoomBoard step="all" />}
      />

      <Explain
        id="36-003"
        section={TOPIC}
        phase="know"
        title={<>ห้องคือรายชื่อ socket ที่ server จดไว้</>}
        body={<>ห้องอยู่ที่ server ไม่ใช่ browser: server เก็บรายชื่อว่า socket ไหนอยู่ห้องไหน พอ <C>socket #d</C> เข้าห้อง <C>red</C> ชื่อก็อยู่ใน <C>red</C></>}
        visual={<RoomBoard step="join" />}
      />

      <Explain
        id="36-004"
        section={TOPIC}
        phase="know"
        title={<>socket เดียวอยู่หลายห้องได้</>}
        body={<>เข้าห้องใหม่ไม่ได้ย้ายออกจากห้องเดิม <C>socket #c</C> จึงอยู่ทั้ง <C>red</C> และ <C>blue</C> พร้อมกันได้ ต่างจากคนที่เข้าห้องประชุมได้ทีละห้อง</>}
        visual={<RoomBoard step="overlap" />}
      />

      <Explain
        id="36-005"
        section={TOPIC}
        phase="parts"
        title={<>ต่อไป: 4 ส่วนของ join และ leave</>}
        body={<>4 สไลด์ต่อไปดูทีละส่วนตามลำดับ: <C>client</C>, <C>.join</C>, ชื่อห้อง และ <C>.leave</C></>}
        visual={<Flow steps={['client', '.join', 'ชื่อห้อง', '.leave']} />}
      />

      <Explain
        id="36-006"
        section={TOPIC}
        phase="parts"
        title={<>ส่วนที่ 1 client: socket ของคนส่ง</>}
        body={<>ใน <C>server.ts</C> ตัวแปร <C>client</C> คือ socket ของคนที่ส่ง event มา ไม่ใช่ browser และไม่ใช่ socket ทุกตัว</>}
        visual={<RoomBoard step="rooms" highlight="client" />}
      />

      <Anatomy
        id="36-007"
        section={TOPIC}
        phase="parts"
        title={<>ส่วนที่ 2 .join: เพิ่ม socket เข้าห้อง</>}
        pieces={[
          { text: 'client', n: 1 },
          { text: '.join', n: 2 },
          { text: '(<ชื่อห้อง>)', n: 3 },
        ]}
        items={[
          <>socket ของคนที่ส่ง event มา</>,
          <>เพิ่มเข้าห้อง ไม่ได้ย้ายออก; ซ้ำก็ชื่อเดียว</>,
          <>ชื่อห้อง เป็น <C>string</C> อะไรก็ได้</>,
        ]}
      />

      <Explain
        id="36-008"
        section={TOPIC}
        phase="parts"
        title={<>ส่วนที่ 3 ชื่อห้อง: string ที่เราตั้งเอง</>}
        body={<>ไม่มีทะเบียนห้อง ใช้ชื่อเดียวกันคือห้องเดียวกัน ห้องเกิดตอนมีคนเข้าและหายเมื่อคนสุดท้ายออก</>}
        visual={<RoomBoard step="rooms" highlight="name" />}
      />

      <Explain
        id="36-009"
        section={TOPIC}
        phase="parts"
        title={<>ส่วนที่ 4 .leave: ถอด socket ออกจากห้อง</>}
        body={<>leave เอาออกจากห้องนั้นห้องเดียว สายยังต่อและห้องอื่นยังอยู่</>}
        visual={<RoomBoard step="leave" highlight="leave" />}
      />

      <Example
        id="36-010"
        section={TOPIC}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: ดูรายชื่อห้อง</>}
        body={<><C>client.rooms</C> เป็น <C>Set</C> ของชื่อห้องที่ socket อยู่ ทุก socket เข้าห้องชื่อ id ตัวเองให้เองตอนต่อ ตัวอย่างกรองห้องนั้นออก</>}
        snippet="example"
        lines={[[14, 18]]}
        highlight={[[17, 17]]}
      />

      <Explain
        id="36-011"
        section={TOPIC}
        phase="watchout"
        title={<>ต่อไป: 2 ความเข้าใจผิดเรื่องห้อง</>}
        body={<>2 สไลด์ต่อไปอ่านตามลำดับ: อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={['อาการ', 'สาเหตุ', 'วิธีแก้']} />}
      />

      <Error
        id="36-012"
        section={TOPIC}
        phase="watchout"
        title={<>เรียก join จาก browser</>}
        symptom={<>เรียก join แล้วได้ TypeError</>}
        cause={<><C>join</C>/<C>leave</C> มีอยู่บน Socket ฝั่ง server</>}
        fix={<>browser emit event แล้ว server จัดการห้อง</>}
        visual={<RoomBoard step="rooms" wrong="browser" />}
      />

      <Error
        id="36-013"
        section={TOPIC}
        phase="watchout"
        title={<>leave คือการตัดสาย</>}
        symptom={<>ออกจากห้องแล้วคิดว่าหลุด แต่ยังคุยกับ server ได้</>}
        cause={<>leave แค่ถอดชื่อออกจากห้อง สายยังเปิดอยู่</>}
        fix={<><C>leave</C> เปลี่ยนห้อง; <C>disconnect</C> ตัดสาย (บท 18)</>}
        visual={<RoomBoard step="leave" wrong="disconnect" />}
      />

      <Summary
        id="36-014"
        section="Closing"
        title={<>ทำได้แล้ว และบทถัดไป</>}
        items={[
          <>ให้ socket เข้า/ออกห้อง red/blue ได้</>,
          <>ห้องอยู่ที่ server; <C>join</C> ไม่ย้ายออกจากห้องเดิม</>,
          <><B>บท 37</B>: ส่งเข้าห้อง</>,
          <>แบบฝึก: <C>lessons/36-join-leave</C></>,
        ]}
        visual={<RoomBoard step="join" />}
      />

      <Sources
        id="36-015"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://socket.io/docs/v4/rooms/">Socket.IO Documentation: Rooms</A>,
          <A href="https://socket.io/docs/v4/server-api/#socketjoinroom">Socket.IO Documentation: Server API — socket.join(room)</A>,
          <A href="https://socket.io/docs/v4/server-api/#socketleaveroom">Socket.IO Documentation: Server API — socket.leave(room)</A>,
          <A href="https://socket.io/docs/v4/server-api/#socketrooms">Socket.IO Documentation: Server API — socket.rooms</A>,
        ]}
      />
    </Deck>
  );
}
