import { A, Anatomy, B, C, Code, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { AskAnswer } from '../visuals/part-01';
import { Ledger, Shelf, TwoRoads } from '../visuals/part-16';
import { listings, meta, outputs } from './part-16.data';

const SETUP = 'เตรียมฐานข้อมูล';
const T1 = 'เก็บก่อนส่ง';
const ROUTES = 'REST รับคำขอของห้อง';
const T2 = 'ขอของเก่าทาง REST';
const FETCH = 'หน้าเว็บขอข้อมูลทาง REST';
const T3 = 'หน้าเว็บ: ประวัติ + ข้อความสด';

export default function Part16() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover id="16-001" section="Opening" title={<>ประวัติข้อความ</>} body={<>แชทของบท 15 รีเฟรชแล้วข้อความหาย บทนี้จดทุกข้อความลง PostgreSQL ก่อนส่ง</>} visual={<Ledger mode="save" />} />
      <Objectives
        id="16-002"
        section="Opening"
        title={<>จบบทนี้คุณจะ…</>}
        items={[
          <>เก็บข้อความด้วย <C>prisma.message.create</C> ก่อนส่ง</>,
          <>ส่งแถวที่มี id ให้ทั้งห้อง</>,
          <>ขอข้อความล่าสุดของห้องทาง REST</>,
          <>รวมประวัติกับข้อความสด ไม่ซ้ำไม่หาย</>,
        ]}
      />

      <Topic id="16-003" section={SETUP} title={<>{SETUP}</>} body={<>เตรียม PostgreSQL ในเครื่องก่อนรันบท 16</>} visual={<Ledger />} />
      <Anatomy
        id="16-004"
        section={SETUP}
        phase="know"
        title={<>DATABASE_URL บอกว่าจะต่อฐานข้อมูลไหน</>}
        body={<>ตั้งใน <C>.env</C> ตาม <C>.env.example:3</C> ซึ่ง <C>prisma.config.ts:10</C> อ่าน</>}
        pieces={[
          { text: 'DATABASE_URL=' },
          { text: 'postgresql://' },
          { text: 'USER:PASSWORD', n: 1 },
          { text: '@' },
          { text: 'HOST:PORT', n: 2 },
          { text: '/' },
          { text: 'DATABASE', n: 3 },
        ]}
        items={[
          <>บัญชี PostgreSQL</>,
          <>เครื่องและพอร์ต</>,
          <>ชื่อฐานข้อมูล</>,
        ]}
      />
      <Explain
        id="16-005"
        section={SETUP}
        phase="parts"
        title={<>pnpm db:migrate สร้างตาราง</>}
        body={<>รันจากโฟลเดอร์ playground โดยสคริปต์ใน <C>package.json:16</C> ใช้ migration สร้างฐานข้อมูลและตารางที่บทนี้ใช้</>}
      />
      <Explain
        id="16-006"
        section={SETUP}
        phase="parts"
        title={<>pnpm db:seed เติมข้อมูลเริ่มต้น</>}
        body={<>หลัง migrate รันจาก playground สคริปต์ใน <C>package.json:17</C> เพิ่ม Alice, Bob, Carol, Dave และห้อง General, Random, Tech</>}
      />
      <Anatomy
        id="16-007"
        section={SETUP}
        phase="parts"
        title={<>@Module ใช้ imports ขอใช้ module อื่น</>}
        body={<>โมดูลบทนี้นำเข้า <C>PrismaModule</C> ที่ <C>server.ts:148</C></>}
        pieces={[
          { text: '@Module({ ' },
          { text: 'imports', n: 1 },
          { text: ': [' },
          { text: 'SomeModule', n: 2 },
          { text: '] })' },
        ]}
        items={[
          <>รายชื่อ module ที่จะใช้</>,
          <>module ที่มี service ให้เรียก</>,
        ]}
      />
      <Anatomy
        id="16-008"
        section={SETUP}
        phase="parts"
        title={<>constructor รับ PrismaService จาก Nest</>}
        body={<><C>server.ts:63</C> (<C>ChatGateway</C>), <C>119</C> (<C>RoomsController</C>)</>}
        pieces={[
          { text: 'constructor(' },
          { text: 'private readonly', n: 1 },
          { text: ' ' },
          { text: 'service', n: 2 },
          { text: ': ' },
          { text: 'ServiceType', n: 3 },
          { text: ') {}' },
        ]}
        items={[
          <>เก็บค่าไว้ใน class</>,
          <>ชื่อที่ใช้เรียกใน class</>,
          <>ชนิดของ service</>,
        ]}
      />

      <Topic id="16-009" section={T1} title={<>{T1}</>} body={<>จดลงตารางก่อน แล้วค่อยบอกทั้งห้อง</>} visual={<Ledger />} />
      <Explain
        id="16-010"
        section={T1}
        phase="know"
        title={<>Alice ส่ง: จดก่อน แล้วค่อยบอก</>}
        body={<>Alice ส่ง <C>chat:send</C> server จดลงตาราง Message ได้แถว <B>id 1</B> กลับมา แล้วส่งแถวนั้นทาง <C>chat:message</C> ถึงทุกคนในห้อง</>}
        visual={<Ledger mode="save" />}
      />
      <Code
        id="16-011"
        section={T1}
        phase="know"
        title={<>ตาราง Message</>}
        body={<>หนึ่งแถว = หนึ่งข้อความ <C>id</C> กับ <C>createdAt</C> ฐานข้อมูลใส่ให้เอง <C>userId</C> และ <C>roomId</C> ชี้ไปที่ตาราง User และ Room</>}
        snippet="schema"
        lines={[[27, 36]]}
        highlight={[[29, 31]]}
      />
      <Explain
        id="16-012"
        section={T1}
        phase="parts"
        title={<>create: เก็บแล้วได้แถวพร้อม id</>}
        body={<><C>{'await prisma.model.create({ data, include })'}</C> รอแถวพร้อม id และเวลา ข้อ 1 ใช้ใน <C>onSend</C> ที่ <C>server.ts:111</C></>}
        visual={<Ledger mode="row" />}
      />
      <Explain
        id="16-013"
        section={T1}
        phase="parts"
        title={<>connect: ผูกข้อความกับผู้ใช้และห้อง</>}
        body={<><C>{'data: { rel: { connect: { key: value } } }'}</C> ผูกแถวเดิมด้วยคีย์เฉพาะ <C>onSend</C> ใช้ id ผู้ส่งและชื่อห้อง ข้อ 1 ที่ <C>server.ts:111</C></>}
        visual={<Ledger mode="connect" />}
      />
      <Anatomy
        id="16-014"
        section={T1}
        phase="parts"
        title={<>include: ขอชื่อผู้ส่งมาด้วย</>}
        body={<><C>server.ts</C> ข้อ 1 <C>onSend</C> บรรทัด 111 ข้อ 2 <C>latest</C> บรรทัด 140</>}
        pieces={[
          { text: 'include', n: 1 },
          { text: ': { relation: { ' },
          { text: 'select', n: 2 },
          { text: ': { field: true } } }' },
        ]}
        items={[
          <>วางข้าง <C>data</C> เพื่ออ่านแถวที่ผูกไว้</>,
          <>ขอเฉพาะ field ที่ใช้ เช่น ชื่อผู้ส่ง</>,
        ]}
      />
      <Code
        id="16-015"
        section={T1}
        phase="parts"
        title={<>toMessage: แถว → ข้อความ</>}
        body={<><C>toMessage</C> แปลงแถวเป็นข้อความ ส่ง <C>at</C> เป็นเวลา ISO ส่วน ack ใช้ id เดียวกัน</>}
        snippet="server"
        lines={[[25, 26], [34, 37]]}
        highlight={[[36, 36]]}
      />
      <Output
        id="16-016"
        section={T1}
        phase="example"
        title={<>ผลรันจริง: id เดียวกันทุกที่</>}
        body={<>check ข้อ 1: ack, ข้อความที่ Bob ได้ และแถวในตาราง มี id เดียวกัน แอบใส่ <C>userId: 2</C> ก็ยังเป็นของ Alice</>}
        snippet="saveRun"
      />
      <Error
        id="16-017"
        section={T1}
        phase="watchout"
        title={<>ส่งก่อนเก็บเสร็จ</>}
        symptom={<>Bob ได้ข้อความที่ไม่มี id</>}
        cause={<>emit ก่อน <C>create</C> เสร็จ</>}
        fix={<><C>await</C> แล้วส่งแถวที่ได้</>}
        visual={<Ledger mode="early" />}
      />

      <Topic id="16-018" section={ROUTES} title={<>{ROUTES}</>} body={<>อ่านรายชื่อห้อง หรือขอข้อความของห้องหนึ่ง</>} visual={<AskAnswer request="GET /lesson16/rooms" response="ชื่อห้อง" />} />
      <Explain
        id="16-019"
        section={ROUTES}
        phase="know"
        title={<>ใน URL บอกห้องและจำนวนที่ขอ</>}
        body={<><C>/lesson16/rooms/:name/messages?limit=N</C> ใส่ชื่อห้องแทน <C>:name</C> และจำนวนข้อความแทน <C>N</C></>}
        visual={<AskAnswer focus="request" request="GET …/General/messages" requestNote="?limit=3" response="ข้อความล่าสุด" />}
      />
      <Anatomy
        id="16-020"
        section={ROUTES}
        phase="parts"
        title={<>@Get รับ GET ที่มีชื่อห้องใน path</>}
        body={<>ใช้ที่ <C>RoomsController.messages</C> ใน <C>server.ts:129</C></>}
        pieces={[
          { text: '@Get(', n: 1 },
          { text: "'" },
          { text: ':key', n: 2 },
          { text: "/path')" },
        ]}
        items={[
          <>ให้ method รับ GET</>,
          <>ชื่อช่องใน path บทนี้ใช้ <C>:name</C></>,
        ]}
      />
      <Anatomy
        id="16-021"
        section={ROUTES}
        phase="parts"
        title={<>@Param อ่านค่าจาก path</>}
        body={<>ใช้ที่ <C>RoomsController.messages</C> ใน <C>server.ts:130</C></>}
        pieces={[
          { text: '@Param(' },
          { text: "'key'", n: 1 },
          { text: ') ' },
          { text: 'value: string', n: 2 },
        ]}
        items={[
          <>ชื่อช่องที่ประกาศใน path</>,
          <>รับชื่อห้อง เช่น General</>,
        ]}
      />
      <Anatomy
        id="16-022"
        section={ROUTES}
        phase="parts"
        title={<>@Query อ่านค่าหลังเครื่องหมาย ?</>}
        body={<>ใช้ที่ <C>RoomsController.messages</C> ใน <C>server.ts:130</C></>}
        pieces={[
          { text: '@Query(' },
          { text: "'key'", n: 1 },
          { text: ') ' },
          { text: 'value?: string', n: 2 },
        ]}
        items={[
          <>ชื่อพารามิเตอร์ เช่น <C>limit</C></>,
          <>ค่าเป็นข้อความ ถ้าไม่ส่งมาได้ <C>undefined</C></>,
        ]}
      />
      <Code
        id="16-023"
        section={ROUTES}
        phase="parts"
        title={<>toLimit แปลง limit เป็นจำนวน</>}
        body={<><C>toLimit(raw)</C> ใช้ใน <C>messages</C> ที่ <C>server.ts:131</C> ถ้าค่าขาดหรือผิด ใช้ 50 ถ้าเกิน 100 ใช้ 100</>}
        snippet="server"
        lines={[[40, 44]]}
      />
      <Example
        id="16-024"
        section={ROUTES}
        phase="example"
        title={<>REST ของบทนี้: RoomsController</>}
        body={<><C>{'prisma.model.findMany({ orderBy, select })'}</C> ใน <C>rooms</C> ที่ <C>server.ts:124</C> เรียง id น้อยไปมาก เลือกชื่อห้อง</>}
        snippet="rooms"
        lines={[[122, 126]]}
        highlight={[[124, 124]]}
      />

      <Topic id="16-025" section={T2} title={<>{T2}</>} body={<>ข้อความล่าสุด เรียงเก่าไปใหม่</>} visual={<Shelf />} />
      <Explain
        id="16-026"
        section={T2}
        phase="know"
        title={<>ล่าสุด 3 อัน เรียงเก่าไปใหม่</>}
        body={<>ห้องมี 5 ข้อความ ขอ <C>?limit=3</C> ต้องได้ 3 อัน<B>ล่าสุด</B> คือ 3 4 5 และอันเก่ากว่าอยู่บน แบบที่หน้าแชทอ่าน</>}
        visual={<Shelf mode="goal" />}
      />
      <Anatomy
        id="16-027"
        section={T2}
        phase="parts"
        title={<>findMany: ขอหลายข้อความจากตาราง</>}
        body={<>ข้อ 2 อยู่ใน <C>latest</C> ที่ <C>server.ts:140</C></>}
        pieces={[
          { text: 'await prisma.' },
          { text: 'model', n: 1 },
          { text: '.findMany({ ' },
          { text: 'where, orderBy', n: 2 },
          { text: ', ' },
          { text: 'take, include', n: 3 },
          { text: ' })' },
        ]}
        items={[
          <>ตารางที่อ่าน</>,
          <>กรองห้องแล้วเรียง</>,
          <>จำกัดจำนวนและขอชื่อผู้ส่ง</>,
        ]}
      />
      <Anatomy
        id="16-028"
        section={T2}
        phase="parts"
        title={<>where: กรองให้เหลือห้องที่ขอ</>}
        body={<>ข้อ 2 ใน <C>latest</C> ที่ <C>server.ts:140</C> กรองด้วยชื่อห้อง</>}
        pieces={[
          { text: 'where: { ' },
          { text: 'relation', n: 1 },
          { text: ': { ' },
          { text: 'field: value', n: 2 },
          { text: ' } }' },
        ]}
        items={[
          <>ตารางที่ผูกกับข้อความ</>,
          <>เงื่อนไขของแถวในตารางนั้น</>,
        ]}
      />
      <Explain
        id="16-029"
        section={T2}
        phase="parts"
        title={<>orderBy desc: ใหม่ก่อน</>}
        body={<><C>{'orderBy: [{ field: direction }, …]'}</C> เวลาใหม่ก่อน ถ้าเท่ากัน id มากก่อน ใช้ใน <C>latest</C> ข้อ 2 ที่ <C>server.ts:140</C></>}
        visual={<Shelf mode="desc" />}
      />
      <Explain
        id="16-030"
        section={T2}
        phase="parts"
        title={<>take: หยิบ limit อันแรก</>}
        body={<><C>take: count</C> หยิบจากหัวแถว พอเรียงใหม่ก่อนจึงได้ 5 4 3 ใช้ใน <C>latest</C> ข้อ 2 ที่ <C>server.ts:140</C></>}
        visual={<Shelf mode="take" />}
      />
      <Explain
        id="16-031"
        section={T2}
        phase="parts"
        title={<>กลับลำดับ: อ่านจากบนลงล่าง</>}
        body={<><C>items.reverse().map(convert)</C> กลับ 5 4 3 เป็น 3 4 5 แล้วแปลงแถว ข้อ 2 ใน <C>latest</C> ที่ <C>server.ts:140</C></>}
        visual={<Shelf mode="reverse" />}
      />
      <Output
        id="16-032"
        section={T2}
        phase="example"
        title={<>ผลรันจริง: ห้องทดสอบ 5 ข้อความ</>}
        body={<>check ข้อ 2 ใส่ข้อความไม่เรียงเวลา: <C>limit=3</C> ได้ 3 4 5 ไม่ใส่ limit ได้ทั้ง 5 ห้องที่ไม่มีได้ <C>[]</C></>}
        snippet="historyRun"
      />
      <Error
        id="16-033"
        section={T2}
        phase="watchout"
        title={<>ได้อันเก่าสุดแทนล่าสุด</>}
        symptom={<>ได้ 1 2 3 ทั้งที่มีถึง 5</>}
        cause={<>เรียงเก่าก่อนแล้ว <C>take</C></>}
        fix={<><C>desc</C> ก่อน <C>take</C> แล้วกลับลำดับ</>}
        visual={<Shelf mode="oldest" />}
      />

      <Topic id="16-034" section={FETCH} title={<>{FETCH}</>} body={<>ขอรายชื่อห้องและประวัติผ่าน HTTP</>} visual={<TwoRoads />} />
      <Code
        id="16-035"
        section={FETCH}
        phase="know"
        title={<>client.ts คือ zustand store ของบทนี้</>}
        body={<><C>useLesson</C> เก็บ socket รายชื่อห้อง ห้องปัจจุบัน และข้อความ ข้อ 3 อยู่ใน action <C>fetchHistory</C> บรรทัด 82</>}
        snippet="store"
        lines={[[22, 33]]}
      />
      <Code
        id="16-036"
        section={FETCH}
        phase="parts"
        title={<>ตัวอย่าง fetchRooms ขอรายชื่อห้อง</>}
        body={<>ใน <C>client.ts:68–74</C> อ่าน JSON จาก GET <C>/lesson16/rooms</C> แล้วเก็บรายชื่อใน state <C>rooms</C></>}
        snippet="store"
        lines={[[68, 74]]}
      />
      <Anatomy
        id="16-037"
        section={FETCH}
        phase="parts"
        title={<>fetch ประวัติด้วย path และ ?limit</>}
        body={<>ข้อ 3 ใน <C>fetchHistory</C> ที่ <C>client.ts:82</C> ใช้ limit เริ่มต้น 50</>}
        pieces={[
          { text: 'fetch(`' },
          { text: '${baseUrl}', n: 1 },
          { text: '/path/' },
          { text: '${segment}', n: 2 },
          { text: '/messages?' },
          { text: 'limit=${count}', n: 3 },
          { text: '`)' },
        ]}
        items={[
          <>ที่อยู่ server</>,
          <>ชื่อห้องใน path</>,
          <>จำนวนที่ขอใน query string</>,
        ]}
      />
      <Explain
        id="16-038"
        section={FETCH}
        phase="parts"
        title={<>response.ok: fetch ไม่ throw เอง</>}
        body={<><C>if (!res.ok) throw new Error(message)</C> ใส่ <C>res.status</C> ในข้อความ ตรวจใน <C>fetchHistory</C> ข้อ 3 ที่ <C>client.ts:82</C> ก่อนอ่าน JSON</>}
        visual={<TwoRoads mode="error" />}
      />
      <Output
        id="16-039"
        section={FETCH}
        phase="example"
        title={<>ผลรันจริง: fetchHistory</>}
        body={<>check ข้อ 3 ใช้ server จิ๋ว: ขอ path พร้อม <C>?limit=50</C> และเมื่อ server ตอบ 500 ก็ throw</>}
        snippet="fetchRun"
      />

      <Topic id="16-040" section={T3} title={<>{T3}</>} body={<>ของเก่าทาง REST ของใหม่ทาง socket</>} visual={<TwoRoads />} />
      <Explain
        id="16-041"
        section={T3}
        phase="know"
        title={<>เข้าห้อง: ฟังก่อน แล้วค่อยขอของเก่า</>}
        body={<>หน้าเว็บ <C>join</C> ก่อน ข้อความสด #6 เริ่มมา แล้วค่อย fetch ประวัติได้ #1–#6 รวมกันโดยนับ #6 ครั้งเดียว</>}
        visual={<TwoRoads mode="trace" />}
      />
      <Code
        id="16-042"
        section={T3}
        phase="know"
        title={<>enter เข้าห้องก่อนขอประวัติ</>}
        body={<>ใน <C>client.ts</C> action <C>enter</C> ออกจากห้องเดิม เข้าห้องใหม่ รอ ack แล้วเรียก <C>fetchHistory</C></>}
        snippet="store"
        lines={[[94, 95], [97, 98]]}
        highlight={[[98, 98]]}
      />
      <Anatomy
        id="16-043"
        section={T3}
        phase="parts"
        title={<>Map ใช้ id เป็นคีย์ ตัดข้อความซ้ำ</>}
        body={<>ใน <C>enter</C> ที่ <C>client.ts:101–102</C> ใส่ประวัติก่อน ข้อความสดจึงทับ id ที่ซ้ำ</>}
        pieces={[
          { text: 'const index = ' },
          { text: 'new Map<Key, Value>()', n: 1 },
          { text: '; ' },
          { text: 'index.set(key, value)', n: 2 },
        ]}
        items={[
          <>สร้างที่เก็บตามคีย์</>,
          <>คีย์เดิมถูกแทนด้วยค่าใหม่</>,
        ]}
      />
      <Anatomy
        id="16-044"
        section={T3}
        phase="parts"
        title={<>sort: เรียงตามเวลาแล้วค่อยดู id</>}
        body={<>ใน <C>enter</C> ที่ <C>client.ts:103</C> ใช้ <C>Date.parse(value)</C> แปลงเวลาก่อนเทียบ</>}
        pieces={[
          { text: '[...' },
          { text: 'index.values()', n: 1 },
          { text: '].' },
          { text: 'sort(compare)', n: 2 },
        ]}
        items={[
          <>เอาข้อความทั้งหมดจาก Map</>,
          <>เก่าไปใหม่ เวลาเท่ากันเรียง id</>,
        ]}
      />
      <Example
        id="16-045"
        section={T3}
        phase="example"
        title={<>ผลรันจริง: enter รวมแล้วเหลือ id ละครั้ง</>}
        body={<>check ให้ข้อความสด id 3 มาระหว่างรอประวัติ พอรวมแล้ว id 3 เหลือครั้งเดียว</>}
        snippet="enterRun"
        lines={[[101, 102]]}
      />
      <Error
        id="16-046"
        section={T3}
        phase="watchout"
        title={<>โหลดก่อนเข้าห้อง</>}
        symptom={<>ข้อความหายไปหนึ่งอัน</>}
        cause={<>#6 มาหลังโหลด แต่ก่อน join</>}
        fix={<>join ก่อน แล้วตัดตัวซ้ำด้วย id</>}
        visual={<TwoRoads mode="gap" />}
      />

      <Steps
        id="16-047"
        section="Closing"
        title={<>แต่ละข้อใช้คำสั่งไหน</>}
        items={[
          <>ข้อ 1 <C>create</C>, <C>connect</C>, <C>include</C> (สไลด์ 12–14)</>,
          <>ข้อ 2 <C>findMany</C> ถึง <C>reverse</C> (27–31), <C>include</C> (14)</>,
          <>ข้อ 3 <C>fetch</C> พร้อม limit และเช็ก status (37–38)</>,
        ]}
      />
      <Steps
        id="16-048"
        section="Closing"
        title={<>ลงมือทำบท 16</>}
        items={[
          <>ตั้ง PostgreSQL (สไลด์ 4–6)</>,
          <>เปิด <C>server.ts</C> ข้อ 1–2 และ <C>client.ts</C> ข้อ 3</>,
          <>ใต้ 👉 ลบ <C>todo(N)</C> แล้วเขียน</>,
          <><C>pnpm chapter 16</C></>,
          <><C>pnpm dev</C> ส่งแล้วรีเฟรช</>,
        ]}
      />
      <Output id="16-049" section="Closing" title={<>ก่อนทำ: ข้อที่ยังไม่ทำขึ้นว่า skipped</>} body={<>ผลรันจริงบน branch main ไม่นับว่าผิด</>} snippet="runMain" />
      <Output id="16-050" section="Closing" title={<>ทำครบแล้ว: ผ่านทุกข้อ</>} body={<>ผลรันจริงบน branch solutions</>} snippet="runSolutions" />
      <Summary
        id="16-051"
        section="Closing"
        title={<>สรุป และบทถัดไป</>}
        items={[
          <><C>create</C> + <C>await</C> แล้วค่อยส่งแถว</>,
          <><C>desc</C> + <C>take</C> แล้วกลับลำดับ</>,
          <><C>response.ok</C>, join ก่อน, ตัดซ้ำด้วย id</>,
          <>บท 17: ใครอยู่ในห้องบ้าง</>,
        ]}
        visual={<Ledger mode="next" />}
      />
      <Sources
        id="16-052"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://www.prisma.io/docs/orm/prisma-client/queries/relation-queries">Prisma: Relation queries (connect, include)</A>,
          <A href="https://www.prisma.io/docs/orm/prisma-client/queries/crud">Prisma: CRUD</A>,
          <A href="https://www.prisma.io/docs/orm/prisma-client/queries/pagination">Prisma: Pagination (take)</A>,
          <A href="https://www.prisma.io/docs/orm/prisma-client/queries/filtering-and-sorting">Prisma: Filtering and sorting</A>,
          <A href="https://docs.nestjs.com/controllers">NestJS: Controllers</A>,
          <A href="https://developer.mozilla.org/en-US/docs/Web/API/Response/ok">MDN: Response.ok</A>,
        ]}
      />
    </Deck>
  );
}
