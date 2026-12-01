import { A, Anatomy, B, C, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { ChatRoomFlow } from '../visuals/part-44';
import { listings, meta, outputs } from './part-44.data';

const topic = 'chat:send: ส่งข้อความเข้าห้อง';

export default function Part44() {
  return (
    <>
      <style>{`
        .rs-phone [data-slide="44-008"] .rs-row {
          display: flex;
        }
        .rs-phone [data-slide="44-008"] .rs-ln {
          flex: none;
        }
        .rs-phone [data-slide="44-008"] .rs-src {
          min-width: 0;
          white-space: pre-wrap;
          overflow-wrap: anywhere;
        }
      `}</style>
      <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
        <Cover id="44-001" section="Opening" title={<>{meta.title}</>} body={<>คนที่อยู่ห้องเดียวกันเห็นข้อความเดียวกัน</>} />

        <Objectives
          id="44-002"
          section="Opening"
          title={<>จบบทนี้คุณจะ…</>}
          items={[
            <>ใช้ <C>to(room).emit</C> ส่ง event ให้ <B>ทุกแท็บในห้อง</B></>,
            <>บอกได้ว่าชื่อผู้ส่งกับข้อความมาจากไหน</>,
          ]}
        />

        <Topic id="44-003" section={topic} title={<>{topic}</>} visual={<ChatRoomFlow />} />

        <Explain
          id="44-004"
          section={topic}
          phase="know"
          title={<>แท็บ A ส่ง แล้วใครได้ข้อความ?</>}
          body={<>A ส่ง <C>chat:send</C> ไปหา server เพื่อส่ง “hi” เข้าห้อง <C>general</C> ทั้ง A กับ B ได้ <C>chat:message</C> ส่วน C อยู่คนละห้อง</>}
          visual={<ChatRoomFlow mode="trace" />}
        />

        <Anatomy
          id="44-005"
          section={topic}
          phase="parts"
          title={<>เลือกห้องก่อนส่ง</>}
          pieces={[
            { text: 'server', n: 1 },
            { text: '.' },
            { text: 'to(room)', n: 2 },
          ]}
          items={[
            <>เริ่มจาก server เพื่อส่งถึงทุกคนในห้อง รวมคนส่งถ้าอยู่ด้วย</>,
            <>ใส่ชื่อห้องที่ต้องการส่งถึงใน <C>room</C></>,
          ]}
        />

        <Anatomy
          id="44-006"
          section={topic}
          phase="parts"
          title={<>ส่ง event ให้คนในห้องที่เลือก</>}
          pieces={[
            { text: 'server.to(room).emit(' },
            { text: 'event', n: 1 },
            { text: ', ' },
            { text: 'payload', n: 2 },
            { text: ')' },
          ]}
          items={[
            <>ชื่อ event ที่แท็บฟัง ในบทนี้คือ <C>chat:message</C></>,
            <>ข้อมูลที่ส่งไปกับ event ในบทนี้คือข้อความแชท</>,
          ]}
        />

        <Anatomy
          id="44-007"
          section={topic}
          phase="parts"
          title={<>ข้อความแชทบอกว่าใครพูดอะไร</>}
          pieces={[
            { text: '{ ' },
            { text: 'from', n: 1 },
            { text: ', ' },
            { text: 'text', n: 2 },
            { text: ' }' },
          ]}
          body={<>บทแชทใช้คู่ข้อมูลนี้เพื่อแสดงข้อความ</>}
          items={[
            <>ชื่อผู้ส่งที่ server เก็บไว้ เช่น <C>a</C></>,
            <>ข้อความที่ผู้ส่งพิมพ์ เช่น <C>hi</C></>,
          ]}
        />

        <Example
          id="44-008"
          section={topic}
          phase="example"
          title={<>who ตอบชื่อที่เก็บไว้</>}
          body={<>ตอนเชื่อมต่อ server เก็บชื่อ <C>a</C> ไว้ พอแท็บส่ง <C>who</C> ก็ได้ชื่อนั้นกลับมา</>}
          snippet="example"
          lines={[[17, 19]]}
          highlight={[[18, 18]]}
        />

        <Error
          id="44-009"
          section={topic}
          phase="watchout"
          title={<>ระวังแท็บใส่ชื่อคนอื่น</>}
          cause={<>client ใส่ <C>from</C> เป็นชื่อใครก็ได้</>}
          fix={<>ใช้ชื่อที่เก็บใน <C>client.data.name</C></>}
          visual={<ChatRoomFlow mode="watchout" />}
        />

        <Steps
          id="44-010"
          section="Closing"
          title={<>ลงมือทำบท 44</>}
          items={[
            <>เปิด <C>lessons/44-chat-send/server.ts</C></>,
            <>ข้อ 1 บรรทัด 38 ลบ <C>todo(1)</C> ใต้ 👉 แล้วเขียนคำตอบ</>,
            <>รัน <C>pnpm chapter 44</C></>,
            <>การเข้าห้องกับการเก็บชื่อให้มาแล้ว</>,
          ]}
        />

        <Output
          id="44-011"
          section="Closing"
          title={<>ก่อนทำ ข้อ 1 ยังไม่ทำ</>}
          body={<>บน main ตัวอย่างผ่าน ส่วนข้อ 1 ถูกข้าม</>}
          snippet="runMain"
        />

        <Output
          id="44-012"
          section="Closing"
          title={<>ทำเสร็จ ข้อ 1 ผ่าน</>}
          body={<>บน solutions แท็บ A กับ B ได้ข้อความ ส่วน C ได้รายการว่าง</>}
          snippet="runSolutions"
        />

        <Summary
          id="44-013"
          section="Closing"
          title={<>ส่งถึงห้องแล้ว ต่อไปเก็บข้อความ</>}
          items={[
            <><C>to(room).emit</C> ส่งถึงทุกแท็บในห้องที่เลือก</>,
            <>ข้อความมีชื่อจาก server กับข้อความที่พิมพ์</>,
            <>บท 45 บันทึกข้อความลงฐานข้อมูล</>,
          ]}
          visual={<ChatRoomFlow mode="trace" />}
        />

        <Sources
          id="44-014"
          section="Closing"
          title={<>แหล่งอ้างอิง</>}
          items={[
            <A href="https://socket.io/docs/v4/rooms/">Socket.IO · Rooms</A>,
            <A href="https://socket.io/docs/v4/server-api/#socketdata">Socket.IO · socket.data</A>,
          ]}
        />
      </Deck>
    </>
  );
}
