import { A, Anatomy, B, C, Cover, Deck, Error, Example, Explain, Flow, Sources, Summary } from '../components';
import { EventLine } from '../visuals/part-26';
import { listings, meta, outputs } from './part-26.data';

const T1 = 'socket.on: ฟัง event จาก server';

export default function Part26() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="26-001"
        section="Opening"
        title={<>client ฟัง event ด้วย <C>socket.on</C></>}
        body={<>จบบทนี้: รับ event ที่ server ส่งมาเองด้วย <C>socket.on</C> และเก็บข้อมูลที่มากับ event ได้</>}
      />

      <Explain
        id="26-002"
        section="Opening"
        title={<>บท 25 จบที่ server ส่ง <C>welcome</C> ลงสาย</>}
        body={<>server ส่ง <C>welcome</C> พร้อมข้อความมาถึงแท็บนี้แล้ว แต่ browser ยังไม่มีอะไรฟังชื่อนั้น</>}
        visual={<EventLine step="arrive" />}
      />

      <Explain
        id="26-003"
        section={T1}
        phase="know"
        title={<>on: ผูกหูไว้กับชื่อ event</>}
        body={<><C>socket.on</C> ผูก function ไว้กับชื่อ event เมื่อ event ชื่อนั้นมาถึง function จึงถูกเรียกพร้อมข้อมูล — นี่คือ<B>การฟัง</B></>}
        visual={<EventLine step="listen" />}
      />

      <Explain
        id="26-004"
        section={T1}
        phase="know"
        title={<>on ไม่ได้ถาม — มันรอฟัง</>}
        body={<><C>on</C> ไม่ส่งอะไรขึ้นไปหา server และไม่เปิดสายให้ — มันแค่ผูกหูรอไว้ ในไฟล์บทนี้ การเปิดสายเป็นหน้าที่ของ <C>connect()</C></>}
        visual={<EventLine step="wait" />}
      />

      <Explain
        id="26-005"
        section={T1}
        phase="parts"
        title={<>ต่อไป: 4 ส่วนของ socket.on</>}
        body={<>4 สไลด์ต่อไปดูทีละส่วนตามเลขในภาพ: <C>socket</C>, ชื่อ event, function ที่ถูกเรียก และข้อมูลที่มาถึง</>}
        visual={<EventLine step="numbered" />}
      />

      <Explain
        id="26-006"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 1 socket: สายที่ io() เปิดไว้</>}
        body={<><C>socket</C> ในไฟล์บทนี้คือ object ที่ <C>io()</C> คืนมา — สายของแท็บนี้ไปยัง namespace <C>/lesson26</C> หูจึงติดบนสายนี้</>}
        visual={<EventLine step="listen" highlight="socket" />}
      />

      <Explain
        id="26-007"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 2 ชื่อ event: ต้องตรงกับ server</>}
        body={<>ชื่อเป็น string ต้องเหมือน <C>client.emit('welcome', …)</C> ใน server.ts เป๊ะ ๆ ไม่มีใครตรวจให้ ผิดชื่อก็เงียบ</>}
        visual={<EventLine step="listen" highlight="name" />}
      />

      <Anatomy
        id="26-008"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 3 handler: function ที่ถูกเรียกเมื่อ event มา</>}
        body={<>ชื่อ event ต้องตรงกับที่ server ส่งมา</>}
        pieces={[
          { text: 'socket.on(' },
          { text: "'event'" },
          { text: ', ' },
          { text: '(data) => { … }', n: 1 },
          { text: ')' },
        ]}
        items={[
          <>function ที่ถูกเรียกทุกครั้งเมื่อ event มา</>,
        ]}
      />

      <Explain
        id="26-009"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 4 ข้อมูล: argument ตัวแรกของ handler</>}
        body={<>ข้อมูลที่ server ส่งมากับ event เข้ามาเป็น parameter ตัวแรกของ handler ไม่ใช่ชื่อ event</>}
        visual={<EventLine step="listen" highlight="data" />}
      />

      <Example
        id="26-010"
        section={T1}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: on('connect')</>}
        body={<><C>connect</C> ไม่ส่งข้อมูลมา handler จึงไม่ต้องรับ parameter — event ที่มีข้อมูลเข้ามาทาง parameter ตัวแรก</>}
        snippet="example"
        lines={[[26, 27]]}
        highlight={[[27, 27]]}
      />

      <Explain
        id="26-011"
        section={T1}
        phase="watchout"
        title={<>ต่อไป: 1 ข้อผิดพลาดที่ทำให้ event หลุด</>}
        body={<>สไลด์ถัดไปอ่านตามลำดับ: อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={['อาการ', 'สาเหตุ', 'วิธีแก้']} />}
      />

      <Error
        id="26-012"
        section={T1}
        phase="watchout"
        title={<>วาง on หลังสายต่อติด</>}
        symptom={<>state <C>connected</C> ยังเป็น false</>}
        cause={<>event <C>connect</C> เกิดทันทีที่สายเปิด <C>on</C> ที่วางทีหลังจึงไม่ทัน</>}
        fix={<>วาง <C>on</C> ทุกตัวก่อน <C>socket.connect()</C> ในไฟล์บทนี้</>}
        visual={<EventLine step="late" wrong="late" />}
      />

      <Summary
        id="26-013"
        section="Closing"
        title={<>ทำได้แล้ว</>}
        items={[
          <><C>socket.on</C> ฟัง event จาก server</>,
          <>ข้อมูลมาทาง argument</>,
          <>เก็บค่าที่ได้ลง state</>,
          <>วาง <C>on</C> ก่อน <C>connect()</C> ในไฟล์บทนี้</>,
        ]}
      />

      <Summary
        id="26-014"
        section="Closing"
        title={<>บทถัดไป และแบบฝึก</>}
        items={[
          <>บท 27: ack: server ตอบด้วย <C>return</C></>,
          <>แบบฝึก: <C>lessons/26-socket-on</C></>,
        ]}
        visual={<EventLine step="listen" />}
      />

      <Sources
        id="26-015"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://socket.io/docs/v4/listening-to-events/">Socket.IO Documentation: Listening to events</A>,
          <A href="https://socket.io/docs/v4/client-api/#socketoneventname-callback">Socket.IO Documentation: Client API — socket.on(eventName, callback)</A>,
          <A href="https://socket.io/docs/v4/emitting-events/">Socket.IO Documentation: Emitting events</A>,
          <A href="https://nodejs.org/docs/latest/api/events.html">Node.js Documentation: Events (EventEmitter)</A>,
        ]}
      />
    </Deck>
  );
}
