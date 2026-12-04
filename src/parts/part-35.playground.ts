// Written by sync_listings.py from the course's playground. Do not edit: change the playground and run it again.
import type { Block, Listing } from '../components/types';

export const playgroundListings: Record<string, Listing> = {
  "example": { lang: "ts", status: 'verified', reason: "playground main:lessons/35-broadcast/server.ts", code: "// บท 35: ทุกคนยกเว้นฉัน (ฝั่ง server)\n// ฝึก: client.broadcast.emit\n// client คือ socket ของคนที่ส่ง event เข้ามา\n// broadcast คือส่งหาทุกคนยกเว้นสายนี้\n// คนอื่นใน namespace เดียวกันจะได้รับ event\n\nimport { Module } from '@nestjs/common';\nimport { ConnectedSocket, MessageBody, SubscribeMessage, WebSocketGateway, WebSocketServer } from '@nestjs/websockets';\nimport type { Namespace, Socket } from 'socket.io';\nimport { todo } from '../../kit/todo.ts';\n\n@WebSocketGateway({ namespace: 'lesson35', cors: { origin: process.env.WEB_ORIGIN ?? 'http://localhost:3000' } })\nclass Lesson35Gateway {\n  @WebSocketServer() server!: Namespace;\n\n  @SubscribeMessage('who')\n  who() {\n    return this.server.sockets.size;\n  }\n\n  @SubscribeMessage('shout')\n  onShout(@MessageBody() text: string, @ConnectedSocket() client: Socket) {\n    this.server.emit('shout', text);\n    // ตัวอย่าง: แจ้งคนอื่นว่ามีคนส่ง shout\n    client.broadcast.emit('shout:notice');\n  }\n\n  @SubscribeMessage('shout:others')\n  onShoutOthers(@MessageBody() text: string, @ConnectedSocket() client: Socket) {\n    // ข้อ 1: ส่งข้อความเดิมด้วย event shout ให้ทุกคนยกเว้นคนส่ง\n    // แนวทาง: broadcast คือส่งหาทุกคนยกเว้นสายนี้\n    // 👉 ลบ todo(1) แล้วเขียนคำตอบแทน\n    todo(1);\n    void text;\n    void client;\n  }\n}\n\n@Module({ providers: [Lesson35Gateway] })\nexport default class Lesson35Module {}" },
};

export const playgroundOutputs: Record<string, Block> = {
  "example": { lang: 'text', info: 'text', text: "shout ถึงกี่คน: 2\nshout:notice ถึงกี่คน: 1" },
};
