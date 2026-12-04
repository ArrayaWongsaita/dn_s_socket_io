import { A, Anatomy, C, Compare, Cover, Deck, Error, Example, Explain, Flow, Sources, Summary } from '../components';
import { SocketLines } from '../visuals/part-25';
import { listings, meta, outputs } from './part-25.data';

const T1 = 'client.emit: server ส่ง event หา client';

export default function Part25() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="25-001"
        section="Opening"
        title={<>server ส่ง event หา client</>}
        body={<>จบบทนี้: ส่ง event จาก server ลงสายของแท็บเดียวด้วย <C>client.emit</C> โดยไม่ต้องรอให้ใครถาม</>}
      />

      <Explain
        id="25-002"
        section="Opening"
        title={<>สิ่งที่คุณมีอยู่: event เริ่มจาก browser</>}
        body={<>ส่ง <C>note:preview</C> ขึ้นไปหา handler แล้วได้ <C>return</C> ของมันกลับมาเป็นคำตอบ; <C>client.emit</C> ในบท 21–22 เป็นโค้ดที่ให้มา</>}
        visual={<SocketLines step="known" />}
      />

      <Explain
        id="25-003"
        section={T1}
        phase="know"
        title={<>server พูดก่อนได้ ไม่ต้องรอให้ถาม</>}
        body={<><C>client</C> คือ socket ของแท็บนั้นที่ server ถือไว้ จึงส่ง event ลงสายแท็บนั้นได้เอง ไม่ต้องรอให้แท็บถามก่อน</>}
        visual={<SocketLines step="push" />}
      />

      <Explain
        id="25-004"
        section={T1}
        phase="know"
        title={<>เหมือนเดิม: สายนี้มีสองทาง สองชื่อ</>}
        body={<>ขึ้นไปด้วย <C>echo</C> ลงมาด้วย <C>echo:reply</C> — สองทางมีชื่อของตัวเอง และทางลง server เป็นคนส่ง</>}
        visual={<SocketLines step="both" highlight="both" />}
      />

      <Explain
        id="25-005"
        section={T1}
        phase="parts"
        title={<>ต่อไป: 4 ส่วนของ <C>client.emit</C></>}
        body={<>สไลด์ถัดไปคือรูปเต็มของคำสั่ง แล้วอีก 4 สไลด์ดูทีละส่วนตามเลขในภาพ</>}
        visual={<SocketLines step="numbered" />}
      />

      <Anatomy
        id="25-006"
        section={T1}
        phase="parts"
        title={<>รูปเต็ม: <C>client.emit('event', data)</C></>}
        pieces={[
          { text: 'client', n: 1 },
          { text: '.emit(', n: 2 },
          { text: "'event'", n: 3 },
          { text: ', ' },
          { text: 'data', n: 4 },
          { text: ')' },
        ]}
        items={[
          <>socket ของแท็บนั้น</>,
          <>ส่งลงสายเดี๋ยวนี้ ไม่รอคำตอบ</>,
          <>ชื่อ event ที่อีกฝั่งฟัง</>,
          <>ค่าที่แนบไปด้วย</>,
        ]}
      />

      <Explain
        id="25-007"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 1 client: สายของแท็บเดียว</>}
        body={<><C>client</C> มาจาก <C>handleConnection</C> หรือ <C>@ConnectedSocket</C> ใน handler แล้ว emit บนมันจึงถึงแท็บนั้นแท็บเดียว</>}
        visual={<SocketLines step="push" highlight="socket" />}
      />

      <Compare
        id="25-008"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 2 .emit: ท่าเดิม กลับทิศ</>}
        left={<><C>socket.emit</C> (บท 23) browser ส่งขึ้น</>}
        right={<><C>client.emit</C> (บทนี้) server ส่งลงแท็บเดียว</>}
        takeaway={<>รูปร่างเดียวกัน กลับทิศ ไม่รอคำตอบทั้งคู่</>}
        visual={<SocketLines step="both" highlight="emit" />}
      />

      <Explain
        id="25-009"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 3 'event': ชื่อที่อีกฝั่งต้องฟังตรงกัน</>}
        body={<>ชื่อ event เป็น string ธรรมดา ไม่มีใครตรวจให้ ถ้าอีกฝั่งฟังคนละชื่อ handler ของมันก็ไม่ถูกเรียก</>}
        visual={<SocketLines step="push" highlight="name" />}
      />

      <Explain
        id="25-010"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 4 data: ค่าที่แนบไปกับ event</>}
        body={<>ส่งค่าอะไรก็ได้ที่แปลงเป็นข้อมูลได้ เช่น string หรือ object ไม่ต้อง <C>JSON.stringify</C> เอง</>}
        visual={<SocketLines step="push" highlight="data" />}
      />

      <Example
        id="25-011"
        section={T1}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: echo ตอบกลับ</>}
        body={<>handler ของ <C>echo</C> ได้ <C>client</C> ของคนส่ง แล้วส่ง <C>echo:reply</C> กลับทางสายเดิม ผลรันจริงบรรทัดล่าง</>}
        snippet="example"
        lines={[[15, 18]]}
        highlight={[[17, 17]]}
      />

      <Explain
        id="25-012"
        section={T1}
        phase="watchout"
        title={<>ต่อไป: 2 ข้อผิดพลาดที่เงียบ</>}
        body={<>สองข้อนี้ไม่มี error ขึ้น แต่ผลที่อีกฝั่งได้ไม่ใช่อย่างที่คิด อ่านทีละข้อตามลำดับนี้</>}
        visual={<Flow steps={['อาการ', 'สาเหตุ', 'วิธีแก้']} />}
      />

      <Error
        id="25-013"
        section={T1}
        phase="watchout"
        title={<>ส่งแล้วคิดว่าทุกแท็บได้</>}
        symptom={<>แท็บอื่นไม่ได้รับอะไร</>}
        cause={<><C>client</C> คือ socket ของแท็บเดียว ไม่ใช่ทุกแท็บ</>}
        fix={<>ส่งลง <C>client</C> ของแท็บนั้น ไม่ใช่ของทุกแท็บ</>}
        visual={<SocketLines step="push" wrong="others" />}
      />

      <Error
        id="25-014"
        section={T1}
        phase="watchout"
        title={<>คิดว่าต้อง <C>JSON.stringify</C> เอง</>}
        symptom={<>อีกฝั่งได้ string ไม่ใช่ object</>}
        cause={<>แปลงเองทั้งที่ <C>emit</C> แปลงให้</>}
        fix={<>ส่ง object ไปตรงๆ</>}
        visual={<SocketLines step="push" wrong="json" />}
      />

      <Summary
        id="25-015"
        section="Closing"
        title={<>ทำได้แล้ว และบทถัดไป</>}
        items={[
          <><C>client.emit</C> ส่งลงสายของแท็บเดียว</>,
          <>ส่งได้เอง ไม่ต้องรอให้ถาม</>,
          <>บท 26: client ฟัง event ด้วย <C>socket.on</C></>,
          <>แบบฝึก: <C>lessons/25-client-emit</C></>,
        ]}
        visual={<SocketLines step="push" />}
      />

      <Sources
        id="25-016"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://socket.io/docs/v4/emitting-events/">Socket.IO Documentation: Emitting events</A>,
          <A href="https://socket.io/docs/v4/server-socket-instance/">Socket.IO Documentation: Server socket instance</A>,
          <A href="https://docs.nestjs.com/websockets/gateways">NestJS Documentation: Gateways</A>,
        ]}
      />
    </Deck>
  );
}
