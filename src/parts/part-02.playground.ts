// Written by sync_listings.py from the course's playground. Do not edit: change the playground and run it again.
import type { Block, Listing } from '../components/types';

export const playgroundListings: Record<string, Listing> = {
  "example": { lang: "ts", status: 'verified', reason: "playground main:lessons/02-polling/client.ts", code: "import { create } from 'zustand';\nimport { todo } from '../../kit/todo.ts';\n\n// บท 02: Polling: ถามซ้ำทุก N วินาที (ฝั่ง client)\n// ฝึก: setInterval\n// polling คือถาม server ซ้ำทุก N ms\n// ยิ่งถามถี่ request ยิ่งมาก แม้ประกาศจะเหมือนเดิม\n// เก็บ timer ไว้ให้ stopPolling หยุดการถามซ้ำได้\n\ntype State = {\n  notice: { text: string; version: number };\n  timer: ReturnType<typeof setInterval> | null;\n  loadNotice: (url: string) => Promise<void>;\n  stopPolling: () => void;\n  startPolling: (url: string, ms: number) => void;\n};\nexport const useLesson = create<State>()((set, get) => ({\n  notice: { text: '-', version: 0 },\n  timer: null,\n  // ตัวอย่าง: ขอประกาศจาก server หนึ่งครั้ง\n  loadNotice: async (url) => {\n    const response = await fetch(`${url}/lesson02/notice`);\n    set({ notice: await response.json() });\n  },\n\n  stopPolling: () => {\n    const { timer } = get();\n    if (timer !== null) clearInterval(timer);\n    set({ timer: null });\n  },\n\n  startPolling: (url, ms) => {\n    // ข้อ 1: ขอประกาศซ้ำทุก ms และเก็บ timer ลงใน state\n    // แนวทาง: ดู loadNotice แล้วคิดว่าจะส่งฟังก์ชันแบบไหนให้ setInterval\n    // 👉 ลบ todo(1) แล้วเขียนคำตอบแทน\n    todo(1);\n    void url;\n    void ms;\n  },\n}));" },
};

export const playgroundOutputs: Record<string, Block> = {
  "example": { lang: 'text', info: 'text', text: "loadNotice ได้: {\"text\":\"พรุ่งนี้ห้องสมุดเปิดตามปกติ\",\"version\":1}" },
};
