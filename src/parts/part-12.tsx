import { A, Anatomy, C, Cover, Deck, Error, Example, Explain, Flow, Sources, Summary } from '../components';
import { NamespaceLine } from '../visuals/part-12';
import { listings, meta, outputs } from './part-12.data';

const T1 = 'io(): ต่อเข้า namespace';

export default function Part12() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="12-001"
        section="Opening"
        title={<>io(): ต่อเข้า namespace</>}
        body={<>จบบทนี้: ต่อ browser เข้า gateway ที่เขียนไว้ได้ด้วย <C>io()</C> และบอกได้ว่าที่อยู่ในมือบอก server ตัวไหนกับช่องไหน</>}
      />

      <Explain
        id="12-002"
        section="Opening"
        title={<>ฝั่ง server พร้อมแล้ว ฝั่ง browser ยังว่าง</>}
        body={<>gateway บท 11 มี <C>hello</C> กับ <C>ping</C> อยู่ในช่อง <C>/lesson12</C> (<C>namespace</C>) แต่ยังไม่มีใครต่อเข้ามา บทนี้คือครึ่งที่เหลือ</>}
        visual={<NamespaceLine step="ready" />}
      />

      <Explain
        id="12-003"
        section={T1}
        phase="know"
        title={<>ที่อยู่พา socket เข้าไปในช่อง</>}
        body={<>เรียกฟังก์ชัน <C>io()</C> ด้วยที่อยู่ ได้ socket ที่ไปอยู่ในช่องที่ที่อยู่บอก — ท่อนแรกคือ server ท่อนหลังคือชื่อช่อง</>}
        visual={<NamespaceLine step="connect" />}
      />

      <Explain
        id="12-004"
        section={T1}
        phase="know"
        title={<>หนึ่ง socket อยู่ช่องเดียว</>}
        body={<>เหมือนเบอร์ต่อ ต่อช่องไหนก็คุยกับคนช่องนั้น — socket ส่งและรับได้แค่ในช่องของมัน ช่องที่สองต้องเรียก <C>io()</C> อีกครั้ง (บท 40)</>}
        visual={<NamespaceLine step="connect" highlight="one" />}
      />

      <Explain
        id="12-005"
        section={T1}
        phase="parts"
        title={<>ต่อไป: 3 ส่วนของที่อยู่</>}
        body={<>สไลด์ถัดไปแกะที่อยู่ทั้งก้อนก่อน แล้วอีก 3 สไลด์ดูทีละส่วนตามเลขในภาพ: <C>io()</C>, url ของ server และชื่อช่อง</>}
        visual={<NamespaceLine step="numbered" />}
      />

      <Anatomy
        id="12-006"
        section={T1}
        phase="parts"
        title={<>ที่อยู่ของ io() แยกเป็นสามส่วน</>}
        body={<>url ของ server กับชื่อช่องต่อกันเป็น string เดียว</>}
        pieces={[
          { text: 'io', n: 1 },
          { text: '(' },
          { text: 'serverUrl', n: 2 },
          { text: ' + ' },
          { text: "'/channel'", n: 3 },
          { text: ')' },
        ]}
        items={[<>ฟังก์ชันที่สร้าง socket</>, <>url ของ server</>, <>ชื่อช่อง</>]}
      />

      <Explain
        id="12-007"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 1 io() สร้าง socket และต่อให้เอง</>}
        body={<><C>io()</C> คือฟังก์ชันจาก <C>socket.io-client</C>: เรียกแล้วได้ socket และมันเริ่มต่อเอง — การรอเหตุการณ์ <C>connect</C> คือบท 13</>}
        visual={<NamespaceLine step="connect" highlight="io" />}
      />

      <Explain
        id="12-008"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 2 url: server ตัวที่เราจะต่อ</>}
        body={<>url คือที่อยู่ของ Nest API — ตัวเดียวกับที่บท 01 เรียกด้วย <C>fetch</C> (พอร์ต 3001) ไม่ใช่ที่อยู่ของหน้าเว็บที่เปิดอยู่</>}
        visual={<NamespaceLine step="connect" highlight="url" />}
      />

      <Explain
        id="12-009"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 3 ชื่อช่อง: ต้องตรงกับ gateway</>}
        body={<>ชื่อช่องมาจาก <C>namespace</C> ใน <C>@WebSocketGateway</C> ฝั่ง Nest เขียน <C>'lesson12'</C> ฝั่ง client เขียน <C>/lesson12</C> — มี / นำหน้า</>}
        visual={<NamespaceLine step="connect" highlight="namespace" />}
      />

      <Example
        id="12-010"
        section={T1}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: openExample</>}
        body={<><C>io(address)</C> สร้าง socket ของช่องนั้น · <C>ask('hello')</C> เป็น helper ที่ให้มา (<C>emitWithAck</C> บท 28) ส่งคำถามไป gateway</>}
        snippet="example"
        lines={[[25, 28]]}
        highlight={[[26, 26]]}
      />

      <Explain
        id="12-011"
        section={T1}
        phase="watchout"
        title={<>ต่อไป: 2 ข้อผิดพลาดที่ที่อยู่ทำ</>}
        body={<>2 สไลด์ต่อไปอ่านตามลำดับนี้ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={['อาการ', 'สาเหตุ', 'วิธีแก้']} />}
      />

      <Error
        id="12-012"
        section={T1}
        phase="watchout"
        title={<>ลืมชื่อช่อง แล้วต่อเข้า /</>}
        symptom={<>ต่อติด แต่ถาม <C>hello</C> ไม่มีใครตอบ</>}
        cause={<>ที่อยู่เหลือแค่ url จึงเข้าช่อง <C>/</C> ที่มีทุก server แต่ไม่มี handler ของเรา</>}
        fix={<>เติม / ตามด้วยชื่อช่อง</>}
        visual={<NamespaceLine step="connect" wrong="nonamespace" />}
      />

      <Error
        id="12-013"
        section={T1}
        phase="watchout"
        title={<>ชื่อช่องที่ server ไม่มี</>}
        symptom={<>ต่อไม่ติด ได้เหตุการณ์ <C>connect_error</C> (<C>Invalid namespace</C>)</>}
        cause={<>พิมพ์ชื่อผิด หรือมี / เกินท้าย</>}
        fix={<>เทียบชื่อช่องกับ <C>namespace</C> ใน <C>@WebSocketGateway</C></>}
        visual={<NamespaceLine step="connect" wrong="badnamespace" />}
      />

      <Summary
        id="12-014"
        section="Closing"
        title={<>ทำได้แล้ว</>}
        items={[
          <><C>io()</C> รับที่อยู่ = url + ชื่อช่อง</>,
          <>socket ที่ได้ผูกช่องเดียวและต่อเองทันที</>,
          <>ลืมชื่อช่อง → <C>/</C>, ชื่อผิด → <C>Invalid namespace</C></>,
        ]}
      />

      <Summary
        id="12-015"
        section="Closing"
        title={<>บทถัดไป</>}
        items={[
          <>บท 13: รอ <C>connect</C> แล้วอ่าน <C>socket.id</C></>,
          <>แบบฝึก: <C>lessons/12-io-connect</C></>,
        ]}
        visual={<NamespaceLine step="connect" />}
      />

      <Sources
        id="12-016"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://socket.io/docs/v4/namespaces/">Socket.IO Documentation: Namespaces</A>,
          <A href="https://socket.io/docs/v4/client-api/#io-url-options">Socket.IO Documentation: Client API — io(url, options)</A>,
          <A href="https://socket.io/docs/v4/client-options/">Socket.IO Documentation: Client options — autoConnect</A>,
          <A href="https://docs.nestjs.com/websockets/gateways">NestJS Documentation: Gateways</A>,
        ]}
      />
    </Deck>
  );
}
