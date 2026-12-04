import { A, Anatomy, C, Cover, Deck, Error, Example, Explain, Flow, Sources, Summary } from '../components';
import { PageSocket } from '../visuals/part-22';
import { listings, meta, outputs } from './part-22.data';

const T1 = 'useEffect กับ cleanup';

export default function Part22() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="22-001"
        section="Opening"
        title={<>useEffect, cleanup และ Strict Mode</>}
        body={<>จบบทนี้: ให้ effect เริ่มงานตอนเปิดหน้า แล้วคืน function ที่เก็บกวาดตอนออกจากหน้า</>}
      />

      <Explain
        id="22-002"
        section="Opening"
        title={<>บทที่แล้ว: ตัวฟังอยู่บน socket ใน store</>}
        body={<>socket อยู่ใน store นอกหน้า ปิดหน้าไปก็ยังต่ออยู่ และตัวฟังยังติดอยู่ บทนี้ย้ายสองงานนั้นไปไว้ใน effect</>}
        visual={<PageSocket step="known" />}
      />

      <Explain
        id="22-003"
        section={T1}
        phase="know"
        title={<>เปิดหน้าเริ่มงาน ออกจากหน้าเก็บกวาด</>}
        body={<><C>useEffect</C> รับ function ที่เริ่มงานหลังหน้าขึ้นจอ (setup) และเก็บ function ที่มันคืนไว้ (cleanup) เรียกตอนออกจากหน้า</>}
        visual={<PageSocket step="cycle" />}
      />

      <Explain
        id="22-004"
        section={T1}
        phase="know"
        title={<>Strict Mode: ตอน dev setup ทำงานสองครั้ง</>}
        body={<>React เรียก setup → cleanup → setup ก่อนรอบจริง เพื่อจับ effect ที่เก็บกวาดไม่ครบ เฉพาะตอน dev</>}
        visual={<PageSocket step="strict" />}
      />

      <Explain
        id="22-005"
        section={T1}
        phase="parts"
        title={<>ต่อไป: 5 ส่วนของ useEffect</>}
        body={<>5 สไลด์ต่อไปดูทีละส่วนตามเลขในภาพ: รูปของ call, setup, ตัวที่คืนมา, <C>[]</C> และสิ่งที่ใส่ใน cleanup</>}
        visual={<PageSocket step="numbered" />}
      />

      <Anatomy
        id="22-006"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 1 รูปของ useEffect</>}
        pieces={[
          { text: 'useEffect(', n: 1 },
          { text: '() => { …; return ', n: 2 },
          { text: '() => { … }', n: 3 },
          { text: '; }, ' },
          { text: '[]', n: 4 },
          { text: ')' },
        ]}
        items={[
          <>ชื่อ hook: เรียกที่หัว component</>,
          <>setup: function ที่เริ่มงาน</>,
          <>cleanup: function ที่ setup คืนมา</>,
          <><C>[]</C>: ทำครั้งเดียวต่อการเปิดหน้า</>,
        ]}
      />

      <Explain
        id="22-007"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 2 setup: ทำงานหลังหน้าขึ้นจอ</>}
        body={<>function ที่ให้ไปทำงานหลังหน้าแสดงแล้ว ไม่ใช่ระหว่าง render จึงเริ่มงานนอก React อย่างต่อสายได้</>}
        visual={<PageSocket step="cycle" highlight="setup" />}
      />

      <Explain
        id="22-008"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 3 ตัวที่คืนมา: cleanup</>}
        body={<>React เก็บ function ที่ setup คืนไว้ เรียกตอนออกจากหน้า และเรียกก่อน setup รอบใหม่</>}
        visual={<PageSocket step="cycle" highlight="cleanup" />}
      />

      <Explain
        id="22-009"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 4 []: ทำครั้งเดียว</>}
        body={<><C>[]</C> คือช่องของค่าที่ effect เฝ้า: ว่าง = ทำครั้งเดียวต่อการเปิดหน้า (dev เห็นสองเพราะ Strict Mode) ไม่ใส่ = ทุกครั้งที่ render</>}
        visual={<PageSocket step="deps" />}
      />

      <Explain
        id="22-010"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 5 ใน cleanup ใส่อะไร</>}
        body={<>setup เริ่มอะไร cleanup ต้องหยุดให้ครบ: ที่นี่คือตัวฟังและสาย; setup ที่ไม่ได้เริ่มอะไรไม่ต้องคืน function</>}
        visual={<PageSocket step="after" />}
      />

      <Example
        id="22-011"
        section={T1}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: connect คืน cleanup</>}
        body={<><C>connect</C> เป็น action ของ store: เปิดสายแล้วคืน function ปิดสาย ผลรันจริงเรียก function ที่คืนมาแล้วพิมพ์ <C>connected</C></>}
        snippet="exampleConnect"
        lines={[[36, 42]]}
        highlight={[[39, 39]]}
      />

      <Explain
        id="22-012"
        section={T1}
        phase="watchout"
        title={<>ต่อไป: 3 ข้อผิดพลาดตอนเก็บกวาด</>}
        body={<>3 สไลด์ต่อไปอ่านตามลำดับนี้</>}
        visual={<Flow steps={['อาการ', 'สาเหตุ', 'วิธีแก้']} />}
      />

      <Error
        id="22-013"
        section={T1}
        phase="watchout"
        title={<>ไม่คืน cleanup: ตัวฟังซ้อน</>}
        symptom={<>ข่าวขึ้นสองครั้งในหน้าเดียว</>}
        cause={<>setup รอบแรกไม่ถูกถอด</>}
        fix={<>คืน function ที่หยุดสิ่งที่ setup เริ่ม</>}
        visual={<PageSocket step="strict" wrong="noreturn" />}
      />

      <Error
        id="22-014"
        section={T1}
        phase="watchout"
        title={<>ปิดสายอย่างเดียว ไม่ถอดตัวฟัง</>}
        symptom={<>กลับเข้าหน้าแล้วข่าวขึ้นสองครั้ง</>}
        cause={<>ตัวฟังที่ไม่ได้ <C>off</C> ยังอยู่ พอกลับมาถึงติดเพิ่มอีกตัว</>}
        fix={<>cleanup ต้องหยุดให้ครบทุกอย่าง</>}
        visual={<PageSocket step="cycle" wrong="left" />}
      />

      <Error
        id="22-015"
        section={T1}
        phase="watchout"
        title={<>ปิด Strict Mode ให้อาการหาย</>}
        symptom={<>ปิดแล้วข่าวขึ้นครั้งเดียว</>}
        cause={<>โปรดักชันทำครั้งเดียว แต่บั๊กตอนกลับเข้าหน้ายังอยู่</>}
        fix={<>แก้ที่ cleanup ไม่ใช่ปิด Strict Mode</>}
        visual={<PageSocket step="strict" wrong="off" />}
      />

      <Summary
        id="22-016"
        section="Closing"
        title={<>ทำได้แล้ว และบทถัดไป</>}
        items={[
          <><C>setup</C> คืน cleanup ให้เก็บกวาด</>,
          <>Strict Mode ทำซ้ำใน dev</>,
          <>บท 23: client ส่ง event หา server</>,
          <>แบบฝึก: <C>lessons/22-effect-strict-mode</C></>,
        ]}
        visual={<PageSocket step="cycle" />}
      />

      <Sources
        id="22-017"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://react.dev/reference/react/useEffect">React Docs: useEffect</A>,
          <A href="https://react.dev/reference/react/StrictMode">React Docs: StrictMode</A>,
          <A href="https://react.dev/learn/synchronizing-with-effects">React Docs: Synchronizing with Effects</A>,
          <A href="https://socket.io/docs/v4/client-api/#socketoffeventname-listener">Socket.IO Docs: Client API (socket.off)</A>,
        ]}
      />
    </Deck>
  );
}
