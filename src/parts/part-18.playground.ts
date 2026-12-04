// Written by sync_listings.py from the course's playground. Do not edit: change the playground and run it again.
import type { Block, Listing } from '../components/types';

export const playgroundListings: Record<string, Listing> = {
  "example": { lang: "ts", status: 'verified', reason: "playground main:lessons/18-server-disconnect/server.ts", code: "// บท 18: ให้ server ตัดสาย (ฝั่ง server)\n// ฝึก: client.disconnect()\n// server ตัดสายของ socket ที่ต่อเข้ามาได้\n// ให้มาแล้ว: @ConnectedSocket() ขอ socket ของคนที่ส่ง event มา\n// เมื่อ server ตัดสาย client จะได้ event disconnect พร้อม reason\n\nimport { Module } from '@nestjs/common';\nimport { ConnectedSocket, SubscribeMessage, WebSocketGateway } from '@nestjs/websockets';\nimport type { Socket } from 'socket.io';\nimport { todo } from '../../kit/todo.ts';\n\n@WebSocketGateway({ namespace: 'lesson18', cors: { origin: process.env.WEB_ORIGIN ?? 'http://localhost:3000' } })\nclass Lesson18Gateway {\n  @SubscribeMessage('hello')\n  hello(): string {\n    return 'สวัสดีจาก server บท 18';\n  }\n\n  // ตัวอย่าง: ตัดสายของคนที่ส่ง event example:disconnect\n  @SubscribeMessage('example:disconnect')\n  disconnectExample(@ConnectedSocket() socket: Socket): void {\n    socket.disconnect();\n  }\n\n  @SubscribeMessage('kick')\n  kick(@ConnectedSocket() client: Socket): void {\n    // ข้อ 1: ตัดสายของคนที่ส่ง kick จาก server\n    // แนวทาง: socket ฝั่ง server ก็ตัดสายของตัวเองได้\n    // 👉 ลบ todo(1) แล้วเขียนคำตอบแทน\n    todo(1);\n    void client;\n  }\n}\n\n@Module({ providers: [Lesson18Gateway] })\nexport default class Lesson18Module {}" },
};

export const playgroundOutputs: Record<string, Block> = {
  "example": { lang: 'text', info: 'text', text: "disconnect ได้: io server disconnect" },
};
