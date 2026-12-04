import { A, Anatomy, B, C, Cover, Deck, Error, Example, Explain, Flow, Sources, Summary } from '../components';
import { RoomRejoin } from '../visuals/part-51';
import { listings, meta, outputs } from './part-51.data';

const T = 'rejoin หลัง reconnect';

export default function Part51() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="51-001"
        section="Opening"
        title={<>{meta.title}</>}
        body={<>จบบทนี้: ให้ client กลับเข้าห้องเดิมเองหลังสายหลุดและต่อใหม่ — เรียกงานนี้ว่า <B>rejoin</B></>}
      />

      <Explain
        id="51-002"
        section="Opening"
        title={<>บทที่แล้วจบตรงไหน</>}
        body={<>ตอน <C>disconnecting</C> ห้อง <C>general</C> ยังอยู่ พอ <C>disconnect</C> socket ออกจากทุกห้อง; บทนี้เริ่มจากห้องที่ว่าง</>}
        visual={<RoomRejoin step="bridge" />}
      />

      <Explain
        id="51-003"
        section={T}
        phase="know"
        title={<>ต่อใหม่ได้ id ใหม่ ยังอยู่นอกห้อง</>}
        body={<>Socket.IO ต่อใหม่เอง แต่ server ได้ connection ใหม่: id ใหม่ ไม่อยู่ใน <C>general</C>; เหมือนโทรกลับแล้วห้องเดิมจำเราไม่ได้</>}
        visual={<RoomRejoin step="newid" />}
      />

      <Explain
        id="51-004"
        section={T}
        phase="know"
        title={<>connect มาอีกครั้ง คือจังหวะกลับเข้าห้อง</>}
        body={<>client ได้ event <C>connect</C> ทุกครั้งที่ต่อติด ทั้งครั้งแรกและหลังต่อใหม่; ใช้จังหวะนี้เป็นสัญญาณกลับเข้าห้อง</>}
        visual={<RoomRejoin step="connect" />}
      />

      <Explain
        id="51-005"
        section={T}
        phase="parts"
        title={<>ต่อไป: 3 ส่วนของ rejoin</>}
        body={<>3 สไลด์ต่อไปดูทีละส่วนตามเลขในภาพ: event <C>connect</C>, ห้องที่จำไว้ และส่ง <C>room:join</C> อีกครั้ง</>}
        visual={<RoomRejoin step="full" dots />}
      />

      <Anatomy
        id="51-006"
        section={T}
        phase="parts"
        title={<>ส่วนที่ 1 event connect: มาทุกครั้งที่ต่อติด</>}
        pieces={[
          { text: 'socket', n: 1 },
          { text: '.on(', n: 2 },
          { text: "'connect'", n: 3 },
          { text: ', listener)', n: 4 },
        ]}
        items={[
          <><C>socket</C>: สายที่เก็บใน store</>,
          <><C>.on</C>: ฟังทุกครั้ง</>,
          <><C>'connect'</C>: ครั้งแรกและหลังต่อใหม่</>,
          <><C>listener</C>: ทำอะไรตอนต่อติด</>,
        ]}
      />

      <Explain
        id="51-007"
        section={T}
        phase="parts"
        title={<>ส่วนที่ 2 ห้องที่จำไว้ใน store</>}
        body={<>ตอน <C>join</C> สำเร็จ โค้ดที่ให้มาเก็บชื่อห้องไว้ใน <C>room</C>; ถ้า <C>room</C> ว่าง แปลว่ายังไม่มีห้องที่จำไว้; พอต่อใหม่ store ยังอยู่</>}
        visual={<RoomRejoin step="full" highlight="room" />}
      />

      <Explain
        id="51-008"
        section={T}
        phase="parts"
        title={<>ส่วนที่ 3 ส่ง room:join อีกครั้ง</>}
        body={<><C>connect</C> มาอีกครั้ง: ถ้า <C>room</C> มีค่า ก็ส่ง <C>room:join</C> ด้วยห้องนั้น; server ไม่ต้องแก้ เพราะ <C>client.join</C> รับ socket ใหม่</>}
        visual={<RoomRejoin step="full" highlight="join" />}
      />

      <Example
        id="51-009"
        section={T}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: join แล้วจำห้อง</>}
        body={<>ส่ง <C>room:join</C> แล้วเก็บห้องที่ได้ลง <C>room</C>; ผลรันจริงพิมพ์ ack กับชื่อห้อง</>}
        snippet="joinExample"
        lines={[[37, 41]]}
        highlight={[[39, 39]]}
      />

      <Explain
        id="51-010"
        section={T}
        phase="watchout"
        title={<>ต่อไป: ข้อผิดพลาดที่ทำให้ไม่ได้กลับเข้าห้อง</>}
        body={<>สไลด์ถัดไปอ่านตามลำดับ: อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={['อาการ', 'สาเหตุ', 'วิธีแก้']} />}
      />

      <Error
        id="51-011"
        section={T}
        phase="watchout"
        title={<>ใช้ <C>once</C> แทน <C>on</C></>}
        symptom={<>ต่อใหม่แล้ว แต่ข้อความในห้องไม่มา</>}
        cause={<><C>once</C> ฟังแค่ connect ครั้งแรก รอบต่อใหม่จึงไม่ rejoin</>}
        fix={<>ใช้ <C>on</C> ฟังทุกครั้งที่ต่อติด</>}
        visual={<RoomRejoin step="full" wrong="once" />}
      />

      <Summary
        id="51-012"
        section="Closing"
        title={<>ทำได้แล้ว คอร์สจบแล้ว</>}
        items={[
          <>กลับเข้าห้องเดิมได้เองหลังต่อใหม่</>,
          <><C>connect</C> มาทุกครั้งที่ต่อติด; ใช้ <C>on</C></>,
          <>บทถัดไป: ไม่มี — คอร์สจบแล้ว</>,
          <>แบบฝึก: <C>lessons/51-chat-rejoin</C></>,
        ]}
        visual={<RoomRejoin step="full" />}
      />

      <Sources
        id="51-013"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://socket.io/docs/v4/client-socket-instance/#connect">Socket.IO Documentation: The Socket instance — connect</A>,
          <A href="https://socket.io/docs/v4/rooms/#disconnection">Socket.IO Documentation: Rooms — Disconnection</A>,
          <A href="https://socket.io/docs/v4/listening-to-events/#eventemitter-methods">Socket.IO Documentation: Listening to events — socket.on and socket.once</A>,
        ]}
      />
    </Deck>
  );
}
