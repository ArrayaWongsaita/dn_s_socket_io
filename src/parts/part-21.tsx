import { A, Anatomy, B, C, Cover, Deck, Error, Example, Explain, Flow, Sources, Summary } from '../components';
import { Listeners } from '../visuals/part-21';
import { listings, meta, outputs } from './part-21.data';

const T1 = 'on / off: ติดและถอด listener';

export default function Part21() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="21-001"
        section="Opening"
        title={<>on / off: ติดและถอด listener</>}
        body={<>จบบทนี้: ติด listener ด้วย <C>socket.on</C> และถอดเฉพาะตัวที่ให้ไปด้วย <C>socket.off(event, handler)</C></>}
      />

      <Explain
        id="21-002"
        section="Opening"
        title={<>สิ่งที่บท 20 ทิ้งไว้ให้</>}
        body={<>socket ตัวเดียวใน store ที่ต่อแล้ว และ function ที่ผูกไว้กับมัน (เรียกว่า <B>listener</B>) ซึ่งยังอยู่แม้หน้าเว็บเปลี่ยน</>}
        visual={<Listeners step="known" />}
      />

      <Explain
        id="21-003"
        section={T1}
        phase="know"
        title={<>event หนึ่งลูกเดินไปถึง listener</>}
        body={<>server ส่ง <C>announce</C> มาพร้อม <C>'ข่าวใหม่'</C> · socket เรียก function ที่ผูกไว้ · function นั้นจึงเก็บข่าวลง store</>}
        visual={<Listeners step="trace" />}
      />

      <Explain
        id="21-004"
        section={T1}
        phase="parts"
        title={<>ต่อไป: 4 ส่วนของ socket.on</>}
        body={<>4 สไลด์ต่อไปดูทีละส่วนตามเลขในภาพ: <C>socket</C>, <C>.on</C>, <C>event</C> และ <C>handler</C></>}
        visual={<Listeners step="numbered" />}
      />

      <Anatomy
        id="21-005"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 1 socket: ตัวที่ io() สร้างไว้</>}
        pieces={[
          { text: 'socket', n: 1 },
          { text: '.on(', n: 2 },
          { text: 'event', n: 3 },
          { text: ', ' },
          { text: 'handler', n: 4 },
          { text: ')' },
        ]}
        items={[
          <>ตัวเดิมใน store จึงได้ยิน</>,
          <><C>.on</C> คือวิธีติด listener</>,
          <>ชื่อ event ที่จะฟัง</>,
          <>function ที่ถูกเรียกทุกครั้ง (listener ตัวนั้น)</>,
        ]}
      />

      <Explain
        id="21-006"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 2 .on: ติดเพิ่มหนึ่งตัวทุกครั้ง</>}
        body={<>เรียกซ้ำได้หลายตัวของ event เดียว ถูกเรียกตามลำดับ · ต่างจาก <C>once</C> (บท 13) ที่ฟังครั้งเดียวแล้วถอดตัวเอง</>}
        visual={<Listeners step="list" highlight="on" />}
      />

      <Explain
        id="21-007"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 3 event: ชื่อที่ต้องตรงกับ server</>}
        body={<>server ตอบกลับด้วย <C>client.emit('announce', …)</C> ที่ให้มาแล้ว · ฝั่ง browser จึงต้อง <C>on</C> ชื่อเดียวกัน</>}
        visual={<Listeners step="list" highlight="event" />}
      />

      <Explain
        id="21-008"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 4 handler: function ที่ถูกเรียก</>}
        body={<>function ที่ถูกเรียกทุกครั้งที่ event มา มันได้ <C>'ข่าวใหม่'</C> มาแล้วเก็บลง news · เป็นตัวเดียวกับที่ <C>off</C> ต้องรู้จัก</>}
        visual={<Listeners step="list" highlight="handler" />}
      />

      <Explain
        id="21-009"
        section={T1}
        phase="parts"
        title={<>off(event, handler): ถอดตัวเดิมที่ให้ไป</>}
        body={<>ใช้ชื่อ event เดิมกับ function ตัวเดิม · ตัวอื่นที่ฟัง event นั้นยังอยู่</>}
        visual={<Listeners step="off" />}
      />

      <Explain
        id="21-010"
        section={T1}
        phase="parts"
        title={<>off(event) เดียว: ถอดทั้ง event</>}
        body={<>ไม่ส่ง handler แปลว่าถอดทุกตัวของ event นั้น รวมตัวที่ส่วนอื่นของหน้าผูกไว้ด้วย</>}
        visual={<Listeners step="offAll" />}
      />

      <Example
        id="21-011"
        section={T1}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: onConnect ถอดตัวเอง</>}
        body={<>onConnect เก็บสถานะแล้วถอดตัวเองออก · check นับด้วย <C>socket.listeners('connect')</C> ได้ 0</>}
        snippet="example"
        lines={[[32, 36]]}
        highlight={[[34, 34]]}
      />

      <Explain
        id="21-012"
        section={T1}
        phase="watchout"
        title={<>ต่อไป: 2 ข้อผิดพลาดที่เงียบ</>}
        body={<>2 สไลด์ต่อไปอ่านตามลำดับนี้ ทั้งคู่ไม่มี error ขึ้น มีแต่อาการที่เห็นบนหน้าเว็บ</>}
        visual={<Flow steps={['อาการ', 'สาเหตุ', 'วิธีแก้']} />}
      />

      <Error
        id="21-013"
        section={T1}
        phase="watchout"
        title={<>off ด้วย function ตัวใหม่</>}
        symptom={<>กดหยุดฟังแล้วข่าวยังเข้า</>}
        cause={<><C>off</C> เทียบกับ function ตัวเดิม ไม่ใช่ตัวใหม่</>}
        fix={<>เก็บ function ที่ให้ <C>on</C> ไว้ ส่งตัวเดิม</>}
        visual={<Listeners step="list" wrong="new" />}
      />

      <Error
        id="21-014"
        section={T1}
        phase="watchout"
        title={<>on ซ้ำทุกครั้งที่กดฟัง</>}
        symptom={<>ข่าวเดียวกันขึ้นสองครั้ง</>}
        cause={<><C>on</C> เพิ่มตัวใหม่ทับตัวเก่าที่ไม่ถูกถอด</>}
        fix={<>ถอดตัวเก่าออกก่อน แล้วค่อย <C>on</C> ใหม่</>}
        visual={<Listeners step="list" wrong="twice" />}
      />

      <Summary
        id="21-015"
        section="Closing"
        title={<>ทำได้แล้ว และบทถัดไป</>}
        items={[
          <><C>off(event, handler)</C> ใช้ function ตัวเดิม</>,
          <><C>off(event)</C> ถอดทุกตัวของ event</>,
          <>บท 22: <C>useEffect</C>, cleanup และ Strict Mode</>,
          <>แบบฝึก: <C>lessons/21-on-off</C></>,
        ]}
        visual={<Listeners step="off" />}
      />

      <Sources
        id="21-016"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://socket.io/docs/v4/listening-to-events/">Socket.IO Documentation: Listening to events</A>,
          <A href="https://socket.io/docs/v4/client-api/">Socket.IO Documentation: Client API — socket.off / socket.listeners</A>,
        ]}
      />
    </Deck>
  );
}
