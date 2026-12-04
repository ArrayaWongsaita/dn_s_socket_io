// Written by sync_listings.py from the course's playground. Do not edit: change the playground and run it again.
import type { Block, Listing } from '../components/types';

export const playgroundListings: Record<string, Listing> = {
  "example": { lang: "ts", status: 'verified', reason: "playground main:lessons/13-connect-id/client.ts", code: "// บท 13: รอ connect แล้วอ่าน socket.id (ฝั่ง client)\n// ฝึก: once('connect'), socket.id\n// io() คืน socket ทันที ส่วน event connect มาตอนต่อติด\n// once เรียกตัวฟังแค่ครั้งเดียว\n// socket.id มีค่าหลังต่อติด\n\nimport { io, type Socket } from 'socket.io-client';\nimport { create } from 'zustand';\nimport { todo } from '../../kit/todo.ts';\n\ntype LessonState = {\n  socket: Socket | null;\n  id: string;\n  reply: string;\n  openExample: (address: string, showId: (id: string) => void) => Socket;\n  ask: (event: string) => Promise<void>;\n  connect: (url: string) => void;\n};\n\nexport const useLesson = create<LessonState>()((set, get) => ({\n  socket: null,\n  id: '',\n  reply: '-',\n  // ตัวอย่าง: ส่ง id ให้คนเรียกเมื่อ socket ต่อติด\n  openExample: (address, showId) => {\n    const socket = io(address, { forceNew: true, reconnection: false });\n    socket.once('connect', () => showId(socket.id!));\n    return socket;\n  },\n  ask: async (event) => set({ reply: await get().socket!.emitWithAck(event) }),\n\n  connect: (url) => {\n    const socket = io(`${url}/lesson13`);\n    set({ socket });\n    // ข้อ 1: เก็บ socket.id ใน state เมื่อ socket ต่อติด\n    // แนวทาง: ฟัง event connect ของ socket ด้วย once แล้ว set id; id มีค่าหลังต่อติดเท่านั้น\n    // 👉 ลบ todo(1) แล้วเขียนคำตอบแทน\n    todo(1);\n  },\n}));" },
};

export const playgroundOutputs: Record<string, Block> = {
  "example": { lang: 'text', info: 'text', text: "id ได้: (มีค่า 20 ตัวอักษร)" },
};
