import { A, Anatomy, C, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { DoubleEars, EffectTimeline } from '../visuals/part-22';
import { listings, meta, outputs } from './part-22.data';

const T1 = 'useEffect กับ cleanup';

export default function Part22() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="22-001"
        section="Opening"
        title={<>useEffect, cleanup และ Strict Mode</>}
        body={<>ปิดฝั่ง client: งานที่เริ่มตอนเปิดหน้า ต้องมีคนเก็บกวาดตอนออกจากหน้า</>}
      />

      <Objectives
        id="22-002"
        section="Opening"
        title={<>จบบทนี้คุณจะ…</>}
        items={[
          <>บอกได้ว่า <C>useEffect</C> ทำงานเมื่อไหร่</>,
          <>คืน cleanup ให้ React เรียกตอนออกจากหน้า</>,
          <>รู้ว่า Strict Mode ทำ effect ซ้ำ จึงต้องคืน cleanup</>,
        ]}
      />

      <Topic id="22-003" section={T1} title={<>{T1}</>} body={<>ตั้งของไว้ตอน mount เก็บกวาดตอน unmount</>} visual={<EffectTimeline />} />

      <Explain
        id="22-004"
        section={T1}
        phase="know"
        title={<>mount แล้ว effect ทำงาน แล้วเก็บ cleanup ไว้</>}
        body={<>สิ่งที่ให้ <C>useEffect</C> ไป ทำงานหลังหน้าแสดง · React เก็บ function ที่มันคืนไว้ เรียกตอนออกจากหน้า</>}
        visual={<EffectTimeline focus="setup" />}
      />

      <Explain
        id="22-005"
        section={T1}
        phase="know"
        title={<>Strict Mode: ตอน dev effect ทำงานสองรอบ</>}
        body={<>React ทำ setup → cleanup → setup เพื่อจับ effect ที่เก็บกวาดไม่ครบ ใน dev งานจึงเริ่มใหม่หนึ่งครั้ง</>}
        visual={<EffectTimeline mode="strict" />}
      />

      <Anatomy
        id="22-006"
        section={T1}
        phase="parts"
        title={<>ส่วนประกอบของ useEffect</>}
        pieces={[
          { text: 'useEffect(', n: 1 },
          { text: '() => { …; return ', n: 2 },
          { text: '() => { cleanup }', n: 3 },
          { text: '; }, ' },
          { text: '[]', n: 4 },
          { text: ')' },
        ]}
        items={[
          <>hook เดียวของคอร์สนี้</>,
          <>function ที่ทำงานหลังหน้าแสดง</>,
          <>function ที่คืน = งานเก็บกวาด</>,
          <><C>[]</C> = ทำครั้งเดียว ไม่ต้องเฝ้าค่า</>,
        ]}
      />

      <Example
        id="22-007"
        section={T1}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: connect คืน cleanup</>}
        body={<><C>connect</C> เปิดสายแล้วคืน function ที่ปิดสาย check เรียกมันแล้วพิมพ์ผลจริง</>}
        snippet="exampleConnect"
        lines={[[36, 42]]}
        highlight={[[39, 39]]}
      />

      <Example
        id="22-008"
        section={T1}
        phase="example"
        title={<>start: สามคำสั่งที่หน้าเว็บเรียก</>}
        body={<>function ที่ <C>start</C> คืนมาคือ cleanup ที่ <C>useEffect</C> เรียกตอนออกจากหน้า</>}
        notice={<>ใต้บรรทัดสุดท้ายของภาพคือ ข้อ 1 ที่คุณเขียน</>}
        snippet="exampleStart"
        lines={[[50, 53]]}
      />

      <Error
        id="22-009"
        section={T1}
        phase="watchout"
        title={<>ไม่คืน cleanup: listener ซ้อน</>}
        symptom={<>ข่าวขึ้นซ้ำ 2 ครั้งในหน้าเดียว</>}
        cause={<>Strict Mode เรียก effect ซ้ำ รอบแรกจึงไม่ถูกถอด</>}
        fix={<>effect ที่เริ่มอะไร ต้องคืน function ที่หยุดมัน</>}
        visual={<DoubleEars />}
      />

      <Steps
        id="22-010"
        section="Closing"
        title={<>ลงมือทำบท 22</>}
        items={[
          <>เปิด <C>lessons/22-effect-strict-mode/client.ts</C></>,
          <>ใต้ 👉 ลบ <C>todo(1)</C> แล้วเขียนข้อ 1</>,
          <>ตัวอย่างกับ <C>server.ts</C> ให้มาแล้ว</>,
          <><C>pnpm chapter 22</C></>,
          <><C>pnpm dev</C> เปิดหน้าบท 22</>,
        ]}
      />

      <Output id="22-011" section="Closing" title={<>ก่อนทำ: ข้อ 1 ยังไม่ทำ</>} body={<>ผลรันจริงบน branch main</>} snippet="runMain" />

      <Output id="22-012" section="Closing" title={<>ทำเสร็จ: ผ่านทุกข้อ</>} body={<>ผลรันจริงบน branch solutions</>} snippet="runSolutions" />

      <Summary
        id="22-013"
        section="Closing"
        title={<>สรุป และบทถัดไป</>}
        items={[
          <><C>useEffect</C> ทำงานหลังหน้าแสดง และคืน cleanup ให้ React</>,
          <>Strict Mode ทำซ้ำใน dev ต้องคืน cleanup ทุกครั้ง</>,
          <>บท 23: client ส่ง event หา server ด้วย <C>emit</C></>,
        ]}
        visual={<EffectTimeline />}
      />

      <Sources
        id="22-014"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://react.dev/reference/react/useEffect">React: useEffect</A>,
          <A href="https://react.dev/reference/react/StrictMode">React: StrictMode</A>,
        ]}
      />
    </Deck>
  );
}
