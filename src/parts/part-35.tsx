import { A, Anatomy, B, C, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { BroadcastNotice } from '../visuals/part-35';
import { listings, meta, outputs } from './part-35.data';

const TOPIC = 'broadcast: ทุกคนยกเว้นฉัน';

export default function Part35() {
  return (
    <>
      <style>{`
        .rs-phone [data-slide="35-007"] .rs-code { padding-inline: 0.45em; }
        .rs-phone [data-slide="35-007"] .rs-row { padding-right: 0; }
        .rs-phone [data-slide="35-007"] .rs-ln { min-width: 1.3em; margin-right: 0.45em; }
        .rs-phone [data-slide="35-007"] .rs-src { white-space: normal; overflow-wrap: anywhere; }
      `}</style>
      <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
        <Cover id="35-001" section="Opening" title={<>ทุกคนยกเว้นฉัน</>} body={<>ให้ server แจ้งแท็บอื่นเมื่อมีคนส่งข้อความเข้ามา</>} />

        <Objectives
          id="35-002"
          section="Opening"
          title={<>จบบทนี้คุณจะ…</>}
          items={[
            <>ชี้ได้ว่าแท็บไหนจะได้รับ event จาก <C>broadcast</C></>,
            <>ใช้ <C>client.broadcast.emit</C> ส่งให้ทุกแท็บใน namespace เดียวกัน ยกเว้นแท็บที่ส่งมา</>,
          ]}
        />

        <Topic id="35-003" section={TOPIC} title={<>broadcast: <span style={{ whiteSpace: 'nowrap' }}>ทุกคนยกเว้นฉัน</span></>} visual={<BroadcastNotice />} />

        <Explain
          id="35-004"
          section={TOPIC}
          phase="know"
          title={<>แท็บ A ส่ง แท็บ B ได้รับแจ้งเตือน</>}
          body={<>เมื่อ A ส่ง <C>shout</C> เข้ามา server ส่ง <C>shout:notice</C> ให้แท็บอื่นใน namespace เดียวกัน ในภาพมีแค่ B ที่ได้แจ้งเตือน</>}
          visual={<BroadcastNotice mode="trace" />}
        />

        <Anatomy
          id="35-005"
          section={TOPIC}
          phase="parts"
          title={<>ใช้ socket ของคนส่งเพื่อข้ามสายนั้น</>}
          pieces={[
            { text: 'client', n: 1 },
            { text: '.broadcast', n: 2 },
            { text: ".emit('event', data)" },
          ]}
          items={[
            <>socket ฝั่ง server ของแท็บที่ส่ง event เข้ามา</>,
            <>เลือกทุกสายที่เหลือใน namespace เดียวกัน</>,
          ]}
        />

        <Anatomy
          id="35-006"
          section={TOPIC}
          phase="parts"
          title={<>เลือกชื่อ event และข้อมูล</>}
          pieces={[
            { text: 'client.broadcast' },
            { text: '.emit', n: 1 },
            { text: '(' },
            { text: "'event'", n: 2 },
            { text: ', ' },
            { text: 'data', n: 3 },
            { text: ')' },
          ]}
          items={[
            <>ส่ง event ให้สายที่ <C>broadcast</C> เลือกไว้</>,
            <>ชื่อ event ที่ปลายทางฟัง</>,
            <>ข้อมูลที่แนบไปด้วย ละได้ถ้าไม่มีข้อมูล</>,
          ]}
        />

        <Example
          id="35-007"
          section={TOPIC}
          phase="example"
          title={<>แจ้งเตือนถึงแท็บ B เท่านั้น</>}
          body={<><C>shout</C> ถึงทั้ง A และ B ส่วน <C>shout:notice</C> ถึง B เท่านั้น เพราะ A เป็นคนส่ง</>}
          snippet="example"
          lines={[[23, 25]]}
          highlight={[[25, 25]]}
        />

        <Error
          id="35-008"
          section={TOPIC}
          phase="watchout"
          title={<>หา broadcast บน this.server</>}
          symptom={<>TypeScript ฟ้องว่าหา <C>broadcast</C> ไม่เจอ</>}
          cause={<><C>this.server</C> คือ namespace</>}
          fix={<>เรียก <C>broadcast</C> บน <C>client</C> ซึ่งเป็น socket ของคนส่ง</>}
          visual={<BroadcastNotice mode="mistake" />}
        />

        <Steps
          id="35-009"
          section="Closing"
          title={<>ลงมือทำบท 35</>}
          items={[
            <>เปิด <C>lessons/35-broadcast/server.ts</C></>,
            <>ทำข้อ 1 ตรง 👉 บรรทัด 32 ลบ <C>todo(1)</C> แล้วเขียนแทน</>,
            <>รัน <C>pnpm chapter 35</C></>,
          ]}
        />

        <Output id="35-010" section="Closing" title={<>ก่อนทำ ข้อ 1 ยังไม่ทำ</>} body={<>ผลรันจริงบน branch main</>} snippet="runMain" />

        <Output id="35-011" section="Closing" title={<>ทำเสร็จ ข้อ 1 ผ่าน</>} body={<>ผลรันจริงบน branch solutions</>} snippet="runSolutions" />

        <Summary
          id="35-012"
          section="Closing"
          title={<>ส่งให้ทุกสายยกเว้นคนส่ง</>}
          items={[
            <><C>client.broadcast.emit</C> ส่งใน namespace เดียวกันและข้าม socket ของคนส่ง</>,
            <><B>บท 36</B> ให้แต่ละแท็บเข้าห้องหรือออกจากห้องได้</>,
          ]}
          visual={<BroadcastNotice mode="trace" />}
        />

        <Sources
          id="35-013"
          section="Closing"
          title={<>แหล่งอ้างอิง</>}
          items={[
            <A href="https://socket.io/docs/v4/broadcasting-events/#to-all-connected-clients-except-the-sender">Socket.IO: ส่งให้ทุกคนยกเว้นคนส่ง</A>,
            <A href="https://socket.io/docs/v4/server-api/#namespaceemiteventname-args">Socket.IO: Namespace emit</A>,
          ]}
        />
      </Deck>
    </>
  );
}
