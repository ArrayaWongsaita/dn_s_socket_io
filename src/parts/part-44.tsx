import { A, Anatomy, B, C, Code, Cover, Deck, Error, Example, Explain, Flow, Sources, Summary } from '../components';
import { RoomJoin } from '../visuals/part-44';
import { listings, meta, outputs } from './part-44.data';

const TOPIC = 'room:join พร้อม ack';

export default function Part44() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="44-001"
        section="Opening"
        title={<>เข้าห้องแชทพร้อม ack</>}
        body={<>จบบทนี้: ให้แท็บขอเข้าห้องแชทด้วย <C>room:join</C> แล้วรู้จาก <C>ack</C> ว่าเข้าห้องไหนสำเร็จ</>}
      />

      <Explain
        id="44-002"
        section="Opening"
        title={<>สิ่งที่คุณมีอยู่แล้ว</>}
        body={<>บท 43 ให้ทุกสายมีชื่อใน <C>socket.data</C> · บท 36 ให้ server พา socket เข้าห้องได้ · แต่ browser ไม่เห็นห้อง จึงไม่รู้ว่าเข้าหรือยัง</>}
        visual={<RoomJoin step="known" />}
      />

      <Explain
        id="44-003"
        section={TOPIC}
        phase="know"
        title={<>room:join: ขอเข้าห้อง แล้วได้คำตอบกลับมา</>}
        body={<>แท็บส่งชื่อห้องไปกับ <C>room:join</C> · server พา socket เข้าห้องนั้น แล้ว <C>return</C> คำตอบกลับมา เรียกว่า <B>ack</B> ของห้อง</>}
        visual={<RoomJoin step="full" highlight="ask" />}
      />

      <Explain
        id="44-004"
        section={TOPIC}
        phase="parts"
        title={<>ต่อไป: 4 ส่วนของ room:join</>}
        body={<>4 สไลด์ต่อไปดูทีละส่วน: ชื่อ event · ข้อมูลที่ไปด้วย · การเข้าห้อง · คำตอบที่กลับมา</>}
        visual={<RoomJoin step="numbered" />}
      />

      <Explain
        id="44-005"
        section={TOPIC}
        phase="parts"
        title={<>ส่วนที่ 1 ชื่อ event: สองฝั่งต้องตรงกัน</>}
        body={<><C>emitWithAck('room:join', …)</C> ที่ browser = <C>@SubscribeMessage('room:join')</C> ที่ server; ชื่อไม่ตรง = ไม่มีใครรับ event</>}
        visual={<RoomJoin step="full" highlight="name" />}
      />

      <Anatomy
        id="44-006"
        section={TOPIC}
        phase="parts"
        title={<>ส่วนที่ 2 ข้อมูลที่ไปด้วย: ชื่อห้อง</>}
        pieces={[
          { text: '@MessageBody()', n: 1 },
          { text: ' room', n: 2 },
          { text: ': string', n: 3 },
        ]}
        items={[
          <>ข้อมูลที่มากับ event มาถึงพารามิเตอร์นี้</>,
          <>handler เอาไปใช้ต่อตอนเข้าห้อง</>,
          <>ชื่อห้องเป็น string ตัวเดียว ไม่ใช่ object</>,
        ]}
      />

      <Anatomy
        id="44-007"
        section={TOPIC}
        phase="parts"
        title={<>ส่วนที่ 3 client.join: พา socket เข้าห้อง</>}
        pieces={[
          { text: 'client', n: 1 },
          { text: '.join(', n: 2 },
          { text: '<ชื่อห้อง>)', n: 3 },
        ]}
        items={[
          <>socket ของคนที่ส่ง event ไม่ใช่ browser (บท 36)</>,
          <>พาเข้าห้อง ไม่ได้ย้ายออกจากห้องเดิม</>,
          <>ชื่อห้องที่รับมาจาก <C>@MessageBody()</C></>,
        ]}
      />

      <Code
        id="44-008"
        section={TOPIC}
        phase="parts"
        title={<>ส่วนที่ 4 return: คำตอบกลับไปหาคนถาม</>}
        body={<>room:join ตอบ 2 อย่าง: สำเร็จไหม และห้องไหน · browser ไม่เห็นห้อง จึงรู้ได้เท่าที่ <C>ack</C> บอก · ตรงกับ <C>JoinAck</C> ใน client.ts</>}
        snippet="client"
        lines={[[6, 6]]}
      />

      <Example
        id="44-009"
        section={TOPIC}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: room:list ตอบรายชื่อห้อง</>}
        body={<>event อีกตัวในไฟล์เดียวกัน: handler ตอบรายชื่อห้อง และตัดห้องชื่อ socket id ออก (บท 36) · เพิ่งต่อจึงได้ <C>[]</C></>}
        snippet="server"
        lines={[[21, 25]]}
      />

      <Explain
        id="44-010"
        section={TOPIC}
        phase="watchout"
        title={<>ต่อไป: 2 ข้อผิดพลาดที่ ack กับห้องไม่ตรงกัน</>}
        body={<>สองสไลด์ต่อไปอ่านตามลำดับ: อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={['อาการ', 'สาเหตุ', 'วิธีแก้']} />}
      />

      <Error
        id="44-011"
        section={TOPIC}
        phase="watchout"
        title={<>ตอบว่าเข้าแล้ว แต่ไม่ได้เข้าห้อง</>}
        symptom={<><C>room:list</C> ยังว่างทั้งที่ ack ตอบ ok</>}
        cause={<>return ก่อน join หรือลืม join</>}
        fix={<>join ให้เสร็จก่อน แล้วจึง return</>}
        visual={<RoomJoin step="full" wrong="lie" />}
      />

      <Error
        id="44-012"
        section={TOPIC}
        phase="watchout"
        title={<>ไม่ return: browser รอจนหมดเวลา</>}
        symptom={<>แท็บขึ้น “หมดเวลารอคำตอบ” เมื่อครบ 4 วินาทีที่ client ตั้งไว้</>}
        cause={<>handler ไม่ return จึงไม่มี ack</>}
        fix={<>ต้อง return ค่าที่จะตอบเสมอ</>}
        visual={<RoomJoin step="full" wrong="silent" />}
      />

      <Summary
        id="44-013"
        section="Closing"
        title={<>ทำได้แล้ว และบทถัดไป</>}
        items={[
          <><C>room:join</C> พาแท็บเข้าห้องและได้ ack ของห้อง</>,
          <>ack ต้องมาหลัง join เสร็จแล้ว</>,
          <>บท 45: ส่งข้อความเข้าห้อง</>,
          <>แบบฝึก: <C>lessons/44-room-join</C></>,
        ]}
        visual={<RoomJoin step="full" />}
      />

      <Sources
        id="44-014"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://socket.io/docs/v4/rooms/">Socket.IO Documentation: Rooms</A>,
          <A href="https://socket.io/docs/v4/emitting-events/#acknowledgements">Socket.IO Documentation: Emitting events — Acknowledgements</A>,
          <A href="https://docs.nestjs.com/websockets/gateways">NestJS Documentation: Gateways</A>,
        ]}
      />
    </Deck>
  );
}
