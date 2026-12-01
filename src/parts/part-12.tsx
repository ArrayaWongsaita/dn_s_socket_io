import { A, Anatomy, C, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { NamespaceMap } from '../visuals/part-12';
import { listings, meta, outputs } from './part-12.data';

const T1 = 'io(): ต่อเข้า namespace';

export default function Part12() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="12-001"
        section="Opening"
        title={<>{T1}</>}
        body={<>gateway ฝั่ง server พร้อมแล้ว (บท 10–11) · บทนี้ฝั่ง client ต่อเข้าไปคุยด้วย io()</>}
      />

      <Objectives
        id="12-002"
        section="Opening"
        title={<>จบบทนี้คุณจะ…</>}
        items={[
          <>อธิบายได้ว่า <C>io()</C> รับที่อยู่ = url + namespace</>,
          <>เขียน <C>io()</C> ต่อเข้า <C>/lesson12</C> ได้</>,
          <>รู้ว่าลืม namespace แล้วจะไปต่อที่ <C>/</C> แทน</>,
        ]}
      />

      <Topic
        id="12-003"
        section={T1}
        title={<>{T1}</>}
        body={<>ที่อยู่เดียวบอกทั้ง server และช่องที่จะเข้า</>}
        visual={<NamespaceMap />}
      />

      <Explain
        id="12-004"
        section={T1}
        phase="know"
        title={<>ที่อยู่เดียว = url + namespace</>}
        body={<>ที่อยู่เต็มมีสองท่อน: url ของ server กับชื่อ namespace — บทนี้คือ <C>http://localhost:3001/lesson12</C></>}
        visual={<NamespaceMap focus="address" />}
      />

      <Explain
        id="12-005"
        section={T1}
        phase="know"
        title={<>io() สร้าง socket แล้วเริ่มต่อให้เอง</>}
        body={<>เรียก <C>io(address)</C> ครั้งเดียว ได้ socket กลับมา แล้วมันเริ่มต่อทันที ไม่ต้องสั่งอะไรเพิ่ม</>}
        visual={<NamespaceMap focus="connect" />}
      />

      <Anatomy
        id="12-006"
        section={T1}
        phase="parts"
        title={<>io(): ที่อยู่แยกเป็นสามส่วน</>}
        body={<>ที่อยู่คือ url + namespace</>}
        pieces={[
          { text: 'io', n: 1 },
          { text: '(' },
          { text: 'serverUrl', n: 2 },
          { text: " + '/" },
          { text: 'namespace', n: 3 },
          { text: "'" },
          { text: ')' },
        ]}
        items={[
          <>ฟังก์ชันที่ import จาก socket.io-client</>,
          <>url ของ server</>,
          <>ชื่อ namespace ของ gateway</>,
        ]}
      />

      <Explain
        id="12-007"
        section={T1}
        phase="parts"
        title={<>namespace คือช่องของ gateway</>}
        body={<>server เดียวมีหลาย namespace ได้ · <C>/lesson12</C> คือชื่อช่องของ gateway ที่เราจะต่อเข้า</>}
        visual={<NamespaceMap focus="namespace" />}
      />

      <Example
        id="12-008"
        section={T1}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: openExample</>}
        body={<>สร้าง socket ด้วย <C>io(address)</C> แล้วถาม <C>hello</C> — ผลรันจริงจาก check:</>}
        snippet="example"
        lines={[[9, 9], [26, 26], [28, 28]]}
        highlight={[[26, 26]]}
      />

      <Error
        id="12-009"
        section={T1}
        phase="watchout"
        title={<>ลืม namespace แล้วต่อเข้า /</>}
        symptom={<>ต่อติด แต่ถาม hello แล้วเงียบ</>}
        cause={<><C>io(url)</C> ไปที่ <C>/</C> ซึ่งไม่มี gateway</>}
        fix={<>ต่อท้าย url ด้วย <C>/lesson12</C></>}
        visual={<NamespaceMap mode="missing" />}
      />

      <Steps
        id="12-010"
        section="Closing"
        title={<>ลงมือทำบท 12</>}
        items={[
          <>เปิด <C>lessons/12-io-connect/client.ts</C></>,
          <>ใต้ 👉 ลบ <C>todo(1)</C> แล้วเขียน <C>io()</C> ต่อเข้า <C>lesson12</C> แล้วเก็บใน state</>,
          <><C>io</C> กับ <C>ask</C> ให้มาแล้ว</>,
          <>รัน <C>pnpm chapter 12</C></>,
        ]}
      />

      <Output id="12-011" section="Closing" title={<>ก่อนทำ: ข้อ 1 ยังไม่ทำ</>} body={<>ผลรันจริงบน branch main</>} snippet="runMain" />

      <Output id="12-012" section="Closing" title={<>ทำเสร็จ: ผ่านทุกข้อ</>} body={<>ผลรันจริงบน branch solutions</>} snippet="runSolutions" />

      <Summary
        id="12-013"
        section="Closing"
        title={<>สรุป และบทถัดไป</>}
        items={[
          <><C>io()</C> รับที่อยู่ = url + namespace</>,
          <><C>io(address)</C> สร้าง socket แล้วต่อเอง</>,
          <>ลืม namespace → ต่อเข้า <C>/</C></>,
          <>บท 13: รอ <C>connect</C> แล้วอ่าน <C>socket.id</C></>,
        ]}
        visual={<NamespaceMap />}
      />

      <Sources
        id="12-014"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://socket.io/docs/v4/namespaces/">Socket.IO: Namespaces</A>,
          <A href="https://socket.io/docs/v4/client-api/#io-url-options">Socket.IO client API: io()</A>,
          <A href="https://docs.nestjs.com/websockets/gateways">NestJS: Gateways</A>,
        ]}
      />
    </Deck>
  );
}
