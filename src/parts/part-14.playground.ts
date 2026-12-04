// Written by sync_listings.py from the course's playground. Do not edit: change the playground and run it again.
import type { Block, Listing } from '../components/types';

export const playgroundListings: Record<string, Listing> = {
  "example": { lang: "ts", status: 'verified', reason: "playground main:lessons/14-transports/client.ts", code: "// บท 14: สายที่ใช้: polling แล้ว upgrade (ฝั่ง client)\n// ฝึก: socket.io.engine, transport.name, once('upgrade')\n// Socket.IO เริ่มด้วย polling แล้วลองเปลี่ยนเป็น WebSocket\n// engine ดูแลสายที่ใช้ส่งข้อมูล\n// transport.name คือชื่อสายที่ใช้\nimport { io, type Socket } from 'socket.io-client';\nimport { create } from 'zustand';\nimport { todo } from '../../kit/todo.ts';\n\ntype LessonState = {\n  socket: Socket | null;\n  id: string;\n  transports: string[];\n  reply: string;\n  ask: (event: string) => Promise<void>;\n  connect: (url: string) => void;\n};\n\nexport const useLesson = create<LessonState>()((set, get) => ({\n  socket: null,\n  id: '',\n  transports: [],\n  reply: '-',\n  ask: async (event) => set({ reply: await get().socket!.emitWithAck(event) }),\n  connect: (url) => {\n    const socket = io(`${url}/lesson14`);\n    set({ socket });\n    socket.once('connect', () => set({ id: socket.id! }));\n    const addTransport = (name: string) => set((state) => ({ transports: [...state.transports, name] }));\n    socket.io.on('open', () => {\n      // ตัวอย่าง: จดชื่อสายแรกที่ engine ใช้\n      addTransport(socket.io.engine.transport.name);\n      // ข้อ 1: จดชื่อสายใหม่เมื่อเปลี่ยนสายสำเร็จ\n      // แนวทาง: engine ส่ง event 'upgrade' มาพร้อม transport ตัวใหม่; อ่านชื่อจาก .name\n      // 👉 ลบ todo(1) แล้วเขียนคำตอบแทน\n      todo(1);\n      return;\n    });\n  },\n}));" },
};

export const playgroundOutputs: Record<string, Block> = {
  "example": { lang: 'text', info: 'text', text: "ต่อครั้งแรกด้วย: polling" },
};
