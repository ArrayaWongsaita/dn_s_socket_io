// Written by sync_listings.py from the course's playground. Do not edit: change the playground and run it again.
import type { Block, Listing } from '../components/types';

export const playgroundListings: Record<string, Listing> = {
  "example": { lang: "ts", status: 'verified', reason: "playground main:lessons/39-namespace-option/server.ts", code: "// บท 39: แยกช่องด้วย namespace (ฝั่ง server)\n// ฝึก: namespace option ของ @WebSocketGateway\n// @WebSocketGateway({ namespace: 'lesson39' }) เปิดช่องหนึ่งช่อง\n// gateway หลายตัวใน module เดียวกันเปิดหลายช่องได้ ถ้า namespace ต่างกัน\n// แต่ละช่องมี event แยกกัน client เห็นแค่ event ของช่องที่ต่อ\n\nimport { Module } from '@nestjs/common';\nimport { SubscribeMessage, WebSocketGateway } from '@nestjs/websockets';\nimport { todo } from '../../kit/todo.ts';\n\n// ตัวอย่าง: ช่อง news ของบทนี้\n@WebSocketGateway({ namespace: 'lesson39', cors: { origin: process.env.WEB_ORIGIN ?? 'http://localhost:3000' } })\nclass NewsGateway {\n  @SubscribeMessage('who')\n  onWho() {\n    return 'news';\n  }\n}\n\n// ข้อ 1: ให้ SportsGateway เปิดช่อง lesson39/sports (cors ตาม NewsGateway)\n// แนวทาง: @WebSocketGateway รับ option namespace; ชื่อช่องใหม่ต่อจากชื่อเดิมด้วย / แล้วตามด้วยชื่อช่อง\n// 👉 ลบ todo(1) แล้วเขียนคำตอบแทน\ntodo(1);\nclass SportsGateway {\n  @SubscribeMessage('who')\n  onWho() {\n    return 'sports';\n  }\n}\n\n@Module({ providers: [NewsGateway, SportsGateway] })\nexport default class Lesson39Module {}" },
};

export const playgroundOutputs: Record<string, Block> = {
  "example": { lang: 'text', info: 'text', text: "who ที่ /lesson39 ได้: news" },
};
