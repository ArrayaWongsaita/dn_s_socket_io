import { A, Anatomy, B, C, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { JoinRoom } from '../visuals/part-43';
import { listings, meta, outputs } from './part-43.data';

const topic = 'room:join พร้อม ack';

export default function Part43() {
  return (
    <>
      <style>{`
        .rs-phone [data-slide="43-008"] .rs-row {
          display: flex;
        }
        .rs-phone [data-slide="43-008"] .rs-ln {
          flex: none;
        }
        .rs-phone [data-slide="43-008"] .rs-src {
          min-width: 0;
          white-space: pre-wrap;
          overflow-wrap: anywhere;
        }
      `}</style>
      <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
        <Cover id="43-001" section="Opening" title={<>{meta.title}</>} body={<>ให้แท็บรู้ว่าเข้าห้องสำเร็จแล้ว</>} />

        <Objectives
          id="43-002"
          section="Opening"
          title={<>จบบทนี้คุณจะ…</>}
          items={[
            <>ชี้ได้ว่า handler ของ <C>room:join</C> รับชื่อห้องกับ socket จากไหน</>,
            <>พา socket เข้าห้อง แล้วตอบ <B>ack ว่าเข้าแล้ว</B></>,
          ]}
        />

        <Topic id="43-003" section={topic} title={<>{topic}</>} visual={<JoinRoom />} />

        <Explain
          id="43-004"
          section={topic}
          phase="know"
          title={<>เข้าห้องให้เสร็จก่อนตอบ</>}
          body={<>แท็บขอเข้า <C>general</C> ผ่าน <C>room:join</C> พอ server เพิ่ม socket เข้าห้องแล้วจึงตอบ <B>ack</B> ว่าเข้าแล้ว</>}
          visual={<JoinRoom mode="trace" />}
        />

        <Anatomy
          id="43-005"
          section={topic}
          phase="parts"
          title={<>event นี้เข้า handler ไหน</>}
          pieces={[
            { text: '@SubscribeMessage(', n: 1 },
            { text: "'eventName')", n: 2 },
          ]}
          items={[
            <>วาง decorator เหนือ handler ที่จะรับ event</>,
            <>ใส่ชื่อ event ที่ client ส่งมา เช่น <C>room:join</C></>,
          ]}
        />

        <Anatomy
          id="43-006"
          section={topic}
          phase="parts"
          title={<>handler รับอะไรบ้าง</>}
          pieces={[
            { text: '@MessageBody() room', n: 1 },
            { text: ', ' },
            { text: '@ConnectedSocket() client', n: 2 },
          ]}
          items={[
            <>ชื่อห้องที่ส่งมากับ event เข้า <C>room</C></>,
            <>socket ของคนที่ส่ง event เข้า <C>client</C></>,
          ]}
        />

        <Anatomy
          id="43-007"
          section={topic}
          phase="parts"
          title={<>ทำงานใน handler แล้วตอบ ack</>}
          pieces={[
            { text: '{ ' },
            { text: '<งานของ handler>', n: 1 },
            { text: '; ' },
            { text: 'return <คำตอบ>', n: 2 },
            { text: '; }' },
          ]}
          items={[
            <>ข้างใน handler ใช้ชื่อห้องกับ socket เพื่อเข้าห้อง (บท 36)</>,
            <>ค่าที่ <C>return</C> กลับไปคือ ack ที่ client รอ (บท 27)</>,
          ]}
        />

        <Example
          id="43-008"
          section={topic}
          phase="example"
          title={<>room:list ตอบรายการห้อง</>}
          body={<>handler ตอบด้วยรายชื่อห้องของผู้ส่ง ไม่นับห้องชื่อ socket id พอเพิ่งต่อจึงได้ <C>[]</C></>}
          snippet="example"
          lines={[[22, 25]]}
          highlight={[[24, 24]]}
        />

        <Error
          id="43-009"
          section={topic}
          phase="watchout"
          title={<>ตอบว่าเข้าแล้วเร็วไป</>}
          symptom={<>แท็บอาจส่งข้อความแชททันทีที่ได้ ack</>}
          cause={<>server ตอบก่อนที่ socket จะเข้าห้องเสร็จ</>}
          fix={<>ให้ socket เข้าห้องเสร็จก่อนตอบ ack</>}
          visual={<JoinRoom mode="earlyAck" />}
        />

        <Steps
          id="43-010"
          section="Closing"
          title={<>ลงมือทำบท 43</>}
          items={[
            <>เปิด <C>lessons/43-room-join/server.ts</C></>,
            <>ข้อ 1 บรรทัด 32 ลบ <C>todo(1)</C> ใต้ 👉 แล้วเขียนคำตอบ</>,
            <>รัน <C>pnpm chapter 43</C></>,
            <>ตัวรับ event กับโค้ดฝั่ง client ให้มาแล้ว</>,
          ]}
        />

        <Output
          id="43-011"
          section="Closing"
          title={<>ก่อนทำ ข้อ 1 ยังไม่ทำ</>}
          body={<>บน main ตัวอย่างผ่าน ส่วนข้อ 1 ถูกข้าม</>}
          snippet="runMain"
        />

        <Output
          id="43-012"
          section="Closing"
          title={<>ทำเสร็จ ข้อ 1 ผ่าน</>}
          body={<>บน solutions ผ่านทั้งตัวอย่างและข้อ 1</>}
          snippet="runSolutions"
        />

        <Summary
          id="43-013"
          section="Closing"
          title={<>จากเข้าห้องไปส่งข้อความ</>}
          items={[
            <><C>room:join</C> ส่งชื่อห้องที่แท็บอยากเข้า</>,
            <>server เพิ่ม socket เข้าห้อง แล้วตอบ ack</>,
            <>บท 44 ใช้ <C>chat:send</C> ส่งข้อความเข้าห้อง</>,
          ]}
          visual={<JoinRoom />}
        />

        <Sources
          id="43-014"
          section="Closing"
          title={<>แหล่งอ้างอิง</>}
          items={[
            <A href="https://docs.nestjs.com/websockets/gateways">NestJS · Gateways</A>,
            <A href="https://socket.io/docs/v4/rooms/">Socket.IO · Rooms</A>,
            <A href="https://socket.io/docs/v4/emitting-events/#acknowledgements">Socket.IO · Acknowledgements</A>,
          ]}
        />
      </Deck>
    </>
  );
}
