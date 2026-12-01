import { A, Anatomy, C, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { GateQueue } from '../visuals/part-41';
import { listings, meta, outputs } from './part-41.data';

const T1 = 'server.use: ด่านตรวจตอนต่อ';

export default function Part41() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="41-001"
        section="Opening"
        title={<>ด่านตรวจตอนต่อ: <C>server.use</C></>}
        body={<>ด่านที่ตัดสินก่อนสายจะต่อเสร็จ — ผ่าน หรือไม่ให้ผ่าน</>}
      />

      <Objectives
        id="41-002"
        section="Opening"
        title={<>จบบทนี้คุณจะ…</>}
        items={[
          <>วางด่านให้ namespace ด้วย <C>server.use</C></>,
          <>ตัดสินด้วย <C>next()</C> หรือ <C>next(new Error(...))</C></>,
          <>บอกได้ว่าสายที่ไม่ผ่านได้ <C>connect_error</C> ไม่ใช่ <C>connect</C></>,
        ]}
      />

      <Topic id="41-003" section={T1} title={<>{T1}</>} body={<>ทุกสายที่ต่อเข้ามาต้องผ่านด่านนี้ก่อน</>} visual={<GateQueue />} />

      <Explain
        id="41-004"
        section={T1}
        phase="know"
        title={<>ทุกสายผ่านด่านก่อนถึง gateway</>}
        body={<><C>server.use</C> วางฟังก์ชันด่าน (middleware) ไว้หน้าประตู รันทุกครั้งที่มีสายใหม่ สายจะผ่านได้เมื่อด่านเรียก <C>next()</C></>}
        visual={<GateQueue mode="pass" />}
      />

      <Explain
        id="41-005"
        section={T1}
        phase="know"
        title={<>ไม่ผ่านด่าน ไม่ได้เข้า gateway</>}
        body={<>ด่านเรียก <C>next(new Error(...))</C> แทน — สายนั้นได้ event <C>connect_error</C> พร้อมข้อความ ไม่ได้ <C>connect</C></>}
        visual={<GateQueue mode="reject" />}
      />

      <Anatomy
        id="41-006"
        section={T1}
        phase="parts"
        title={<>ด่านเขียนด้วย server.use</>}
        pieces={[
          { text: 'server.use', n: 1 },
          { text: '(' },
          { text: '(socket, next)', n: 2 },
          { text: ' => ' },
          { text: '…', n: 3 },
          { text: ')' },
        ]}
        items={[
          <>ลงทะเบียนด่านให้ namespace นี้</>,
          <><C>socket</C> = สายที่กำลังต่อ · <C>next</C> = ตัวที่ด่านเรียกเพื่อตัดสิน</>,
          <>… คือที่เขียนว่าด่านตรวจอะไรก่อนตอบ</>,
        ]}
      />

      <Anatomy
        id="41-007"
        section={T1}
        phase="parts"
        title={<>ไม่ให้ผ่าน: ส่ง Error กลับไป</>}
        pieces={[
          { text: 'next', n: 1 },
          { text: '(' },
          { text: 'new Error', n: 2 },
          { text: '(' },
          { text: "'ข้อความ'", n: 3 },
          { text: '))' },
        ]}
        items={[
          <><C>next()</C> เปล่า ๆ = ปล่อยผ่าน สายได้ <C>connect</C></>,
          <><C>new Error(...)</C> = ไม่ให้ผ่าน สายได้ <C>connect_error</C></>,
          <>ข้อความใน Error ไปถึง client</>,
        ]}
      />

      <Example
        id="41-008"
        section={T1}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: ด่านที่ผ่านเสมอ</>}
        body={<>ด่านนี้อยู่ใน <C>afterInit</C> ของ gateway — พิมพ์ว่า id ของสายมีค่า แล้วเรียก <C>next()</C> ให้ผ่าน</>}
        snippet="example"
        lines={[[15, 20]]}
        highlight={[[19, 19]]}
      />

      <Error
        id="41-009"
        section={T1}
        phase="watchout"
        title={<>ลืมเรียก next(): สายค้างรอ</>}
        symptom={<>ไม่ได้ <C>connect</C> และไม่ได้ <C>connect_error</C></>}
        cause={<>ทางออกของด่านไม่มี <C>next()</C></>}
        fix={<>ทุกทางออกต้องลงท้ายด้วย <C>next(...)</C></>}
        visual={<GateQueue mode="stuck" />}
      />

      <Steps
        id="41-010"
        section="Closing"
        title={<>ลงมือทำบท 41</>}
        items={[
          <>เปิด <C>lessons/41-server-use/server.ts</C></>,
          <>ใต้ 👉 ลบ <C>todo(1)</C> แล้วเขียนด่าน</>,
          <>client ส่ง token มากับ <C>auth</C> ให้มาแล้ว</>,
          <>รัน <C>pnpm chapter 41</C></>,
        ]}
      />

      <Output id="41-011" section="Closing" title={<>ก่อนทำ: ข้อ 1 ยังไม่ทำ</>} body={<>ผลรันจริงบน branch main</>} snippet="runMain" />

      <Output id="41-012" section="Closing" title={<>ทำเสร็จ: ผ่านทุกข้อ</>} body={<>ผลรันจริงบน branch solutions</>} snippet="runSolutions" />

      <Summary
        id="41-013"
        section="Closing"
        title={<>สรุป และบทถัดไป</>}
        items={[
          <><C>server.use</C> วางด่านก่อนสายจะต่อเสร็จ</>,
          <><C>next()</C> ให้ผ่าน · <C>next(new Error(...))</C> ไม่ให้ผ่าน</>,
          <>บท 42: <C>socket.data</C> และ <C>connect_error</C></>,
        ]}
        visual={<GateQueue />}
      />

      <Sources
        id="41-014"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://socket.io/docs/v4/middlewares/">Socket.IO: Middlewares</A>,
          <A href="https://docs.nestjs.com/websockets/gateways">NestJS: Gateways</A>,
        ]}
      />
    </Deck>
  );
}
