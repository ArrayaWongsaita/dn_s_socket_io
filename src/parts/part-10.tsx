import { A, Anatomy, C, Cover, Deck, Error, Explain, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { GatewayMap } from '../visuals/part-10';
import { listings, meta, outputs } from './part-10.data';

const T1 = 'gateway: class ที่รับ event';

export default function Part10() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="10-001"
        section="Opening"
        title={<>gateway แรก</>}
        body={<>บท 09 เห็นแล้วว่า Socket.IO วางทับ WebSocket ไว้ · บทนี้เขียนฝั่ง server เอง</>}
      />

      <Objectives
        id="10-002"
        section="Opening"
        title={<>จบบทนี้คุณจะ…</>}
        items={[
          <>บอกได้ว่า gateway กับ controller ต่างกันตรงไหน</>,
          <>ติด <C>@WebSocketGateway</C> กับ namespace บน class ได้</>,
          <>รู้ว่า gateway ต้องอยู่ใน <C>providers</C></>,
        ]}
      />

      <Topic
        id="10-003"
        section={T1}
        title={<>{T1}</>}
        body={<>ฝั่ง server ของ Socket.IO ก็เป็น class ที่มี decorator เหมือน controller</>}
        visual={<GatewayMap />}
      />

      <Explain
        id="10-004"
        section={T1}
        phase="know"
        title={<>ที่อยู่เปลี่ยนจาก path เป็น namespace</>}
        body={<>controller รับ request ที่ path · gateway รับที่ namespace แล้วรอชื่อ event</>}
        visual={<GatewayMap focus="address" />}
      />

      <Explain
        id="10-005"
        section={T1}
        phase="know"
        title={<>class ว่าง ๆ ก็เป็น gateway ได้</>}
        body={<>ไม่ต้องมี method ก็ได้ สิ่งที่ทำให้ class นี้เป็น gateway คือ decorator ที่หัว class</>}
        visual={<GatewayMap focus="gateway" />}
      />

      <Anatomy
        id="10-006"
        section={T1}
        phase="parts"
        title={<>@WebSocketGateway: class ที่รับ event</>}
        pieces={[
          { text: '@WebSocketGateway', n: 1 },
          { text: '({ ' },
          { text: "namespace: 'lessonNN'", n: 2 },
          { text: ', cors: ' },
          { text: "{ origin: '…' }", n: 3 },
          { text: ' })' },
        ]}
        items={[
          <>บอก Nest ว่า class นี้เป็น gateway</>,
          <>ชื่อช่อง: ใช้ชื่อเดียวกับท้ายที่อยู่ <C>/lesson10</C></>,
          <><C>cors</C>: เปิดให้เว็บพอร์ต 3000 ต่อได้</>,
        ]}
      />

      <Anatomy
        id="10-007"
        section={T1}
        phase="example"
        title={<>providers: บรรทัดนี้ให้มาแล้ว</>}
        pieces={[
          { text: '@Module', n: 1 },
          { text: '({ ' },
          { text: 'providers: ', n: 2 },
          { text: '[Lesson10Gateway]' },
          { text: ' })' },
        ]}
        items={[
          <><C>@Module</C>: บอก Nest ว่า class นี้มีอะไรบ้าง</>,
          <><C>providers</C>: class ที่ Nest สร้างให้ — gateway ต้องอยู่ที่นี่</>,
        ]}
      />

      <Error
        id="10-008"
        section={T1}
        phase="watchout"
        title={<>ลืมใส่ gateway ใน providers</>}
        symptom={<>ต่อแล้วขึ้น <C>Invalid namespace</C></>}
        cause={<>gateway ไม่ถูกสร้าง จึงไม่มี namespace</>}
        fix={<>ใส่ชื่อ class ใน <C>providers</C></>}
        visual={<GatewayMap broken />}
      />

      <Steps
        id="10-009"
        section="Closing"
        title={<>ลงมือทำบท 10</>}
        items={[
          <>เปิด <C>lessons/10-gateway/server.ts</C></>,
          <>ใต้ 👉 ลบ <C>todo(1)</C> แล้วใส่ decorator (<C>cors</C> ก๊อปจากหัวไฟล์)</>,
          <><C>Module</C> กับ check ให้มาแล้ว</>,
          <>รัน <C>pnpm chapter 10</C></>,
        ]}
      />

      <Output id="10-010" section="Closing" title={<>ก่อนทำ: ข้อ 1 ยังไม่ทำ</>} body={<>ผลรันจริงบน branch main</>} snippet="runMain" />

      <Output id="10-011" section="Closing" title={<>ทำเสร็จ: ผ่านทุกข้อ</>} body={<>ผลรันจริงบน branch solutions</>} snippet="runSolutions" />

      <Summary
        id="10-012"
        section="Closing"
        title={<>สรุป และบทถัดไป</>}
        items={[
          <>gateway = class ที่ติด <C>@WebSocketGateway</C></>,
          <>ที่อยู่ = namespace + ชื่อ event</>,
          <>ต้องอยู่ใน <C>providers</C></>,
          <>บท 11: รับ event ด้วย <C>@SubscribeMessage</C></>,
        ]}
        visual={<GatewayMap />}
      />

      <Sources
        id="10-013"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.nestjs.com/websockets/gateways">NestJS: Gateways</A>,
          <A href="https://socket.io/docs/v4/namespaces/">Socket.IO: Namespaces</A>,
          <A href="https://socket.io/docs/v4/handling-cors/">Socket.IO: Handling CORS</A>,
        ]}
      />
    </Deck>
  );
}
