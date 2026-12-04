import { A, Anatomy, B, C, Cover, Deck, Error, Example, Explain, Flow, Sources, Summary } from '../components';
import { AckOrError } from '../visuals/part-33';
import { listings, meta, outputs } from './part-33.data';

const T1 = 'ack หรือ exception';

export default function Part33() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="33-001"
        section="Opening"
        title={<>client รอทั้ง ack และ error</>}
        body={<>จบบทนี้: รับทั้งคำตอบและข้อความ <C>error</C> จาก handler เดียวกัน โดยไม่ปล่อยให้รอค้าง</>}
      />

      <Explain
        id="33-002"
        section="Opening"
        title={<>สิ่งที่คุณมีอยู่แล้ว</>}
        body={<><C>div()</C> ที่ให้มาใน client ถาม <C>math:div</C> แล้วรอ <B>ack</B> ทางเดียว — handler ของบท 32 โยน error ได้แล้ว แต่ error ไปไหนยังไม่รู้</>}
        visual={<AckOrError step="known" />}
      />

      <Explain
        id="33-003"
        section={T1}
        phase="know"
        title={<>handler ที่ throw ไม่มี ack</>}
        body={<>เหมือนคุยสายที่เปิดค้างไว้: handler โยน error จึงไม่มี ack — ack รอจน <B>timeout</B>; Nest ส่ง event <B>exception</B> มาแทน</>}
        visual={<AckOrError step="throw" />}
      />

      <Explain
        id="33-004"
        section={T1}
        phase="parts"
        title={<>ต่อไป: 2 ส่วนของ event exception</>}
        body={<>2 สไลด์ต่อไปดูทีละส่วนตามเลขในภาพ: ชื่อ event กับตัวฟัง และข้อความที่มากับมัน</>}
        visual={<AckOrError step="numbered" />}
      />

      <Anatomy
        id="33-005"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 1 exception: event ที่ Nest ส่ง</>}
        body={<>วางใน <C>connect()</C> ตอนสร้าง socket ก่อนถาม</>}
        pieces={[
          { text: 'socket.on(' },
          { text: "'exception'", n: 1 },
          { text: ', ' },
          { text: '(data) => …', n: 2 },
          { text: ')' },
        ]}
        items={[
          <>ชื่อ event ที่ต้องฟัง: <C>'exception'</C></>,
          <>ตัวรับข้อมูลของ event ทำงานทุกครั้งที่มา</>,
        ]}
      />

      <Explain
        id="33-006"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 2 ข้อความ: อยู่ใน data.message</>}
        body={<>event exception พา object มา — ข้อความอยู่ใน <C>data.message</C></>}
        visual={<AckOrError step="throw" highlight="message" />}
      />

      <Example
        id="33-007"
        section={T1}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: div(6, 3) ได้ 2</>}
        body={<>ถาม <C>math:div</C> ด้วย 6 กับ 3 — <C>emitWithAck</C> รอคำตอบที่ handler return ผลรันจริงพิมพ์ 2</>}
        snippet="example"
        lines={[[37, 40]]}
        highlight={[[38, 38]]}
      />

      <Explain
        id="33-008"
        section={T1}
        phase="watchout"
        title={<>ต่อไป: 2 ทางที่ error หาย</>}
        body={<>2 สไลด์ต่อไปอ่านตามลำดับ อาการ → สาเหตุ → วิธีแก้: รอแต่ ack และฟังครั้งเดียว</>}
        visual={<Flow steps={['อาการ', 'สาเหตุ', 'วิธีแก้']} />}
      />

      <Error
        id="33-009"
        section={T1}
        phase="watchout"
        title={<>ฟังแต่ ack: error ไม่มา</>}
        symptom={<>div(1, 0) แล้ว error ยังเป็น <C>'-'</C> (ค่าเริ่มต้น)</>}
        cause={<>handler โยน error จึงไม่มี ack — ข้อความมาเป็น event exception</>}
        fix={<>ฟัง exception ควบคู่กับ ack</>}
        visual={<AckOrError step="throw" wrong="nolisten" />}
      />

      <Error
        id="33-010"
        section={T1}
        phase="watchout"
        title={<>once: ฟังได้ครั้งเดียว</>}
        symptom={<>error ครั้งแรกมา ครั้งที่สองหาย</>}
        cause={<><C>once</C> ถอดตัวฟังทิ้งหลังครั้งแรก</>}
        fix={<>ใช้ <C>on</C> และวางไว้ใน <C>connect()</C></>}
        visual={<AckOrError step="throw" wrong="once" />}
      />

      <Summary
        id="33-011"
        section="Closing"
        title={<>ทำได้แล้ว และบทถัดไป</>}
        items={[
          <>return → ack · throw → exception</>,
          <>ฟัง exception ด้วย <C>on</C> ไว้ใน <C>connect()</C></>,
          <>บท 34: server ส่งหาทุกคน</>,
          <>แบบฝึก: <C>lessons/33-ack-or-error</C></>,
        ]}
        visual={<AckOrError step="full" />}
      />

      <Sources
        id="33-012"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.nestjs.com/websockets/exception-filters">NestJS Documentation: WebSockets exception filters</A>,
          <A href="https://socket.io/docs/v4/client-api/#socketemitwithackeventname-args">Socket.IO Documentation: Client API</A>,
          <A href="https://socket.io/docs/v4/emitting-events/#acknowledgements">Socket.IO Documentation: Emitting events</A>,
          <A href="https://socket.io/docs/v4/listening-to-events/#socketoneventname-listener">Socket.IO Documentation: Listening to events</A>,
        ]}
      />
    </Deck>
  );
}
