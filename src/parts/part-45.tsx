import { A, Anatomy, C, Cover, Deck, Error, Example, Explain, Flow, Sources, Summary } from '../components';
import { ChatSend } from '../visuals/part-45';
import { listings, meta, outputs } from './part-45.data';

const T = 'chat:send: ส่งข้อความเข้าห้อง';

export default function Part45() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="45-001"
        section="Opening"
        title={<>ส่งข้อความเข้าห้อง</>}
        body={<>จบบทนี้: ส่งข้อความจากแท็บหนึ่งไปให้ทุกคนในห้องเดียวกัน และบอกได้ว่าใครได้ ใครไม่ได้</>}
      />

      <Explain
        id="45-002"
        section="Opening"
        title={<>สิ่งที่คุณทำไว้แล้ว: ห้องและชื่อ</>}
        body={<>แท็บ <C>a</C> กับ <C>b</C> อยู่ในห้อง <C>general</C> และ <C>c</C> อยู่ใน <C>other</C> — server เก็บชื่อของแต่ละแท็บไว้ตั้งแต่บท 43</>}
        visual={<ChatSend step="joined" />}
      />

      <Explain
        id="45-003"
        section={T}
        phase="know"
        title={<>ข้อความหนึ่งถึงทั้งห้อง ไม่ถึงห้องอื่น</>}
        body={<>เหมือนสายประชุม: <C>a</C> ส่ง <C>chat:send</C> เข้า <C>general</C> แล้ว <C>a</C> กับ <C>b</C> ได้ <C>chat:message</C> ส่วน <C>c</C> ที่อยู่ <C>other</C> ไม่ได้อะไร</>}
        visual={<ChatSend step="trace" />}
      />

      <Explain
        id="45-004"
        section={T}
        phase="parts"
        title={<>ต่อไป: รูปเต็มก่อน แล้ว 4 ส่วน</>}
        body={<>5 สไลด์ต่อไป: รูปเต็มของ call ที่เขียนใน method ที่รับ chat:send แล้วดูทีละ 4 ส่วนตามเลขในภาพ</>}
        visual={<ChatSend step="numbered" />}
      />

      <Anatomy
        id="45-005"
        section={T}
        phase="parts"
        title={<>ทั้ง call ก่อน: 4 ส่วน</>}
        pieces={[
          { text: 'server', n: 1 },
          { text: '.to(room)', n: 2 },
          { text: '.emit(' },
          { text: "'chat:message'", n: 3 },
          { text: ', ' },
          { text: '{ from, text }', n: 4 },
          { text: ')' },
        ]}
        items={[
          <>server: namespace บท 34 ส่งถึงทั้งห้อง</>,
          <><C>to(room)</C>: ห้องที่ข้อความจะไป</>,
          <>emit: event ที่ออกไปคือ <C>chat:message</C></>,
          <><C>{'{ from, text }'}</C>: ใครพูด พูดอะไร</>,
        ]}
      />

      <Explain
        id="45-006"
        section={T}
        phase="parts"
        title={<>ส่วนที่ 1 server: คนส่งคือ server ไม่ใช่ socket ของ a</>}
        body={<><C>this.server</C> คือ namespace ของบท 34 ส่งจากตรงนี้ทุกคนในห้องได้ รวมคนที่พิมพ์ด้วย</>}
        visual={<ChatSend step="trace" highlight="server" />}
      />

      <Explain
        id="45-007"
        section={T}
        phase="parts"
        title={<>ส่วนที่ 2 to(room): ห้องมาจากข้อความ</>}
        body={<>ชื่อห้องมากับ body ของ <C>chat:send</C> แล้ว <C>to(room)</C> เลือกเฉพาะห้องนั้น ห้องอื่นไม่ได้รับ</>}
        visual={<ChatSend step="trace" highlight="room" />}
      />

      <Explain
        id="45-008"
        section={T}
        phase="parts"
        title={<>ส่วนที่ 3 emit: ชื่อ event ที่ออกไปไม่ใช่ chat:send</>}
        body={<><C>chat:send</C> คือ event ที่เข้ามา <C>chat:message</C> คือ event ที่ออกไป ซึ่งแท็บฟังอยู่แล้ว (บท 26)</>}
        visual={<ChatSend step="trace" highlight="event" />}
      />

      <Explain
        id="45-009"
        section={T}
        phase="parts"
        title={<>ส่วนที่ 4 payload: from กับ text</>}
        body={<><C>payload</C> คือข้อมูลที่ไปกับ event: <C>from</C> ชื่อที่ server เก็บไว้ (บท 43), <C>text</C> ข้อความที่พิมพ์มา — ภาพเขียนว่า <C>a: hi</C></>}
        visual={<ChatSend step="trace" highlight="payload" />}
      />

      <Example
        id="45-010"
        section={T}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: who ตอบชื่อที่เก็บไว้</>}
        body={<>server เก็บชื่อ <C>a</C> ไว้ตั้งแต่ต่อสาย (บท 43) ชื่อนี้คือค่า <C>from</C> ที่จะไปกับ <C>chat:message</C></>}
        snippet="example"
        lines={[[21, 25]]}
        highlight={[[24, 24]]}
      />

      <Explain
        id="45-011"
        section={T}
        phase="watchout"
        title={<>ต่อไป: 2 ความเข้าใจผิดที่เงียบ</>}
        body={<>สองข้อต่อไปไม่มี error ขึ้นเลย แค่มีคนถามว่า ทำไมไม่เห็นข้อความ อ่านตามลำดับนี้</>}
        visual={<Flow steps={['อาการ', 'สาเหตุ', 'วิธีแก้']} />}
      />

      <Error
        id="45-012"
        section={T}
        phase="watchout"
        title={<>ส่งจาก socket ของคนส่ง: a ไม่เห็นข้อความตัวเอง</>}
        symptom={<><C>b</C> เห็น <C>hi</C> แต่ <C>a</C> ไม่เห็น</>}
        cause={<><C>client.to(room)</C> ข้ามคนส่ง (บท 35)</>}
        fix={<>ให้ server ของ namespace เป็นคนส่งเข้าห้อง</>}
        visual={<ChatSend step="trace" wrong="skipSender" />}
      />

      <Error
        id="45-013"
        section={T}
        phase="watchout"
        title={<>ไม่เลือกห้อง: ห้อง other ก็ได้ข้อความ</>}
        symptom={<><C>c</C> ที่อยู่ <C>other</C> ได้ <C>hi</C> ด้วย</>}
        cause={<>emit จาก server ทั้ง namespace ไม่ได้เลือกห้อง</>}
        fix={<>เลือกห้องด้วย <C>to(room)</C> ก่อน emit</>}
        visual={<ChatSend step="trace" wrong="everyone" />}
      />

      <Summary
        id="45-014"
        section="Closing"
        title={<>ทำได้แล้ว และบทถัดไป</>}
        items={[
          <><C>server.to(room).emit(...)</C> ส่งถึงทุกคนในห้องรวมคนส่ง</>,
          <>ห้องอื่นไม่ได้ข้อความ</>,
          <>บท 46: บันทึกข้อความลงฐานข้อมูล</>,
          <>แบบฝึก: <C>lessons/45-chat-send</C></>,
        ]}
        visual={<ChatSend step="trace" />}
      />

      <Sources
        id="45-015"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://socket.io/docs/v4/rooms/">Socket.IO Documentation: Rooms</A>,
          <A href="https://socket.io/docs/v4/broadcasting-events/">Socket.IO Documentation: Broadcasting events</A>,
          <A href="https://socket.io/docs/v4/emit-cheatsheet/">Socket.IO Documentation: Emit cheatsheet</A>,
          <A href="https://docs.nestjs.com/websockets/gateways">NestJS Documentation: Gateways</A>,
        ]}
      />
    </Deck>
  );
}
