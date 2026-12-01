import { A, Anatomy, B, C, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { RoomRejoin } from '../visuals/part-50';
import { listings, meta, outputs } from './part-50.data';

const TOPIC = 'rejoin หลัง reconnect';

export default function Part50() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="50-001"
        section="Opening"
        title={<>{meta.title}</>}
        body={<>สายกลับมาแล้ว ทำยังไงให้ได้ข้อความในห้องอีก?</>}
      />

      <Objectives
        id="50-002"
        section="Opening"
        title={<>จบบทนี้คุณจะ…</>}
        items={[
          <>อธิบายได้ว่าทำไมต่อใหม่แล้วยังอยู่นอกห้อง</>,
          <>ให้ client กลับเข้าห้องเดิมเมื่อต่อใหม่สำเร็จ</>,
        ]}
      />

      <Topic
        id="50-003"
        section={TOPIC}
        title={<>{TOPIC}</>}
        body={<>ต่อสายกลับมาแล้ว ขอเข้าห้องเดิมอีกครั้ง</>}
        visual={<RoomRejoin />}
      />

      <Explain
        id="50-004"
        section={TOPIC}
        phase="know"
        title={<>สายใหม่ได้ id ใหม่</>}
        body={<>พอสายหลุด socket เดิมออกจากห้อง <C>general</C> พอต่อใหม่ในบทนี้ socket ได้ <B>id ใหม่</B> และยังอยู่นอกห้อง</>}
        visual={<RoomRejoin mode="connected" />}
      />

      <Explain
        id="50-005"
        section={TOPIC}
        phase="know"
        title={<>ใช้ชื่อห้องที่หน้าเว็บจำไว้</>}
        body={<>เมื่อ <C>connect</C> มาอีกครั้ง client ขอเข้า <C>general</C> ซ้ำ พอ server เพิ่ม id ใหม่เข้าห้อง ก็รับข้อความสดได้อีก</>}
        visual={<RoomRejoin mode="rejoined" />}
      />

      <Anatomy
        id="50-006"
        section={TOPIC}
        phase="parts"
        title={<>ฟังทุกครั้งที่ต่อติด</>}
        pieces={[
          { text: 'socket.on(' },
          { text: "'connect'", n: 1 },
          { text: ', ' },
          { text: 'handler', n: 2 },
          { text: ')' },
        ]}
        items={[
          <>event ที่มาทั้งตอนต่อติดครั้งแรกและตอนต่อใหม่สำเร็จ</>,
          <>ฟังก์ชันที่เรียกทุกครั้งที่ได้ event นี้</>,
        ]}
      />

      <Example
        id="50-007"
        section={TOPIC}
        phase="example"
        title={<>เข้าห้อง general แล้วจำชื่อไว้</>}
        body={<>ส่ง <C>room:join</C> แล้วได้ <C>ack</C> ว่าเข้า <C>general</C> จากนั้นเก็บชื่อห้องไว้ใน <C>room</C></>}
        snippet="joinExample"
        lines={[[37, 41]]}
        highlight={[[39, 39]]}
      />

      <Error
        id="50-008"
        section={TOPIC}
        phase="watchout"
        title={<>ใช้ once แล้วพลาด connect รอบถัดไป</>}
        symptom={<>ต่อติดแล้ว แต่ยังอยู่นอกห้อง</>}
        cause={<><C>once</C> ฟังแค่ตอนต่อติดครั้งแรก</>}
        fix={<>ใช้ <C>on</C> เพื่อฟังทุกครั้งที่ต่อติด</>}
        visual={<RoomRejoin mode="once" />}
      />

      <Steps
        id="50-009"
        section="Closing"
        title={<>ลงมือทำบท 50</>}
        items={[
          <>เปิด <C>lessons/50-chat-rejoin/client.ts</C> บรรทัด 33</>,
          <>ใต้ 👉 ลบ <C>todo(1)</C> แล้วทำข้อ 1</>,
          <>รัน <C>pnpm chapter 50</C></>,
          <>คำสั่งเข้าห้องฝั่ง server ให้มาแล้ว</>,
        ]}
      />

      <Output
        id="50-010"
        section="Closing"
        title={<>ก่อนทำ ข้อ 1 ยังไม่ทำ</>}
        body={<>ผลรันจริงบน branch main</>}
        snippet="runMain"
      />

      <Output
        id="50-011"
        section="Closing"
        title={<>ทำเสร็จ ข้อ 1 ผ่าน</>}
        body={<>หลังต่อใหม่ก็รับข้อความจากห้องเดิมได้</>}
        snippet="runSolutions"
      />

      <Summary
        id="50-012"
        section="Closing"
        title={<>จาก HTTP ถึงแชทจริง</>}
        items={[
          <>HTTP, polling, WebSocket</>,
          <>ต่อสายด้วย Socket.IO</>,
          <>ส่ง event แล้วรอ ack</>,
          <>ส่งหาหลายคนด้วยห้อง</>,
          <>แชทจริง มีตัวตน ประวัติ และ rejoin</>,
          <>ต่อไปลองทำแชทของคุณเอง</>,
        ]}
      />

      <Sources
        id="50-013"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://socket.io/docs/v4/client-socket-instance/#connect">Socket.IO · connect และ socket.id</A>,
          <A href="https://socket.io/docs/v4/rooms/#disconnection">Socket.IO · ห้องเมื่อสายหลุด</A>,
          <A href="https://socket.io/docs/v4/listening-to-events/#eventemitter-methods">Socket.IO · on และ once</A>,
        ]}
      />
    </Deck>
  );
}
