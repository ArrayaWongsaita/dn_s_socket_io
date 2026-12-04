import { A, Anatomy, C, Cover, Deck, Error, Example, Explain, Flow, Sources, Summary } from '../components';
import { Gateway } from '../visuals/part-10';
import { listings, meta, outputs } from './part-10.data';

const T1 = 'gateway: class ที่รับสาย';

export default function Part10() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="10-001"
        section="Opening"
        title={<>gateway แรก</>}
        body={<>จบบทนี้: เขียน class ฝั่ง server ที่รับสาย Socket.IO เอง ให้ client ต่อเข้าช่องของบทนี้ได้ และรู้ว่าต้องลงทะเบียน class นี้ที่ไหน</>}
      />

      <Explain
        id="10-002"
        section="Opening"
        title={<>บท 09 จบที่ class ที่ให้มา</>}
        body={<>บท 09 ต่อเข้า Socket.IO ได้แล้ว ปลายสายฝั่ง server เป็น class ที่ให้มา บทนี้เขียน class นั้นเอง</>}
        visual={<Gateway step="known" />}
      />

      <Explain
        id="10-003"
        section={T1}
        phase="know"
        title={<>ปลายสายคือ class หนึ่ง</>}
        body={<>สายที่เปิดค้างไว้จากบท 09 มาจบที่ class ฝั่ง server — class ที่ติด <C>@WebSocketGateway</C> เรียกว่า gateway</>}
        visual={<Gateway step="class" />}
      />

      <Explain
        id="10-004"
        section={T1}
        phase="parts"
        title={<>ต่อไป: 3 ส่วนของ gateway</>}
        body={<>3 สไลด์ต่อไป: decorator ที่หัว class, namespace บนสาย, providers ที่ทำให้ Nest สร้าง class นี้</>}
        visual={<Gateway step="numbered" />}
      />

      <Anatomy
        id="10-005"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 1 @WebSocketGateway</>}
        pieces={[
          { text: '@WebSocketGateway', n: 1 },
          { text: '({ ' },
          { text: "namespace: 'lessonNN'", n: 2 },
          { text: ', cors: {…} })' },
        ]}
        items={[
          <>เหมือน <C>@Controller</C> แต่รับสาย Socket.IO ไม่ใช่ HTTP</>,
          <>namespace: ชื่อช่อง — <C>NN</C> = เลขบท</>,
        ]}
        body={<>cors: ให้เว็บพอร์ต 3000 ต่อได้ — คัดจากหัวไฟล์</>}
      />

      <Explain
        id="10-006"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 2 namespace: ชื่อช่องบนสาย</>}
        body={<>client ต่อที่ url เดียวกับ REST แล้วบอก namespace <C>/lesson10</C> · ชื่อสองฝั่งต้องตรงกัน · ไม่ใส่ = <C>/</C></>}
        visual={<Gateway step="namespace" highlight="namespace" />}
      />

      <Anatomy
        id="10-007"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 3 providers</>}
        pieces={[
          { text: '@Module', n: 1 },
          { text: '({ ' },
          { text: 'providers: ', n: 2 },
          { text: '[Lesson10Gateway]', n: 3 },
          { text: ' })' },
        ]}
        items={[
          <>บอกว่า module นี้มีอะไร</>,
          <>ที่ที่ Nest สร้าง class — ไม่ใช่ <C>controllers</C></>,
          <>class ที่ต้องอยู่ในรายการนี้</>,
        ]}
      />

      <Example
        id="10-008"
        section={T1}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: module กับ providers</>}
        body={<>module กับ providers ให้มาแล้ว · ที่ต้องเขียนคือ decorator ที่หัว class · ผลรันจริง: ข้อ 1 ยังไม่ทำ</>}
        snippet="example"
        lines={[[19, 20]]}
      />

      <Explain
        id="10-009"
        section={T1}
        phase="watchout"
        title={<>ต่อไป: 1 ข้อผิดพลาดที่ทำให้ต่อไม่ได้</>}
        body={<>สไลด์ถัดไปอ่านตามลำดับนี้: อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={['อาการ', 'สาเหตุ', 'วิธีแก้']} />}
      />

      <Error
        id="10-010"
        section={T1}
        phase="watchout"
        title={<>ลืมใส่ใน providers</>}
        symptom={<>client ต่อไม่ติด ขึ้น <C>Invalid namespace</C></>}
        cause={<>Nest ไม่สร้าง class ที่ไม่ได้อยู่ใน <C>providers</C></>}
        fix={<>ใส่ class ใน <C>providers</C> ของ module</>}
        visual={<Gateway step="providers" wrong="noproviders" />}
      />

      <Summary
        id="10-011"
        section="Closing"
        title={<>ทำได้แล้ว และบทถัดไป</>}
        items={[
          <>gateway = ปลายสายฝั่ง server</>,
          <>เขียนได้: class + namespace + <C>providers</C></>,
          <>บท 11: รับ event ด้วย <C>@SubscribeMessage</C></>,
          <>แบบฝึก: <C>lessons/10-gateway</C></>,
        ]}
        visual={<Gateway step="all" />}
      />

      <Sources
        id="10-012"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.nestjs.com/websockets/gateways">NestJS Documentation: Gateways</A>,
          <A href="https://docs.nestjs.com/providers">NestJS Documentation: Providers</A>,
          <A href="https://socket.io/docs/v4/namespaces/">Socket.IO Documentation: Namespaces</A>,
          <A href="https://socket.io/docs/v4/handling-cors/">Socket.IO Documentation: Handling CORS</A>,
        ]}
      />
    </Deck>
  );
}
