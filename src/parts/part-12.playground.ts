// Written by sync_listings.py from the course's playground. Do not edit: change the playground and run it again.
import type { Block, Listing } from '../components/types';

export const playgroundListings: Record<string, Listing> = {
  "example": { lang: "ts", status: 'verified', reason: "playground main:lessons/12-io-connect/client.ts", code: "// บท 12: io(): ต่อเข้า namespace (ฝั่ง client)\n// ฝึก: io()\n// ที่อยู่เต็มคือ url ของ server ต่อด้วยชื่อ namespace ที่มี / นำหน้า\n// io() สร้าง socket และเริ่มต่อให้เอง\n// ปกติเริ่มด้วย polling แล้วค่อย upgrade เป็น WebSocket\n// new WebSocket คุยกับ Socket.IO ไม่ได้ (บท 09)\n// emitWithAck ให้มาแล้ว บท 28 อธิบาย\n\nimport { io, type Socket } from 'socket.io-client';\nimport { create } from 'zustand';\nimport { todo } from '../../kit/todo.ts';\n\ntype LessonState = {\n  socket: Socket | null;\n  reply: string;\n  openExample: (address: string) => Socket;\n  ask: (event: string) => Promise<void>;\n  connect: (url: string) => void;\n};\n\nexport const useLesson = create<LessonState>()((set, get) => ({\n  socket: null,\n  reply: '-',\n\n  // ตัวอย่าง: สร้าง socket เมื่อมีที่อยู่เต็มแล้ว\n  openExample: (address) => io(address, { forceNew: true, reconnection: false }),\n\n  ask: async (event) => set({ reply: await get().socket!.emitWithAck(event) }),\n\n  connect: (url) => {\n    // ข้อ 1: สร้าง socket ที่ต่อเข้า lesson12 แล้วเก็บไว้ใน state\n    // แนวทาง: io() รับที่อยู่เต็ม: url ของ server ต่อท้ายด้วยชื่อ namespace (มี / นำหน้า)\n    // 👉 ลบ todo(1) แล้วเขียนคำตอบแทน\n    todo(1);\n    void url;\n  },\n}));" },
};

export const playgroundOutputs: Record<string, Block> = {
  "example": { lang: 'text', info: 'text', text: "ask ได้: สวัสดีจาก server บท 12" },
};
