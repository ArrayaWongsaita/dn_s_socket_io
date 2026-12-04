import { A, Anatomy, C, Cover, Deck, Error, Example, Explain, Flow, Output, Sources, Summary } from '../components';
import { Gates } from '../visuals/part-32';
import { listings, meta, outputs } from './part-32.data';

const T1 = 'WsException: กฎที่ schema กลางตรวจไม่ได้';

export default function Part32() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="32-001"
        section="Opening"
        title={<>{T1}</>}
        body={<>จบบทนี้: ให้ handler ตรวจกฎที่ schema กลางตรวจไม่ได้ แล้วบอก client ว่าผิดอะไร</>}
      />

      <Explain
        id="32-002"
        section="Opening"
        title={<>ด่านที่คุณสร้างไว้</>}
        body={<>บทที่แล้ว pipe กันข้อมูลผิดรูปก่อนถึง handler: <C>{'{ a: \'x\', b: 1 }'}</C> ไม่ผ่าน แต่ข้อมูลที่รูปถูกอาจผิดกฎของงาน</>}
        visual={<Gates step="known" />}
      />

      <Explain
        id="32-003"
        section={T1}
        phase="know"
        title={<>0 ก็เป็นตัวเลข ด่านแรกจึงปล่อยผ่าน</>}
        body={<>แท็บส่ง <C>{'{ a: 1, b: 0 }'}</C>: pipe เห็นว่า <C>b</C> เป็นตัวเลขก็ผ่านไป handler — schema ตรวจรูปร่าง ไม่ได้ตรวจกฎของงาน</>}
        visual={<Gates step="blind" />}
      />

      <Explain
        id="32-004"
        section={T1}
        phase="know"
        title={<>schema กลางใช้ร่วมกัน</>}
        body={<><C>AddSchema</C> ใช้ทั้ง <C>add</C> และ <C>div</C>; <C>add</C> บวก 0 ได้ตามปกติ กฎ "b ห้ามเป็น 0" จึงเป็นของ <C>div</C> คนเดียว</>}
        visual={<Gates step="shared" />}
      />

      <Explain
        id="32-005"
        section={T1}
        phase="parts"
        title={<>ต่อไป: 3 ส่วนของ WsException</>}
        body={<>3 สไลด์ต่อไป: กฎที่ handler ตรวจเอง, รูปแบบของ throw, และสิ่งที่ client ได้ — <C>WsException</C> = exception ที่ handler โยนเมื่อผิดกฎ</>}
        visual={<Gates step="numbered" />}
      />

      <Explain
        id="32-006"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 1 กฎของ div: handler ตรวจเอง</>}
        body={<>ก่อนหาร handler ดูว่า <C>b</C> เป็น 0 ไหม — เหมือนคนบนสายที่ต้องรู้กฎเอง มีสายแล้วไม่ได้แปลว่าตรวจให้</>}
        visual={<Gates step="rule" />}
      />

      <Anatomy
        id="32-007"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 2 รูปแบบของ throw</>}
        pieces={[
          { text: 'throw', n: 1 },
          { text: ' ' },
          { text: 'new WsException', n: 2 },
          { text: '(' },
          { text: "'ข้อความ'", n: 3 },
          { text: ')' },
        ]}
        items={[
          <>หยุด handler ตรงนี้ ไม่มี <C>return</C> จึงไม่มี ack</>,
          <><C>WsException</C> จาก <C>@nestjs/websockets</C>: exception ที่ Nest รู้จัก</>,
          <>ข้อความที่ client จะเห็น</>,
        ]}
      />

      <Output
        id="32-008"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 3 client ได้ event exception</>}
        body={<>Nest จับ <C>WsException</C> ส่ง event <C>exception</C> แยกจาก ack: status error, message ของเรา, cause บอก event กับ data ที่ผิด</>}
        snippet="exception"
      />

      <Example
        id="32-009"
        section={T1}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: หาร 6 ด้วย 3 ได้ 2</>}
        body={<>ใน <C>server.ts</C>: <C>div</C> คืน 2 ผ่าน ack ตามปกติ — กฎ <C>b ≠ 0</C> ต้องไม่ไปกันเคสที่ถูก</>}
        snippet="example"
        lines={[[24, 26], [31, 32]]}
        highlight={[[31, 31]]}
      />

      <Explain
        id="32-010"
        section={T1}
        phase="watchout"
        title={<>ต่อไป: 2 ข้อผิดพลาด</>}
        body={<>2 สไลด์ต่อไปอ่านตามลำดับนี้: อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={['อาการ', 'สาเหตุ', 'วิธีแก้']} />}
      />

      <Error
        id="32-011"
        section={T1}
        phase="watchout"
        title={<>throw Error ธรรมดา: ข้อความหาย</>}
        symptom={<>ได้ <C>Internal server error</C></>}
        cause={<>Nest ส่งข้อความให้เฉพาะ <C>WsException</C></>}
        fix={<>ใช้ <C>throw new WsException('ข้อความ')</C></>}
        visual={<Gates wrong="error" />}
      />

      <Error
        id="32-012"
        section={T1}
        phase="watchout"
        title={<>ไม่ throw: ได้ ack เป็น null</>}
        symptom={<>client ได้ <C>null</C> (<C>Infinity</C> ผ่าน JSON ไม่ได้)</>}
        cause={<>ไม่ได้ตรวจ <C>b = 0</C> จึงหารต่อ</>}
        fix={<>ตรวจ <C>b</C> ก่อน <C>return</C> แล้ว throw <C>WsException</C></>}
        visual={<Gates wrong="plain" />}
      />

      <Summary
        id="32-013"
        section="Closing"
        title={<>สรุป และบทถัดไป</>}
        items={[
          <>schema ตรวจรูปร่าง; กฎของงาน handler ตรวจ</>,
          <>throw <C>WsException</C> พร้อมข้อความ</>,
          <>บท 33: client รอทั้ง ack และ error</>,
          <>แบบฝึก: <C>lessons/32-ws-exception</C></>,
        ]}
        visual={<Gates step="event" />}
      />

      <Sources
        id="32-014"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.nestjs.com/websockets/exception-filters">NestJS Documentation: WebSockets Exception filters</A>,
          <A href="https://docs.nestjs.com/websockets/gateways">NestJS Documentation: WebSockets Gateways</A>,
          <A href="https://docs.nestjs.com/websockets/pipes">NestJS Documentation: WebSockets Pipes</A>,
        ]}
      />
    </Deck>
  );
}
