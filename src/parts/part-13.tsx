import { A, Anatomy, B, C, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { ConnectTimeline } from '../visuals/part-13';
import { listings, meta, outputs } from './part-13.data';

const T1 = 'connect: รู้ว่าต่อติดแล้ว';

export default function Part13() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover id="13-001" section="Opening" title={<>รอ connect แล้วอ่าน socket.id</>} body={<>io() คืน socket ทันที · id มีค่าตอนต่อติดแล้วเท่านั้น</>} />

      <Objectives
        id="13-002"
        section="Opening"
        title={<>จบบทนี้คุณจะ…</>}
        items={[
          <><C>io()</C> คืน socket มาก่อนที่สายจะต่อติด</>,
          <>รอด้วย <C>once('connect')</C> แล้วจึงอ่าน <C>socket.id</C></>,
          <>id นี้เป็นของสายนี้ แท็บใหม่ก็ได้ id ใหม่</>,
        ]}
      />

      <Topic
        id="13-003"
        section={T1}
        title={<>{T1}</>}
        body={<>io() คืน socket มาแล้ว แต่กว่าจะต่อติดต้องรออีกสักครู่</>}
        visual={<ConnectTimeline />}
      />

      <Explain
        id="13-004"
        section={T1}
        phase="know"
        title={<>io() คืนมาแล้ว แต่ยังต่อไม่ติด</>}
        body={<>เรียก <C>io()</C> แล้วได้ socket มาเลย แต่ตอนนั้นสายยังไม่เปิด — <C>socket.id</C> ยังไม่มีค่า</>}
        visual={<ConnectTimeline focus="waiting" />}
      />

      <Explain
        id="13-005"
        section={T1}
        phase="know"
        title={<>event connect: ต่อติดแล้ว</>}
        body={<>พอต่อติด socket ส่ง event ชื่อ <C>connect</C> ออกมา ในฟังก์ชันที่ฟัง event นี้ <C>socket.id</C> มีค่าแล้ว</>}
        visual={<ConnectTimeline focus="event" />}
      />

      <Anatomy
        id="13-006"
        section={T1}
        phase="parts"
        title={<>ฟัง event connect ครั้งเดียว</>}
        pieces={[
          { text: 'socket', n: 1 },
          { text: '.once(', n: 2 },
          { text: "'connect'", n: 3 },
          { text: ', ' },
          { text: '() => { … }', n: 4 },
          { text: ')' },
        ]}
        items={[
          <>socket ที่ <C>io()</C> คืนมา (บท 12)</>,
          <><C>once</C> ฟังครั้งเดียว · <C>on</C> ฟังทุกครั้ง</>,
          <>ชื่อ event ที่รอ: <C>connect</C></>,
          <>ฟังก์ชันที่รันตอนนั้น — อ่าน id ที่นี่</>,
        ]}
      />

      <Explain
        id="13-007"
        section={T1}
        phase="parts"
        title={<>socket.id คือ id ของสายนี้</>}
        body={<>server ตั้ง id ให้ทุกสายที่ต่อเข้ามา แท็บใหม่ได้ id ใหม่ ต่อใหม่ก็ได้ id ใหม่อีก</>}
        visual={<ConnectTimeline focus="id" />}
      />

      <Example
        id="13-008"
        section={T1}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: openExample</>}
        body={<>ส่ง id ให้คนที่เรียกทันทีที่ต่อติด · ผลรันจริงบอกแค่ว่าได้ id มา</>}
        snippet="example"
        lines={[[25, 29]]}
        highlight={[[27, 27]]}
      />

      <Error
        id="13-009"
        section={T1}
        phase="watchout"
        title={<>อ่าน socket.id ทันทีหลัง io()</>}
        symptom={<>id ได้ <C>undefined</C> ข้อ 1 จึงไม่ผ่าน</>}
        cause={<><C>io()</C> คืน socket ก่อนต่อติด ตอนนั้น id ยังไม่มี</>}
        fix={<>อ่าน id ในฟังก์ชันของ <C>once('connect')</C></>}
        visual={<ConnectTimeline focus="early" />}
      />

      <Steps
        id="13-010"
        section="Closing"
        title={<>ลงมือทำบท 13</>}
        items={[
          <>เปิด <C>lessons/13-connect-id/client.ts</C></>,
          <>ใต้ 👉 ลบ <C>todo(1)</C> แล้วทำข้อ 1</>,
          <><C>io()</C> กับ <C>ask()</C> ให้มาแล้ว</>,
          <>รัน <C>pnpm chapter 13</C></>,
        ]}
      />

      <Output id="13-011" section="Closing" title={<>ก่อนทำ: ข้อ 1 ยังไม่ทำ</>} body={<>ผลรันจริงบน branch main</>} snippet="runMain" />

      <Output id="13-012" section="Closing" title={<>ทำเสร็จ: ผ่านทุกข้อ</>} body={<>ผลรันจริงบน branch solutions</>} snippet="runSolutions" />

      <Summary
        id="13-013"
        section="Closing"
        title={<>สรุป และบทถัดไป</>}
        items={[
          <><C>io()</C> คืน socket ทันที แต่ id มีค่าตอนต่อติด</>,
          <><C>once('connect')</C> ฟังครั้งเดียว</>,
          <>แท็บใหม่ หรือต่อใหม่ = id ใหม่</>,
          <>บท 14: transports เริ่มที่ polling</>,
        ]}
        visual={<ConnectTimeline />}
      />

      <Sources
        id="13-014"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://socket.io/docs/v4/client-socket-instance/">Socket.IO: the Socket instance (client-side)</A>,
          <A href="https://socket.io/docs/v4/client-api/">Socket.IO: Client API</A>,
          <A href="https://socket.io/docs/v4/listening-to-events/">Socket.IO: Listening to events</A>,
        ]}
      />
    </Deck>
  );
}
