import { A, Anatomy, B, C, Code, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { EffectCycle, Listeners, NextEmit, Renders } from '../visuals/part-06';
import { listings, meta, outputs } from './part-06.data';

const T1 = 'เก็บ socket ข้าม render';
const T2 = 'ติดและถอด listener';
const T3 = 'useEffect, cleanup และ Strict Mode';

export default function Part06() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover id="6-001" section="Opening" title={<>Socket ใน React</>} body={<>หนึ่งหน้า หนึ่งสาย ไม่ซ้อน ไม่ค้าง</>} />
      <Objectives
        id="6-002"
        section="Opening"
        title={<>จบบทนี้คุณจะ…</>}
        items={[
          <>เก็บ <B>socket ตัวเดิม</B> ไว้ใช้ข้าม render</>,
          <>ติดและถอด listener ด้วย <B>ฟังก์ชันตัวเดิม</B></>,
          <>รู้ว่า <C>useEffect</C> เรียก <B>cleanup</B> ตอนไหน แม้ Strict Mode ลอง setup ซ้ำ</>,
        ]}
      />

      <Topic id="6-003" section={T1} title={<>{T1}</>} body={<>render ใหม่ยังได้ socket เดิมจาก state</>} visual={<Renders />} />
      <Explain
        id="6-004"
        section={T1}
        phase="know"
        title={<>component ถูกเรียกใหม่ทุก render</>}
        body={<>component คือฟังก์ชัน พอ React render ก็เรียกฟังก์ชันนี้ใหม่ คำสั่งใน body จึง <B>ทำซ้ำทุกรอบ</B></>}
        visual={<Renders mode="renders" />}
      />
      <Code
        id="6-005"
        section={T1}
        phase="know"
        title={<>client.ts คือ zustand store ของบทนี้</>}
        body={<>state มี <C>socket</C>, <C>connected</C>, <C>welcomes</C> · <C>start</C> มีข้อ 1–3 · <C>connect</C> เปิดสาย · <C>askOnline</C> ถามจำนวนสาย</>}
        snippet="store"
        lines={[[13, 19], [22, 25]]}
      />
      <Explain
        id="6-006"
        section={T1}
        phase="parts"
        title={<>store เก็บ socket ตัวเดิมข้าม render</>}
        body={<><C>start</C> เก็บ socket ลง store (ข้อ 1) เวลา render ใหม่ <C>page.tsx</C> บรรทัด 14 อ่าน socket ตัวเดิมจาก <C>useLesson()</C></>}
        visual={<Renders mode="once" />}
      />
      <Explain
        id="6-007"
        section={T1}
        phase="parts"
        title={<>ไม่สร้าง socket ตอน render บน server</>}
        body={<>ตอน render บน server ค่า <C>socket</C> เริ่มที่ <C>null</C> พออยู่ใน browser แล้ว <C>useEffect</C> จึงเรียก <C>start</C></>}
        visual={<Renders mode="server" />}
      />
      <Explain
        id="6-008"
        section={T1}
        phase="parts"
        title={<>autoConnect: false รอให้สั่งต่อ</>}
        body={<>นำเข้า <C>io</C> จาก <C>socket.io-client</C> ใช้ <C>{'io(namespaceUrl, { autoConnect: false })'}</C> ให้รอ <C>connect()</C> ใน <C>start</C> ข้อ 1 (<C>client.ts:31</C>)</>}
        visual={<Renders mode="asleep" />}
      />
      <Error
        id="6-009"
        section={T1}
        phase="watchout"
        title={<>เรียก io() ตรงๆ ใน component</>}
        symptom={<>สายเพิ่มขึ้นทุก render</>}
        cause={<>body ของ component ทำซ้ำทุกรอบ</>}
        fix={<>สร้างใน <C>start</C> ตอน setup แล้วเก็บใน store</>}
        visual={<Renders mode="naive" />}
      />

      <Topic id="6-010" section={T2} title={<>{T2}</>} body={<>ฟังก์ชันที่ฝากไว้กับชื่อ event</>} visual={<Listeners />} />
      <Explain
        id="6-011"
        section={T2}
        phase="know"
        title={<>welcome มาถึง: ทุกตัวที่ติดไว้ทำงาน</>}
        body={<>ฟังก์ชันที่ฝากไว้กับชื่อ event เรียกว่า <B>listener</B> พอ <C>welcome</C> มาถึง socket จะเรียกทุกตัวที่ฟังชื่อนี้</>}
        visual={<Listeners mode="trace" />}
      />
      <Code
        id="6-012"
        section={T2}
        phase="parts"
        title={<>client.emit ส่งถึงสายที่เพิ่งต่อ</>}
        body={<><C>client.emit(event, payload)</C> ส่งชื่อกับข้อมูลให้ socket นั้น <C>handleConnection</C> ส่ง <C>welcome</C> ที่ <C>server.ts</C> บรรทัด 20</>}
        snippet="server"
        lines={[[18, 21]]}
        highlight={[[20, 20]]}
      />
      <Explain
        id="6-013"
        section={T2}
        phase="parts"
        title={<>socket.on ติดเพิ่มทีละตัว</>}
        body={<><C>socket.on(event, handler)</C> ฝากฟังก์ชันไว้กับ event เรียกสองครั้งก็ติดสองตัว ใช้ใน <C>start</C> ข้อ 2 ที่ <C>client.ts</C> บรรทัด 45</>}
        visual={<Listeners mode="double" />}
      />
      <Explain
        id="6-014"
        section={T2}
        phase="parts"
        title={<>socket.off ถอดด้วยฟังก์ชันตัวเดิม</>}
        body={<><C>socket.off(event, handler)</C> ถอดเฉพาะฟังก์ชันตัวเดิม เขียนใหม่หน้าตาเหมือนกันก็คนละตัว ใช้ใน cleanup ของ <C>start</C> ข้อ 3 บรรทัด 54</>}
        visual={<Listeners mode="off" />}
      />
      <Anatomy
        id="6-015"
        section={T2}
        phase="parts"
        title={<>socket.listeners ดูว่ามีใครฟังอยู่</>}
        body={<><C>check.test.ts</C> บรรทัด 49 ใช้นับ บรรทัด 107 เช็กว่า listener ตัวอื่นยังอยู่</>}
        pieces={[
          { text: 'socket' },
          { text: '.listeners', n: 1 },
          { text: '(' },
          { text: 'event', n: 2 },
          { text: ')' },
        ]}
        items={[
          <>คืนรายการฟังก์ชันที่ติดไว้</>,
          <>ชื่อ event ที่อยากตรวจ</>,
        ]}
      />
      <Code
        id="6-016"
        section={T2}
        phase="example"
        title={<>log ของหน้าเว็บก็ติดและถอดแบบนี้</>}
        body={<><C>useSocketLog</C> ติด <C>onError</C> ให้ <C>connect_error</C> แล้วถอดด้วยฟังก์ชันตัวเดิมใน cleanup</>}
        snippet="socketLog"
        lines={[[19, 19], [25, 25], [31, 31]]}
      />
      <Error
        id="6-017"
        section={T2}
        phase="watchout"
        title={<>off('connect') โดยไม่ส่งฟังก์ชัน</>}
        symptom={<>log ไม่บอก connect อีกเลย</>}
        cause={<>off ที่ไม่มีฟังก์ชัน ถอดทุกตัวของ event นั้น</>}
        fix={<>ส่งฟังก์ชันตัวเดิมไปกับ <C>off</C></>}
        visual={<Listeners mode="offAll" />}
      />

      <Topic id="6-018" section={T3} title={<>{T3}</>} body={<>ต่อตอนเข้า เก็บกวาดตอนออก</>} visual={<EffectCycle />} />
      <Explain
        id="6-019"
        section={T3}
        phase="know"
        title={<>useEffect เรียก setup แล้วเก็บ cleanup ไว้</>}
        body={<><C>useEffect(setup, [deps])</C> เรียก setup ตอน mount แล้วเรียก cleanup ตอน unmount หรือก่อน setup ใหม่เมื่อ deps เปลี่ยน</>}
        visual={<EffectCycle />}
      />
      <Code
        id="6-020"
        section={T3}
        phase="know"
        title={<>หน้าเว็บคืน cleanup ให้ React</>}
        body={<><C>page.tsx</C> บรรทัด 17 เรียก <C>start</C> จาก store ผ่าน <C>getState()</C> แล้วคืน cleanup ให้ React <C>[]</C> คือไม่มีค่าที่ต้องเฝ้าดู</>}
        snippet="page"
        lines={[[17, 21]]}
        highlight={[[17, 17]]}
      />
      <Explain
        id="6-021"
        section={T3}
        phase="parts"
        title={<>setup: ติด listener ก่อน แล้วค่อยต่อ</>}
        body={<>พอ <C>socket</C> เปลี่ยน <C>useSocketLog</C> เริ่มฟังก่อน แล้ว effect ที่ <C>page.tsx</C> บรรทัด 19–21 จึงเรียก <C>connect</C> ทันรับ <C>welcome</C> แรก</>}
        visual={<EffectCycle focus="setup" />}
      />
      <Explain
        id="6-022"
        section={T3}
        phase="parts"
        title={<>cleanup: ถอด listener และตัดสาย</>}
        body={<>cleanup ของ <C>start</C> ที่ <C>client.ts</C> บรรทัด 54 (ข้อ 3) ถอด listener แล้วใช้ <C>socket.disconnect()</C> ตัดสาย จากนั้น store คืนค่าเริ่มต้น</>}
        visual={<EffectCycle focus="cleanup" />}
      />
      <Explain
        id="6-023"
        section={T3}
        phase="parts"
        title={<>Strict Mode ลองเรียก effect ซ้ำ</>}
        body={<>ตอน dev React ทำ setup → cleanup → setup เพื่อจับ cleanup ที่ไม่ครบ Next.js เปิด Strict Mode ให้ใน App Router</>}
        visual={<EffectCycle mode="strict" />}
      />
      <Example
        id="6-024"
        section={T3}
        phase="example"
        title={<>หนึ่งแท็บ หนึ่งสาย</>}
        body={<><C>askOnline</C> ส่ง <C>online</C> ด้วย <C>emitWithAck</C> รอจำนวนสายจาก <C>countOnline</C> ที่ <C>server.ts</C> บรรทัด 29 check ต่อสายเดียวจึงได้ 1</>}
        snippet="askOnline"
        lines={[[61, 61]]}
      />
      <Error
        id="6-025"
        section={T3}
        phase="watchout"
        title={<>effect ไม่คืน cleanup</>}
        symptom={<>เปิดอยู่สายเดียว แต่ welcome ขึ้นซ้ำ</>}
        cause={<>Strict Mode เรียก setup ซ้ำ listener ซ้อนกัน</>}
        fix={<>คืน cleanup ที่ off แล้ว disconnect</>}
        visual={<EffectCycle mode="broken" />}
      />
      <Example
        id="6-026"
        section={T3}
        phase="watchout"
        title={<>ผลรันจริงของ effect ที่ไม่มี cleanup</>}
        body={<>check ของบทจำลอง Strict Mode: เรียก effect เดิมสองรอบ</>}
        snippet="noCleanup"
        lines={[[62, 67]]}
      />

      <Steps
        id="6-027"
        section="Closing"
        title={<>แต่ละข้อใช้คำสั่งไหน</>}
        items={[
          <>ข้อ 1 <C>io</C> กับ <C>autoConnect</C> (สไลด์ 08)</>,
          <>ข้อ 2 <C>socket.on</C> (สไลด์ 13)</>,
          <>ข้อ 3 <C>socket.off</C> (สไลด์ 14) กับ <C>disconnect</C> (สไลด์ 22)</>,
        ]}
      />
      <Steps
        id="6-028"
        section="Closing"
        title={<>ลงมือทำบท 06</>}
        items={[
          <>เปิด <C>lessons/06-socket-in-react/client.ts</C></>,
          <>ใน <C>start</C> ลบ <C>todo(N)</C> ใต้แต่ละ 👉 แล้วทำข้อ 1–3</>,
          <>รัน <C>pnpm chapter 06</C></>,
          <><C>pnpm dev</C> เปิดบท 06 สองแท็บ กดถามจำนวนสาย</>,
        ]}
      />
      <Output id="6-029" section="Closing" title={<>ก่อนทำ: ข้อที่ยังไม่ทำขึ้นว่า skipped</>} body={<>ผลรันจริงบน branch main ไม่นับว่าผิด</>} snippet="runMain" />
      <Output id="6-030" section="Closing" title={<>ทำครบแล้ว: ผ่านทุกข้อ</>} body={<>ผลรันจริงบน branch solutions</>} snippet="runSolutions" />
      <Summary
        id="6-031"
        section="Closing"
        title={<>สรุป และบทถัดไป</>}
        items={[
          <>เก็บ socket ข้าม render ใน <C>useLesson</C></>,
          <><C>on</C> / <C>off</C> ด้วยฟังก์ชันตัวเดิม</>,
          <>cleanup: off แล้ว disconnect</>,
          <>บท 07: client ส่ง event หา server</>,
        ]}
        visual={<NextEmit />}
      />
      <Sources
        id="6-032"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://socket.io/how-to/use-with-react">Socket.IO + React</A>,
          <A href="https://socket.io/docs/v4/client-options/">Socket.IO: Options</A>,
          <A href="https://socket.io/docs/v4/client-api/">Socket.IO: Client API</A>,
          <A href="https://socket.io/docs/v4/server-api/#socketemiteventname-args-ack">Socket.IO: Server API</A>,
          <A href="https://react.dev/reference/react/useEffect">React: useEffect</A>,
          <A href="https://react.dev/reference/react/StrictMode">React: StrictMode</A>,
          <A href="https://nextjs.org/docs/app/api-reference/config/next-config-js/reactStrictMode">Next.js: Strict Mode</A>,
        ]}
      />
    </Deck>
  );
}
