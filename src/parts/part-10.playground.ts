// Written by sync_listings.py from the course's playground. Do not edit: change the playground and run it again.
import type { Block, Listing } from '../components/types';

export const playgroundListings: Record<string, Listing> = {
  "example": { lang: "ts", status: 'verified', reason: "playground main:lessons/10-gateway/server.ts", code: "// บท 10: gateway แรก (ฝั่ง server)\n// ฝึก: @WebSocketGateway\n// decorator นี้บอก Nest ให้ class นี้เป็น Socket.IO gateway\n// namespace คือชื่อช่องที่ client ใช้ต่อเข้า gateway\n// cors: ให้เว็บพอร์ต 3000 ต่อได้ ใส่ตามนี้\n// cors: { origin: process.env.WEB_ORIGIN ?? 'http://localhost:3000' }\n\nimport { Module } from '@nestjs/common';\nimport { WebSocketGateway } from '@nestjs/websockets';\nimport { todo } from '../../kit/todo.ts';\n\n// ข้อ 1: ติด @WebSocketGateway ให้ client ต่อเข้า namespace ของบทนี้ได้\n// แนวทาง: ติด decorator บน class ดูชื่อ namespace จากหน้าบทนี้ (cors ใส่ตามหัวไฟล์)\n// 👉 ลบ todo(1) แล้วเขียนคำตอบแทน\ntodo(1);\nexport class Lesson10Gateway {}\n\n// ตัวอย่าง: ใส่ gateway ใน providers ของ module\n@Module({ providers: [Lesson10Gateway] })\nexport default class Lesson10Module {}" },
};

export const playgroundOutputs: Record<string, Block> = {
  "example": { lang: 'text', info: 'text', text: " ↓ lessons/10-gateway/check.test.ts (1 test | 1 skipped)\n   ↓ ข้อ 1: ต่อเข้า namespace ของ gateway (ยังไม่ทำ)\n      Tests  1 skipped (1)" },
};
