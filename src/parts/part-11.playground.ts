// Written by sync_listings.py from the course's playground. Do not edit: change the playground and run it again.
import type { Block, Listing } from '../components/types';

export const playgroundListings: Record<string, Listing> = {
  "example": { lang: "ts", status: 'verified', reason: "playground main:lessons/11-subscribe-message/server.ts", code: "// บท 11: รับ event ด้วย @SubscribeMessage (ฝั่ง server)\n// ฝึก: @SubscribeMessage และ return คำตอบ\n// decorator ระบุชื่อ event ที่ method ฟัง\n// เมื่อ client ส่ง event ชื่อนั้น Nest จะเรียก method นี้\n// ค่าที่ return คือคำตอบ (ack) ของ event ครั้งนั้น\n\nimport { Module } from '@nestjs/common';\nimport { SubscribeMessage, WebSocketGateway } from '@nestjs/websockets';\nimport { todo } from '../../kit/todo.ts';\n\n@WebSocketGateway({ namespace: 'lesson11', cors: { origin: process.env.WEB_ORIGIN ?? 'http://localhost:3000' } })\nexport class Lesson11Gateway {\n  // ตัวอย่าง: รับ event hello แล้วตอบคำทักทาย\n  @SubscribeMessage('hello')\n  hello(): string {\n    return 'สวัสดีจาก server บท 11';\n  }\n\n  // ข้อ 1: ติด @SubscribeMessage ให้ method นี้รับ event ping\n  // แนวทาง: ติด decorator บน method ชื่อ event ต้องตรงกับที่ client ส่งทุกตัวอักษร\n  ping(): string {\n    // 👉 ลบ todo(1) แล้วเขียนคำตอบแทน\n    todo(1);\n    return 'pong';\n  }\n}\n\n@Module({ providers: [Lesson11Gateway] })\nexport default class Lesson11Module {}" },
};

export const playgroundOutputs: Record<string, Block> = {
  "example": { lang: 'text', info: 'text', text: "hello ได้: สวัสดีจาก server บท 11" },
};
