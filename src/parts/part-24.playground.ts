// Written by sync_listings.py from the course's playground. Do not edit: change the playground and run it again.
import type { Block, Listing } from '../components/types';

export const playgroundListings: Record<string, Listing> = {
  "example": { lang: "ts", status: 'verified', reason: "playground main:lessons/24-message-body/server.ts", code: "// บท 24: server แกะข้อมูลด้วย @MessageBody (ฝั่ง server)\n// ฝึก: @MessageBody\n// client ส่งข้อมูลมาพร้อมชื่อ event\n// @MessageBody อ่านข้อมูลนั้นมาใส่ parameter ของ handler\n// handler จึงเอาข้อความไปใช้ต่อได้\nimport { Module } from '@nestjs/common';\nimport { MessageBody, SubscribeMessage, WebSocketGateway } from '@nestjs/websockets';\nimport { todo } from '../../kit/todo.ts';\n\n@WebSocketGateway({ namespace: 'lesson24', cors: { origin: process.env.WEB_ORIGIN ?? 'http://localhost:3000' } })\nclass Lesson24Gateway {\n  received: string[] = [];\n\n  // ตัวอย่าง: อ่านข้อความที่ client ส่งมาแล้วส่งกลับ\n  @SubscribeMessage('note:preview')\n  preview(@MessageBody() text: string): string {\n    return text;\n  }\n\n  // ข้อ 1: เพิ่ม decorator หน้า parameter text ของ onNote เพื่อรับข้อความจาก client\n  // แนวทาง: decorator ที่ดึงข้อมูลที่ client ส่งมาใส่ parameter\n  @SubscribeMessage('note:send')\n  onNote(text: string): void {\n    // 👉 ลบ todo(1) แล้วเขียนคำตอบแทน\n    todo(1);\n    this.received.push(typeof text === 'string' ? text : '(ไม่ใช่ข้อความ)');\n  }\n\n  @SubscribeMessage('note:list')\n  list(): string[] {\n    return this.received;\n  }\n}\n\n@Module({ providers: [Lesson24Gateway] })\nexport default class Lesson24Module {}" },
};

export const playgroundOutputs: Record<string, Block> = {
  "example": { lang: 'text', info: 'text', text: "ข้อความตัวอย่าง ได้: ลองส่งข้อความ" },
};
