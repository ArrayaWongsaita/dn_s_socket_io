import { A, Anatomy, B, C, Cover, Deck, Error, Example, Explain, Flow, Sources, Summary } from '../components';
import { RoomDeparture } from '../visuals/part-50';
import { listings, meta, outputs } from './part-50.data';

const TOPIC = 'disconnecting: รู้ห้องก่อนสายหลุด';

export default function Part50() {
  return (
    <>
      <style>{`
        .rs-phone [data-slide="50-009"] .rs-code { padding-inline: 0.45em; }
        .rs-phone [data-slide="50-009"] .rs-row { padding-right: 0; }
        .rs-phone [data-slide="50-009"] .rs-ln { min-width: 1.3em; margin-right: 0.45em; }
        .rs-phone [data-slide="50-009"] .rs-src { white-space: normal; overflow-wrap: anywhere; }
      `}</style>
      <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
        <Cover
        id="50-001"
        section="Opening"
        title={<>รู้ห้องก่อนสายหลุด</>}
        body={<>จบบทนี้: บอกได้ว่าสายที่กำลังจะหลุดอยู่ห้องไหนด้วย <C>disconnecting</C> และบอกทุกห้องแชทที่เหลือได้</>}
      />

      <Explain
        id="50-002"
        section="Opening"
        title={<>สิ่งที่คุณเพิ่งทำได้</>}
        body={<>server ถามห้อง <C>general</C> ด้วย <C>fetchSockets</C> ได้ dao, bob และ b; ทุกสายยังต่ออยู่</>}
        visual={<RoomDeparture step="known" />}
      />

      <Explain
        id="50-003"
        section={TOPIC}
        phase="know"
        title={<>disconnecting: ตอนที่ห้องยังอยู่</>}
        body={<>สายของ b กำลังจะหลุด; server ได้ event <C>disconnecting</C> ก่อน b ออกจากห้อง <C>general</C></>}
        visual={<RoomDeparture step="trace" />}
      />

      <Explain
        id="50-004"
        section={TOPIC}
        phase="know"
        title={<>disconnect: หลัง rooms ว่างแล้ว</>}
        body={<>พอถึง <C>disconnect</C>, b ออกจากทุกห้องแล้ว; <C>client.rooms</C> เหลือ 0 ห้อง</>}
        visual={<RoomDeparture step="after" />}
      />

      <Explain
        id="50-005"
        section={TOPIC}
        phase="parts"
        title={<>ต่อไป: 3 ส่วนของ disconnecting</>}
        body={<>3 สไลด์ต่อไป: ฟัง event, อ่าน rooms ตอนนี้, แล้วบอกคนที่เหลือ</>}
        visual={<RoomDeparture step="numbered" />}
      />

      <Anatomy
        id="50-006"
        section={TOPIC}
        phase="parts"
        title={<>ส่วนที่ 1 ฟัง disconnecting บน socket</>}
        pieces={[
          { text: 'client.on(' },
          { text: "'disconnecting'", n: 1 },
          { text: ', () => { … })', n: 2 },
        ]}
        items={[
          <>event ที่ได้ก่อนออกจากห้อง</>,
          <>ฟังก์ชันที่รันตอนนั้น</>,
        ]}
        notice={<>ใน <C>handleConnection</C>; ไม่ใช่ <C>handleDisconnect</C></>}
      />

      <Explain
        id="50-007"
        section={TOPIC}
        phase="parts"
        title={<>ส่วนที่ 2 rooms ยังอยู่ครบ</>}
        body={<><C>client.rooms</C> (บท 36) เป็น <C>Set</C> ของชื่อห้อง; ตอน <C>disconnecting</C> ยังมี <C>general</C> กับห้องชื่อ id เป็นห้องส่วนตัว ไม่ใช่ห้องแชท</>}
        visual={<RoomDeparture step="rooms" />}
      />

      <Explain
        id="50-008"
        section={TOPIC}
        phase="parts"
        title={<>ส่วนที่ 3 บอกทุกห้อง ยกเว้นห้อง id</>}
        body={<>บอกห้องที่เหลือด้วย event <C>chat:left</C> ผ่าน <C>client.to(room).emit</C> (บท 37) — ไม่รวม b; อยู่หลายห้องก็วนทุกห้อง</>}
        visual={<RoomDeparture step="send" />}
      />

      <Example
        id="50-009"
        section={TOPIC}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: handleDisconnect</>}
        body={<>b เข้า <C>general</C> แล้วตัดสาย; ตัวอย่างนี้คือตอน <C>disconnect</C> ที่ rooms ว่างแล้ว — ไม่ใช่ที่เขียนคำตอบ</>}
        snippet="example"
        lines={[[27, 29]]}
        highlight={[[28, 28]]}
      />

      <Explain
        id="50-010"
        section={TOPIC}
        phase="watchout"
        title={<>ต่อไป: 2 ข้อผิดพลาดตอนหลุด</>}
        body={<>2 สไลด์ต่อไปอ่านตามลำดับ: อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={['อาการ', 'สาเหตุ', 'วิธีแก้']} />}
      />

      <Error
        id="50-011"
        section={TOPIC}
        phase="watchout"
        title={<>อ่าน rooms ตอน disconnect</>}
        symptom={<><C>client.rooms</C> ว่าง</>}
        cause={<>Socket.IO พา b ออกจากทุกห้องแล้ว</>}
        fix={<>อ่านตอน <C>disconnecting</C></>}
        visual={<RoomDeparture step="wrongAfter" />}
      />

      <Error
        id="50-012"
        section={TOPIC}
        phase="watchout"
        title={<>ส่งบอกทุกคนแทนที่จะส่งทีละห้อง</>}
        symptom={<>คนที่ไม่ได้อยู่ในห้องก็ได้ <C>chat:left</C></>}
        cause={<><C>server.emit</C> ส่งถึงทุกคน</>}
        fix={<>ส่งเข้าห้องแชทที่ b อยู่ทีละห้อง</>}
        visual={<RoomDeparture step="wrongAll" />}
      />

      <Summary
        id="50-013"
        section="Closing"
        title={<>ทำได้แล้ว และบทถัดไป</>}
        items={[
          <>อ่านห้องตอน <C>disconnecting</C> และบอกทุกห้องได้</>,
          <><B>บท 51</B>: กลับมาเข้าห้องเดิมหลัง reconnect</>,
          <>แบบฝึก: <C>lessons/50-chat-disconnecting</C></>,
        ]}
        visual={<RoomDeparture step="after" />}
      />

      <Sources
        id="50-014"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://socket.io/docs/v4/rooms/#disconnection">Socket.IO Documentation: Rooms — Disconnection</A>,
          <A href="https://socket.io/docs/v4/server-socket-instance/#disconnecting">Socket.IO Documentation: The Socket instance — disconnecting</A>,
          <A href="https://socket.io/docs/v4/server-socket-instance/#socketrooms">Socket.IO Documentation: The Socket instance — socket.rooms</A>,
        ]}
      />
      </Deck>
    </>
  );
}
