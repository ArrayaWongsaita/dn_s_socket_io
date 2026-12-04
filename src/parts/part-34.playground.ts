// Written by sync_listings.py from the course's playground. Do not edit: change the playground and run it again.
import type { Block, Listing } from '../components/types';

export const playgroundListings: Record<string, Listing> = {
  "example": { lang: "ts", status: 'verified', reason: "playground main:lessons/34-server-emit/server.ts", code: "// บท 34: server ส่งหาทุกคน (ฝั่ง server)\n// ฝึก: @WebSocketServer, server.emit\n// @WebSocketServer ให้ Nest ใส่ namespace ของ gateway ลงใน server\n// server รู้ว่ามี client ไหนต่ออยู่ใน namespace นี้\n// การ emit จาก server ส่งถึงทุกคนรวมถึงคนส่ง\n\nimport { Module } from '@nestjs/common';\nimport { MessageBody, SubscribeMessage, WebSocketGateway, WebSocketServer } from '@nestjs/websockets';\nimport type { Namespace } from 'socket.io';\nimport { todo } from '../../kit/todo.ts';\n\n@WebSocketGateway({ namespace: 'lesson34', cors: { origin: process.env.WEB_ORIGIN ?? 'http://localhost:3000' } })\nclass Lesson34Gateway {\n  // ให้มาแล้ว: ใช้ server เข้าถึง client ใน namespace นี้\n  @WebSocketServer() server!: Namespace;\n\n  // ตัวอย่าง: ถาม who แล้วตอบจำนวน client ที่ต่ออยู่\n  @SubscribeMessage('who')\n  who() {\n    return this.server.sockets.size;\n  }\n\n  @SubscribeMessage('shout')\n  onShout(@MessageBody() text: string) {\n    // ข้อ 1: ส่งข้อความที่ได้รับด้วย event shout ให้ทุกคนใน namespace\n    // แนวทาง: server คือทุกสายใน namespace การ emit บน server ส่งหาทุกคน\n    // 👉 ลบ todo(1) แล้วเขียนคำตอบแทน\n    todo(1);\n    void text;\n  }\n}\n\n@Module({ providers: [Lesson34Gateway] })\nexport default class Lesson34Module {}" },
};

export const playgroundOutputs: Record<string, Block> = {
  "example": { lang: 'text', info: 'text', text: "who ได้: 2" },
};
