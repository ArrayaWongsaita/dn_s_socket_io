import { A, Anatomy, C, Cover, Deck, Error, Example, Explain, Flow, Sources, Summary, Topic } from '../components';
import { GateLine } from '../visuals/part-43';
import { listings, meta, outputs } from './part-43.data';

const T1 = 'socket.data: ความจำของสาย';
const T2 = 'connect_error: เมื่อต่อไม่ผ่าน';

export default function Part43() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="43-001"
        section="Opening"
        title={<>socket.data และ connect_error</>}
        body={<>จบบทนี้: เก็บข้อมูลของแต่ละสายไว้ที่ server และอ่านเหตุผลที่ต่อไม่ผ่านได้</>}
      />

      <Explain
        id="43-002"
        section="Opening"
        title={<>บทที่แล้ว: ด่านตรวจก่อนสายต่อ</>}
        body={<>บท 42: middleware ตรวจ token, <C>next()</C> ให้ผ่าน, <C>next(new Error(...))</C> ไม่ให้ผ่าน; บทนี้ดูว่าด่านเก็บอะไรไว้กับสาย และตอบอะไรกลับไป</>}
        visual={<GateLine step="gate" />}
      />

      <Topic
        id="43-003"
        section={T1}
        title={<>{T1}</>}
        body={<>ด่านเก็บชื่อไว้กับสาย</>}
        visual={<GateLine step="store" />}
      />

      <Explain
        id="43-004"
        section={T1}
        phase="know"
        title={<>ด่านเก็บชื่อไว้ที่ไหน</>}
        body={<><C>socket.data</C> คือที่เก็บข้อมูลของ socket สายนี้; หลังตรวจ token ด่านเก็บชื่อจาก <C>auth</C> ไว้ในนั้น handler อ่านได้โดยไม่ต้องอ่าน <C>auth</C> ซ้ำ</>}
        visual={<GateLine step="store" highlight="write" />}
      />

      <Explain
        id="43-005"
        section={T1}
        phase="parts"
        title={<>ต่อไป: 4 ส่วนของ socket.data</>}
        body={<>4 สไลด์ต่อไปดูทีละส่วนตามเลขในภาพ: socket, <C>socket.data</C>, การเขียน และการอ่าน</>}
        visual={<GateLine step="dotsData" />}
      />

      <Explain
        id="43-006"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 1 socket: object ของสายนี้</>}
        body={<>middleware กับ handler ได้ socket ตัวเดียวกันของสายนั้น ใน handler ตัวนี้คือ <C>client</C> จาก <C>@ConnectedSocket</C></>}
        visual={<GateLine step="store" highlight="socket" />}
      />

      <Explain
        id="43-007"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 2 socket.data: กล่องของสายนี้</>}
        body={<>หนึ่งสายมีหนึ่งกล่อง แท็บอื่นมีของตัวเอง ปิดสายกล่องหาย ถ้าต่อใหม่ middleware เก็บให้ใหม่</>}
        visual={<GateLine step="store" highlight="data" />}
      />

      <Anatomy
        id="43-008"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 3 เขียน: socket.data.name = …</>}
        pieces={[
          { text: 'socket.data', n: 1 },
          { text: '.' },
          { text: 'name', n: 2 },
          { text: ' = ' },
          { text: 'value', n: 3 },
        ]}
        items={[
          <>object ของ socket สายนี้</>,
          <>ชื่อ key ที่เราตั้งเอง ใช้ชื่อเดิมตอนอ่าน</>,
          <>ค่าที่เก็บ เช่น ชื่อเล่น</>,
        ]}
      />

      <Explain
        id="43-009"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 4 อ่าน: client.data.name</>}
        body={<>handler ใช้ <C>client</C> ตัวเดิมของสาย อ่านช่องชื่อเดียวกัน ถ้าชื่อ key ไม่ตรงจะได้ <C>undefined</C> เงียบๆ</>}
        visual={<GateLine step="read" highlight="read" />}
      />

      <Example
        id="43-010"
        section={T1}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: whoami</>}
        body={<>middleware เก็บ <C>name</C> จาก auth ไว้ก่อน <C>next()</C> พอ <C>whoami</C> ถูกเรียก handler อ่าน <C>client.data.name</C> มาตอบ</>}
        snippet="whoami"
        lines={[[16, 17], [21, 23]]}
        highlight={[[16, 16], [23, 23]]}
      />

      <Explain
        id="43-011"
        section={T1}
        phase="watchout"
        title={<>ต่อไป: 1 ข้อผิดพลาดเรื่องที่เก็บ</>}
        body={<>สไลด์ถัดไปอ่านตามลำดับนี้: อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={['อาการ', 'สาเหตุ', 'วิธีแก้']} />}
      />

      <Error
        id="43-012"
        section={T1}
        phase="watchout"
        title={<>เก็บชื่อไว้ในตัวแปรนอกฟังก์ชัน</>}
        symptom={<>เปิดสองแท็บ <C>whoami</C> ตอบชื่ออีกแท็บ</>}
        cause={<>ตัวแปรใน middleware หายเมื่อจบ; ตัวแปรนอกฟังก์ชันร่วมทุกสาย</>}
        fix={<>เก็บที่ <C>socket.data</C> ของสาย</>}
        visual={<GateLine step="store" wrong="shared" />}
      />

      <Topic
        id="43-013"
        section={T2}
        title={<>{T2}</>}
        body={<>ด่านไม่ให้ผ่าน browser รู้ได้อย่างไร</>}
        visual={<GateLine step="slip" />}
      />

      <Explain
        id="43-014"
        section={T2}
        phase="know"
        title={<>ด่านไม่ให้ผ่าน browser ได้อะไร</>}
        body={<>สายไม่ได้ <C>connect</C>; ด่านเรียก <C>next(new Error('...'))</C> เพื่อไม่ให้ผ่าน browser จึงได้ <C>connect_error</C> พร้อม <C>error.message</C></>}
        visual={<GateLine step="slip" highlight="message" />}
      />

      <Explain
        id="43-015"
        section={T2}
        phase="parts"
        title={<>ต่อไป: 3 ส่วนของ connect_error</>}
        body={<>3 สไลด์ต่อไปดูทีละส่วนตามเลขในภาพ: รูปของ call, ชื่อ event และ error</>}
        visual={<GateLine step="dotsError" />}
      />

      <Anatomy
        id="43-016"
        section={T2}
        phase="parts"
        title={<>ส่วนที่ 1 รูปของ connect_error</>}
        body={<>on ฟังทุกครั้ง; เปิด reconnect ไว้จะขึ้นซ้ำ บทนี้ปิดไว้</>}
        pieces={[
          { text: 'socket.on(', n: 1 },
          { text: "'connect_error'", n: 2 },
          { text: ', ' },
          { text: '(error) => …', n: 3 },
          { text: ')' },
        ]}
        items={[
          <>socket ของ browser</>,
          <>ชื่อ event ที่ Socket.IO ตั้ง</>,
          <>ฟังก์ชันรับ Error</>,
        ]}
      />

      <Explain
        id="43-017"
        section={T2}
        phase="parts"
        title={<>ส่วนที่ 2 'connect_error': ชื่อที่ Socket.IO ตั้งไว้</>}
        body={<>ชื่อ event ที่ Socket.IO ตั้งไว้ เราไม่ได้ตั้ง (เหมือน <C>connect</C> บท 13) เกิดเมื่อต่อไม่สำเร็จ</>}
        visual={<GateLine step="slip" highlight="event" />}
      />

      <Explain
        id="43-018"
        section={T2}
        phase="parts"
        title={<>ส่วนที่ 3 error: ข้อความจาก server</>}
        body={<>handler ได้ Error หนึ่งก้อน ข้อความที่ server ส่งมาอยู่ที่ <C>error.message</C> เอาไปแสดงตามจริงได้เลย</>}
        visual={<GateLine step="slip" highlight="message" />}
      />

      <Example
        id="43-019"
        section={T2}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: openExample</>}
        body={<>ต่อด้วย token ผิด ฟัง <C>connect_error</C> แล้วคืน <C>error.message</C> ผลรันจริงได้ข้อความที่ด่านส่งมา</>}
        snippet="rejected"
        lines={[[27, 27], [29, 32]]}
        highlight={[[29, 29], [31, 31]]}
        notice={<>บทนี้ตั้ง <C>reconnection: false</C></>}
      />

      <Explain
        id="43-020"
        section={T2}
        phase="watchout"
        title={<>ต่อไป: 2 ความเข้าใจผิดตอนต่อไม่ผ่าน</>}
        body={<>2 สไลด์ต่อไปอ่านตามลำดับนี้: อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={['อาการ', 'สาเหตุ', 'วิธีแก้']} />}
      />

      <Error
        id="43-021"
        section={T2}
        phase="watchout"
        title={<>ไม่ฟัง connect_error หน้าเว็บเงียบ</>}
        symptom={<>กดต่อแล้วยังไม่ต่อ ไม่มีข้อความบอกเหตุผล</>}
        cause={<>ไม่มีใครฟัง event นี้</>}
        fix={<>ติด listener แล้วแสดง <C>error.message</C></>}
        visual={<GateLine step="silent" />}
      />

      <Error
        id="43-022"
        section={T2}
        phase="watchout"
        title={<>connect_error ไม่ได้แปลว่า token ผิด</>}
        symptom={<>server ปิดก็ได้ event นี้ (<C>xhr poll error</C> ของ polling)</>}
        cause={<>ทุกการต่อที่ล้มเหลวใช้ event นี้</>}
        fix={<>แสดง <C>error.message</C> ตามจริง</>}
        visual={<GateLine step="slip" wrong="blame" />}
      />

      <Summary
        id="43-023"
        section="Closing"
        title={<>ทำได้แล้ว และบทถัดไป</>}
        items={[
          <><C>socket.data</C> เก็บข้อมูลแยกสาย</>,
          <>ฟัง <C>connect_error</C> อ่าน <C>error.message</C></>,
          <>บท 44: เข้าห้องแชทพร้อม ack</>,
          <>แบบฝึก: <C>lessons/43-socket-data</C></>,
        ]}
        visual={<GateLine step="read" />}
      />

      <Sources
        id="43-024"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://socket.io/docs/v4/server-socket-instance/#socketdata">Socket.IO Documentation: The Socket instance (server-side) — Socket#data</A>,
          <A href="https://socket.io/docs/v4/middlewares/#handling-middleware-error">Socket.IO Documentation: Middlewares — Handling middleware error</A>,
          <A href="https://socket.io/docs/v4/client-socket-instance/#connect_error">Socket.IO Documentation: The Socket instance (client-side) — connect_error</A>,
        ]}
      />
    </Deck>
  );
}
