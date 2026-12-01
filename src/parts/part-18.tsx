import { A, Anatomy, C, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { ReasonChart } from '../visuals/part-17';
import { ServerHangup } from '../visuals/part-18';
import { listings, meta, outputs } from './part-18.data';

const T1 = 'client.disconnect()';

export default function Part18() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="18-001"
        section="Opening"
        title={<>server ตัดสายเอง</>}
        body={<><C>client.disconnect()</C>: สั่ง server วางสายของแท็บหนึ่ง แท็บอื่นยังต่ออยู่</>}
      />

      <Objectives
        id="18-002"
        section="Opening"
        title={<>จบบทนี้คุณจะ…</>}
        items={[
          <>รู้ว่า <C>client</C> ในโค้ดฝั่ง server คือ socket ของแท็บเดียว</>,
          <>สั่งตัดสายแท็บนั้นด้วย <C>client.disconnect()</C></>,
          <>บอก reason ที่ client ได้หลังถูกตัด</>,
        ]}
      />

      <Topic id="18-003" section={T1} title={<>{T1}</>} body={<>server ตัดสายเอง: วางสายของแท็บหนึ่ง แท็บอื่นยังต่ออยู่</>} visual={<ServerHangup />} />

      <Explain
        id="18-004"
        section={T1}
        phase="know"
        title={<>server ตัดสายของแท็บเดียว</>}
        body={<>แต่ละแท็บมี socket ของตัวเองที่ server · สั่งตัด socket ของแท็บ A แท็บ A หลุด ส่วนแท็บ B ยังต่ออยู่</>}
        visual={<ServerHangup focus="a" />}
      />

      <Anatomy
        id="18-005"
        section={T1}
        phase="parts"
        title={<>client คือ socket ของแท็บเดียว</>}
        body={<>เรียกบน socket ที่ method รับมา — ไม่ใช่ browser ทั้งหน้าต่าง</>}
        pieces={[{ text: 'client', n: 1 }, { text: '.' }, { text: 'disconnect()', n: 2 }]}
        items={[<>socket ฝั่ง server ของแท็บ A</>, <>สั่งให้ socket นั้นตัดสายทันที</>]}
      />

      <Anatomy
        id="18-006"
        section={T1}
        phase="parts"
        title={<>@ConnectedSocket(): ขอ socket ของคนส่ง</>}
        pieces={[{ text: '@ConnectedSocket()', n: 1 }, { text: ' ' }, { text: 'client: Socket', n: 2 }]}
        items={[<>ติดหน้าพารามิเตอร์ของ method ที่รับ event</>, <>Nest ใส่ socket ของแท็บที่ส่ง event มาให้</>]}
        notice={<>บทนี้ให้มาแล้ว</>}
      />

      <Example
        id="18-007"
        section={T1}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: example:disconnect</>}
        body={<>server รับ event แล้วตัดสายของ socket ที่ได้มา · client จึงได้ reason ว่า server เป็นคนตัด</>}
        snippet="example"
        lines={[[19, 23]]}
        highlight={[[22, 22]]}
      />

      <Error
        id="18-008"
        section={T1}
        phase="watchout"
        title={<>ถูกตัดแล้วไม่ต่อใหม่เอง</>}
        symptom={<>แท็บที่ถูก <C>kick</C> ค้าง ไม่กลับมาเอง</>}
        cause={<>reason คือ <C>io server disconnect</C></>}
        fix={<>ต้องสั่งต่อเองด้วย <C>socket.connect()</C> — บท 19</>}
        visual={<ReasonChart highlight="retry" />}
      />

      <Steps
        id="18-009"
        section="Closing"
        title={<>ลงมือทำบท 18</>}
        items={[
          <>เปิด <C>lessons/18-server-disconnect/server.ts</C></>,
          <>ใต้ 👉 ใน <C>kick</C> ลบ <C>todo(1)</C> แล้วทำข้อ 1</>,
          <>รัน <C>pnpm chapter 18</C></>,
        ]}
      />

      <Output id="18-010" section="Closing" title={<>ก่อนทำ: ข้อ 1 ยังไม่ทำ</>} body={<>ผลรันจริงบน branch main</>} snippet="runMain" />

      <Output id="18-011" section="Closing" title={<>ทำเสร็จ: ผ่านทุกข้อ</>} body={<>ผลรันจริงบน branch solutions</>} snippet="runSolutions" />

      <Summary
        id="18-012"
        section="Closing"
        title={<>สรุป และบทถัดไป</>}
        items={[
          <><C>client</C> = socket ฝั่ง server ของแท็บหนึ่ง</>,
          <><C>client.disconnect()</C> ตัดสายแท็บนั้น</>,
          <>บท 19: ต่อใหม่เองด้วย <C>socket.connect()</C></>,
        ]}
        visual={<ServerHangup focus="socket" />}
      />

      <Sources
        id="18-013"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://socket.io/docs/v4/server-api/#socketdisconnectclose">Socket.IO: Server API — socket.disconnect(close?)</A>,
          <A href="https://socket.io/docs/v4/server-socket-instance/">Socket.IO: the Socket instance (server-side)</A>,
          <A href="https://docs.nestjs.com/websockets/gateways">NestJS: Gateways</A>,
        ]}
      />
    </Deck>
  );
}
