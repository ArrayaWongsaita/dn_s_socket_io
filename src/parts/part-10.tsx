import { A, Anatomy, B, C, Code, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { Fanout } from '../visuals/part-11';
import { Checkpoint, Thrower, TwoWays } from '../visuals/part-10';
import { listings, meta, outputs } from './part-10.data';

const T1 = 'DTO: กฎของข้อมูลเขียนเป็นคลาส';
const T2 = 'ValidationPipe: ด่านตรวจของ gateway';
const T3 = 'WsException: กฎที่ decorator ตรวจไม่ได้';
const T4 = 'Client: รอทั้ง ack และ exception';

export default function Part10() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover id="10-001" section="Opening" title={<>ข้อมูลผิดและ error</>} body={<>ให้ Nest ตรวจข้อมูล และบอก client ว่าผิดตรงไหน</>} />
      <Objectives
        id="10-002"
        section="Opening"
        title={<>จบบทนี้คุณจะ…</>}
        items={[
          <>เขียนกฎของข้อมูลเป็น <B>DTO</B></>,
          <>ใช้ <C>ValidationPipe</C> ที่ส่ง <C>WsException</C></>,
          <><C>throw new WsException</C> เมื่อผิดกฎของงาน</>,
          <>ฝั่ง client รับได้ทั้ง <B>ack</B> และ <B>exception</B></>,
        ]}
      />

      <Topic id="10-003" section={T1} title={<>{T1}</>} body={<>กฎเขียนเป็น class ด่านตรวจให้</>} visual={<Checkpoint />} />
      <Explain
        id="10-004"
        section={T1}
        phase="know"
        title={<>ซอง {"{ id: 'abc' }"} ไม่ถึง handler</>}
        body={<>pipe ตรวจตามกฎใน DTO ก่อน · id ไม่ใช่เลข handler จึง<B>ไม่ถูกเรียก</B> ไม่มี ack แท็บได้ event <C>exception</C> แทน</>}
        visual={<Checkpoint trace />}
      />
      <Code
        id="10-005"
        section={T1}
        phase="know"
        title={<>ตัวอย่าง: LikeNoteDto กับ note:like</>}
        body={<>id ต้องเป็นจำนวนเต็มตั้งแต่ 1 · handler บอกว่า body เป็น <C>LikeNoteDto</C> ด่านจึงรู้ว่าจะตรวจด้วยคลาสไหน</>}
        snippet="server"
        lines={[[21, 25], [89, 93]]}
      />
      <Explain
        id="10-006"
        section={T1}
        phase="parts"
        title={<>DTO: กฎเขียนเป็น decorator</>}
        body={<>class ธรรมดา แต่ละ field ติด decorator ของ class-validator <B>หนึ่งตัวต่อหนึ่งกฎ</B> field ที่ไม่มี decorator จะไม่ถูกตรวจเลย</>}
        visual={<Checkpoint highlight="dto" />}
      />
      <Anatomy
        id="10-007"
        section={T1}
        phase="parts"
        title={<>@IsInt(): field นี้ต้องเป็นจำนวนเต็ม</>}
        body={<>รูปแบบกลาง: วางบน field · ใช้กับ id ใน <C>LikeNoteDto</C> ที่ <C>server.ts:22</C> (ให้มาแล้ว)</>}
        pieces={[
          { text: '@IsInt()', n: 1 },
          { text: ' ' },
          { text: 'id!: number', n: 2 },
        ]}
        items={[
          <>มาจาก class-validator</>,
          <>สตริง 'abc' ไม่ผ่าน</>,
        ]}
      />
      <Anatomy
        id="10-008"
        section={T1}
        phase="parts"
        title={<>@Min(1): ค่าต่ำสุดที่ยอมรับ</>}
        body={<>รูปแบบกลาง: <C>@Min(ขอบล่าง)</C> · ใช้กับ id ใน <C>LikeNoteDto</C> ที่ <C>server.ts:23</C> (ให้มาแล้ว)</>}
        pieces={[
          { text: '@Min(1)', n: 1 },
          { text: ' ' },
          { text: 'id!: number', n: 2 },
        ]}
        items={[
          <>ขอบล่างนับค่านั้นด้วย</>,
          <>0 กับ -1 ไม่ผ่าน</>,
        ]}
      />
      <Anatomy
        id="10-009"
        section={T1}
        phase="parts"
        title={<>@IsString(): field นี้ต้องเป็นข้อความ</>}
        body={<>รูปแบบกลาง: วางบน field ที่รับ string · ข้อ 1 ใช้กับ text ที่ <C>server.ts:32</C></>}
        pieces={[
          { text: '@IsString()', n: 1 },
          { text: ' ' },
          { text: 'field!: string', n: 2 },
        ]}
        items={[
          <>type ของ TS หายตอนรัน</>,
          <>number หรือ null ไม่ผ่าน</>,
        ]}
      />
      <Anatomy
        id="10-010"
        section={T1}
        phase="parts"
        title={<>@IsNotEmpty(): ห้ามว่าง</>}
        body={<>รูปแบบกลาง: วางบน field ที่ห้ามว่าง · ข้อ 1 ใช้กับ text ที่ <C>server.ts:32</C></>}
        pieces={[
          { text: '@IsNotEmpty()', n: 1 },
          { text: ' ' },
          { text: 'field!: string', n: 2 },
        ]}
        items={[
          <>สตริงว่างไม่ผ่าน</>,
          <>null กับ undefined ไม่ผ่าน</>,
        ]}
      />
      <Anatomy
        id="10-011"
        section={T1}
        phase="parts"
        title={<>@MaxLength(limit): ยาวได้แค่ limit</>}
        body={<>limit = จำนวนตัวอักษรสูงสุด · ข้อ 1 ใช้ limit = 100 กับ text ที่ <C>server.ts:32</C></>}
        pieces={[
          { text: '@MaxLength(limit)', n: 1 },
          { text: ' ' },
          { text: 'field!: string', n: 2 },
        ]}
        items={[
          <>นับความยาวของสตริง</>,
          <>101 ตัวไม่ผ่าน 100 ตัวผ่าน</>,
        ]}
      />

      <Topic id="10-012" section={T2} title={<>{T2}</>} body={<>ด่านอ่านกฎจาก DTO ก่อนถึง handler</>} visual={<Checkpoint highlight="pipe" />} />
      <Explain
        id="10-013"
        section={T2}
        phase="know"
        title={<>ไม่ผ่าน: ไม่มี ack ได้ exception</>}
        body={<>Nest ส่ง event <C>exception</C> หน้าตา <C>{'{ status, message, cause }'}</C> ไปหาคนส่งคนเดียว แท็บอื่นไม่เห็น</>}
        visual={<Checkpoint highlight="exception" />}
      />
      <Explain
        id="10-014"
        section={T2}
        phase="know"
        title={<>new ValidationPipe(): สร้างด่าน</>}
        body={<>ไม่ใส่ options ด่านโยน <C>BadRequestException</C> ที่ gateway ส่งต่อไม่ได้ (<C>check.test.ts:87</C>) · บทนี้เติม <C>exceptionFactory</C></>}
        visual={<Checkpoint highlight="pipe" />}
      />
      <Anatomy
        id="10-015"
        section={T2}
        phase="parts"
        title={<>@UsePipes: ติดด่านที่ gateway</>}
        body={<>รูปแบบกลาง: วางบน class · ใช้ที่ <C>server.ts:80</C> ครอบทุก handler</>}
        pieces={[
          { text: '@UsePipes', n: 1 },
          { text: '(' },
          { text: 'wsValidation', n: 2 },
          { text: ')' },
        ]}
        items={[
          <>ทุก handler ผ่านด่านนี้</>,
          <>pipe ที่สร้างไว้ที่ server.ts:69</>,
        ]}
      />
      <Code
        id="10-016"
        section={T2}
        phase="parts"
        title={<>exceptionFactory: ผิดแล้วโยนอะไร</>}
        body={<>ได้ <C>errors</C> เป็นรายการกฎที่ผิด · รวมข้อความเป็น <C>WsException</C> ที่ <C>server.ts:72</C></>}
        snippet="server"
        lines={[[69, 74]]}
        highlight={[[72, 72]]}
      />
      <Example
        id="10-017"
        section={T2}
        phase="example"
        title={<>likeNote: ได้ ack หรือหมดเวลา</>}
        body={<>id ถูกกฎได้ ack · ไม่พบได้ <C>note: null</C> · ผิดกฎไม่ได้ ack รอจนหมดเวลา แล้วได้ exception</>}
        snippet="likeNote"
        lines={[[70, 74]]}
        highlight={[[73, 73]]}
      />
      <Error
        id="10-018"
        section={T2}
        phase="watchout"
        title={<>ValidationPipe() เฉยๆ: Internal server error</>}
        symptom={<>client ไม่รู้ว่าผิดตรงไหน</>}
        cause={<>pipe โยน BadRequestException ของ HTTP</>}
        fix={<>ใส่ <C>exceptionFactory</C> ที่คืน <C>WsException</C></>}
        visual={<Checkpoint plain />}
      />
      <Output
        id="10-019"
        section={T2}
        phase="watchout"
        title={<>ผลรันจริง: pipe ที่ไม่มี exceptionFactory</>}
        body={<>check เปิด gateway ที่ใช้ <C>new ValidationPipe()</C> เฉยๆ แล้วส่ง id ผิด</>}
        snippet="plainPipe"
      />

      <Topic id="10-020" section={T3} title={<>{T3}</>} body={<>handler ตรวจเอง แล้ว throw</>} visual={<Thrower />} />
      <Explain
        id="10-021"
        section={T3}
        phase="know"
        title={<>ส่ง "โทรหาแม่" ซ้ำ</>}
        body={<>ซองผ่าน DTO แต่ <C>assertNew</C> พบว่ามีแล้วจึง <B>throw</B>: ไม่ถึง <C>store.add</C> แท็บได้ exception "มีโน้ตนี้แล้ว"</>}
        visual={<Thrower mode="trace" />}
      />
      <Code
        id="10-022"
        section={T3}
        phase="know"
        title={<>addNote เรียก assertNew ก่อนเก็บ</>}
        body={<>ค่าที่ return คือ ack (บท 09) · ถ้า <C>assertNew</C> throw จะไม่ถึงบรรทัด return</>}
        snippet="server"
        lines={[[95, 99]]}
        highlight={[[97, 97]]}
      />
      <Anatomy
        id="10-023"
        section={T3}
        phase="parts"
        title={<>throw new WsException('ข้อความ')</>}
        body={<>ข้อความนี้ถึง client · ใช้ใน <C>assertNew</C> ข้อ 2 (<C>server.ts:103–107</C>)</>}
        pieces={[
          { text: 'throw' },
          { text: ' ' },
          { text: 'new WsException', n: 1 },
          { text: '(' },
          { text: "'ข้อความ'", n: 2 },
          { text: ')' },
        ]}
        items={[
          <>สร้าง exception ของ WebSocket</>,
          <>ข้อความที่ client เห็น</>,
        ]}
      />
      <Explain
        id="10-024"
        section={T3}
        phase="parts"
        title={<>throw หยุด handler</>}
        body={<>ไม่ถึง return จึง<B>ไม่มี ack</B> และไม่เก็บโน้ต ข้อความใน <C>WsException</C> ไปถึงคนส่งทาง exception</>}
        visual={<Thrower mode="stop" />}
      />
      <Output
        id="10-025"
        section={T3}
        phase="example"
        title={<>ผลรันจริง: ส่งซ้ำ</>}
        body={<>check ข้อ 2 ส่งโน้ตเดิมสองครั้ง · ครั้งที่สองไม่มี ack ได้ exception พร้อม <C>cause</C></>}
        snippet="duplicate"
      />
      <Error
        id="10-026"
        section={T3}
        phase="watchout"
        title={<>throw new Error: ข้อความหาย</>}
        symptom={<>client ได้แค่ "Internal server error"</>}
        cause={<>gateway ส่งข้อความให้เฉพาะ <C>WsException</C></>}
        fix={<>โยน <C>new WsException('...')</C> แทน</>}
        visual={<Thrower mode="error" />}
      />

      <Topic id="10-027" section={T4} title={<>{T4}</>} body={<>รอคำตอบหรือหมดเวลา</>} visual={<TwoWays />} />
      <Code
        id="10-028"
        section={T4}
        phase="know"
        title={<>client.ts คือ zustand store ของบทนี้</>}
        body={<>state: <C>socket</C> <C>text</C> <C>notes</C> <C>lastError</C> · actions: <C>start</C> <C>connect</C> <C>setText</C> <C>loadNotes</C> <C>likeNote</C> <C>addNote</C> (ข้อ 3) <C>sendWrong</C></>}
        snippet="store"
        lines={[[25, 29], [34, 37]]}
      />
      <Explain
        id="10-029"
        section={T4}
        phase="know"
        title={<>addNote รอสองทางพร้อมกัน</>}
        body={<>ส่ง <C>note:add</C> แล้วรอ ack หรือ exception · ถ้าไม่มีทั้งคู่ภายในเวลา ให้คืน <C>ok: false</C> พร้อมข้อความ</>}
        visual={<TwoWays mode="trace" />}
      />
      <Code
        id="10-030"
        section={T4}
        phase="parts"
        title={<>socket.on('exception', handler)</>}
        body={<><C>start</C> ติดตัวฟังถาวรที่ <C>client.ts:46-47</C> · <C>addNote</C> ข้อ 3 ติดตัวฟังชั่วคราวก่อนส่ง แล้วถอดใน <C>finally</C></>}
        snippet="store"
        lines={[[44, 48]]}
        highlight={[[46, 47]]}
      />
      <Explain
        id="10-031"
        section={T4}
        phase="parts"
        title={<>cause: ของ event ไหน ข้อมูลอะไร</>}
        body={<>อ่าน <C>error.cause?.pattern</C> ว่าเป็น event ที่เราส่ง และ <C>cause.data</C> ว่าตรงกับข้อมูลที่ส่ง · ใช้ใน <C>addNote</C> ข้อ 3 (<C>client.ts:81–88</C>)</>}
        visual={<TwoWays mode="cause" />}
      />
      <Anatomy
        id="10-032"
        section={T4}
        phase="parts"
        title={<>รวม ack กับ exception เป็นผลเดียว</>}
        body={<>ฟัง exception ก่อนส่ง คำตอบแรกชนะ · <C>addNote</C> ข้อ 3 (<C>client.ts:81–88</C>)</>}
        pieces={[
          { text: 'socket' },
          { text: '.timeout(ms)', n: 1 },
          { text: '.emitWithAck(event, body)', n: 2 },
          { text: '.then(onAck)', n: 3 },
          { text: '.catch(onReject)', n: 4 },
        ]}
        items={[
          <>จำกัดเวลารอ ack</>,
          <>ส่ง event รอ ack</>,
          <>ได้ ack แล้วจบ</>,
          <>ผิดหรือหมดเวลา</>,
        ]}
      />
      <Explain
        id="10-033"
        section={T4}
        phase="parts"
        title={<>ได้คำตอบแล้ว เอาตัวฟังออก</>}
        body={<>เมื่อได้ ack, exception ที่ตรง หรือหมดเวลา ใช้ <C>socket.off</C> ถอดตัวฟังเดิม · <C>start</C> <C>client.ts:49-50</C> และ <C>addNote</C> (<C>client.ts:81–88</C>)</>}
        visual={<TwoWays mode="off" />}
      />
      <Output
        id="10-034"
        section={T4}
        phase="example"
        title={<>ผลรันจริง: addNote สองแบบ</>}
        body={<>check ข้อ 3: ได้ ack จึงได้ <C>ok: true</C> · ได้ exception ของ note:add จึงได้ <C>ok: false</C></>}
        snippet="addResults"
      />
      <Error
        id="10-035"
        section={T4}
        phase="watchout"
        title={<>หยิบ exception ของ event อื่น</>}
        symptom={<>ได้ข้อความผิด หรือทั้งที่เพิ่มสำเร็จ</>}
        cause={<>ฟัง exception ทุกตัว ไม่ดู event กับข้อมูล</>}
        fix={<>เทียบ <C>cause.pattern</C> กับ <C>cause.data</C> ก่อนหยิบ</>}
        visual={<TwoWays mode="stray" />}
      />

      <Steps
        id="10-036"
        section="Closing"
        title={<>แต่ละข้อใช้คำสั่งไหน</>}
        items={[
          <>ข้อ 1 · <C>@IsString</C> <C>@IsNotEmpty</C> <C>@MaxLength</C> (09–11)</>,
          <>ข้อ 2 · <C>throw new WsException</C> (23)</>,
          <>ข้อ 3 · <C>on('exception')</C> + <C>cause</C> + <C>off</C> (30–33)</>,
        ]}
      />
      <Steps
        id="10-037"
        section="Closing"
        title={<>ลงมือทำบท 10</>}
        items={[
          <>เปิด <C>lessons/10-validation-errors/</C></>,
          <><C>server.ts</C> ข้อ 1–2 · <C>client.ts</C> <C>addNote</C> ข้อ 3</>,
          <>ใต้ 👉 ลบ <C>todo(N)</C> แล้วเขียนคำตอบ</>,
          <><C>pnpm chapter 10</C></>,
          <><C>pnpm dev</C> เปิดสองแท็บ</>,
        ]}
      />
      <Output id="10-038" section="Closing" title={<>ก่อนทำ: ข้อที่ยังไม่ทำขึ้นว่า skipped</>} body={<>ผลรันจริงบน branch main ไม่นับว่าผิด</>} snippet="runMain" />
      <Output id="10-039" section="Closing" title={<>ทำครบแล้ว: ผ่านทุกข้อ</>} body={<>ผลรันจริงบน branch solutions</>} snippet="runSolutions" />
      <Summary
        id="10-040"
        section="Closing"
        title={<>สรุป และบทถัดไป</>}
        items={[
          <>DTO + pipe ตรวจก่อนถึง handler</>,
          <><C>exceptionFactory</C> สร้าง <C>WsException</C></>,
          <>กฎงาน: throw <C>WsException</C></>,
          <>client รวม ack + exception</>,
          <>บท 11: ส่งหาทุกแท็บ</>,
        ]}
        visual={<Fanout mode="all" />}
      />
      <Sources
        id="10-041"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.nestjs.com/websockets/pipes">NestJS: Pipes (WebSockets)</A>,
          <A href="https://docs.nestjs.com/websockets/exception-filters">NestJS: Exception filters (WebSockets)</A>,
          <A href="https://docs.nestjs.com/techniques/validation">NestJS: Validation</A>,
          <A href="https://github.com/typestack/class-validator">class-validator</A>,
          <A href="https://socket.io/docs/v4/emitting-events/#acknowledgements">Socket.IO: Acknowledgements</A>,
        ]}
      />
    </Deck>
  );
}
