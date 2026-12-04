// Written by sync_listings.py from the course's playground. Do not edit: change the playground and run it again.
import type { Block, Listing } from '../components/types';

export const playgroundListings: Record<string, Listing> = {
  "example": { lang: "ts", status: 'verified', reason: "playground main:lessons/23-emit/client.ts", code: "// บท 23: client ส่ง event หา server (ฝั่ง client)\n// ฝึก: socket.emit(event, data)\n// emit ส่ง event ไปให้ server หนึ่งครั้งแล้วไปต่อทันที ไม่รอคำตอบ\n// ชื่อ event ต้องตรงกับ @SubscribeMessage ฝั่ง server\n// ข้อมูลที่จะส่งใส่เป็น argument ถัดจากชื่อ event\n\nimport { io, type Socket } from 'socket.io-client';\nimport { create } from 'zustand';\nimport { todo } from '../../kit/todo.ts';\n\ntype LessonState = {\n  socket: Socket | null;\n  notes: string[];\n  connect: (url: string) => void;\n  load: () => Promise<void>;\n  send: (text: string) => void;\n};\n\nexport const useLesson = create<LessonState>()((set, get) => ({\n  socket: null,\n  notes: [],\n\n  connect: (url) => {\n    const socket = io(`${url}/lesson23`, { reconnection: false });\n    set({ socket });\n    // ตัวอย่าง: เมื่อต่อติด ส่งโน้ตบอก server หนึ่งใบ\n    socket.once('connect', () => socket.emit('note:send', 'ต่อแล้ว'));\n  },\n\n  // ให้มาแล้ว: ถามรายการโน้ตทั้งกอง (emitWithAck บท 28)\n  load: async () => set({ notes: await get().socket!.emitWithAck('note:list') }),\n\n  send: (text) => {\n    // ข้อ 1: ส่ง text ไปเก็บที่ server ด้วย event note:send\n    // แนวทาง: emit รับชื่อ event ก่อน แล้วตามด้วยข้อมูลที่จะส่ง\n    // 👉 ลบ todo(1) แล้วเขียนคำตอบแทน\n    todo(1);\n    void text;\n  },\n}));" },
};

export const playgroundOutputs: Record<string, Block> = {
  "example": { lang: 'text', info: 'text', text: "load ได้: 1" },
};
