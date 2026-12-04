// Written by sync_listings.py from the course's playground. Do not edit: change the playground and run it again.
import type { Block, Listing } from '../components/types';

export const playgroundListings: Record<string, Listing> = {
  "example": { lang: "ts", status: 'verified', reason: "playground main:lessons/09-what-is-socketio/client.ts", code: "import { create } from 'zustand';\nimport { todo } from '../../kit/todo.ts';\n\n// บท 09: Socket.IO คืออะไร (ฝั่ง client)\n// ฝึก: fetch ไปที่ /socket.io/\n// Socket.IO ทำงานบน Engine.IO ซึ่งรับส่งข้อมูลผ่าน HTTP polling หรือ WebSocket\n// ค่าเริ่มต้นของ client คือส่ง HTTP request แบบ polling ก่อน\n// คำตอบที่ขึ้นต้นด้วย 0{\"sid\":...} คือ open packet ที่บอก session id\n// upgrades: [\"websocket\"] บอกว่าเปลี่ยนไปใช้ WebSocket ได้\n\ntype LessonState = {\n  handshake: string;\n  unknown: string;\n  peekUnknown: (url: string) => Promise<void>;\n  peek: (url: string) => Promise<void>;\n};\n\nexport const useLesson = create<LessonState>((set) => ({\n  handshake: '-',\n  unknown: '-',\n\n  // ตัวอย่าง: ถามด้วย sid ที่ server ไม่รู้จัก\n  peekUnknown: async (url) => {\n    const response = await fetch(`${url}/socket.io/?EIO=4&transport=polling&sid=nope`);\n    set({ unknown: await response.text() });\n  },\n\n  peek: async (url) => {\n    // ข้อ 1: ถาม server ตอนเริ่มต้น แล้วเก็บข้อความที่ได้ใน handshake\n    // แนวทาง: ดู peekUnknown: ที่อยู่เดียวกัน แต่ตอนเริ่มยังไม่มี sid ให้ใส่\n    // 👉 ลบ todo(1) แล้วเขียนคำตอบแทน\n    todo(1);\n    void url;\n  },\n}));" },
};

export const playgroundOutputs: Record<string, Block> = {
  "example": { lang: 'text', info: 'text', text: "peekUnknown ได้: {\"code\":1,\"message\":\"Session ID unknown\"}" },
};
