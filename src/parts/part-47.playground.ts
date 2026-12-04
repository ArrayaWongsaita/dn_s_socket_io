// Written by sync_listings.py from the course's playground. Do not edit: change the playground and run it again.
import type { Block, Listing } from '../components/types';

export const playgroundListings: Record<string, Listing> = {
  "example": { lang: "ts", status: 'verified', reason: "playground main:lessons/47-chat-history-rest/server.ts", code: "// บท 47: ขอประวัติทาง REST (ฝั่ง server)\n// ฝึก: prisma.message.findMany\n// ให้มาแล้ว: @Get @Param @Query (REST ของ NestJS ที่รู้อยู่แล้ว) และ prisma.message.create (บท 46)\n// ประวัติขอทาง HTTP ธรรมดา: GET /lesson47/rooms/<ชื่อห้อง>/messages?limit=<จำนวน>\n// findMany อ่านหลายแถวจากตาราง Message พร้อม where (ห้องไหน) orderBy (เรียงอย่างไร) และ take (กี่แถว)\n// ตัวอย่าง: GET /lesson47/rooms/:room/count นับข้อความในห้อง\n\nimport { Controller, Get, Module, Param, Query } from '@nestjs/common';\nimport { PrismaModule } from '../../api/prisma-service/prisma.module.ts';\nimport { PrismaService } from '../../api/prisma-service/prisma.service.ts';\nimport { todo } from '../../kit/todo.ts';\n\n@Controller('lesson47')\nexport class RoomsController {\n  constructor(private readonly prisma: PrismaService) {}\n\n  // ตัวอย่าง: นับข้อความในห้องจากตาราง Message\n  @Get('rooms/:room/count')\n  count(@Param('room') room: string) {\n    return this.prisma.message.count({ where: { room: { name: room } } });\n  }\n\n  @Get('rooms/:room/messages')\n  history(@Param('room') room: string, @Query('limit') limit?: string) {\n    // ข้อ 1: คืนข้อความล่าสุดของห้อง room จำนวน limit แถว (ไม่บอก limit = 20) เรียงใหม่ไปเก่า\n    // แนวทาง: findMany รับ where กับ orderBy กับ take\n    // 👉 ลบ todo(1) แล้วเขียนคำตอบแทน\n    todo(1);\n    void room;\n    void limit;\n    return [];\n  }\n}\n\n@Module({ imports: [PrismaModule], controllers: [RoomsController] })\nexport default class Lesson47Module {}" },
};

export const playgroundOutputs: Record<string, Block> = {
  "example": { lang: 'text', info: 'text', text: "rooms/:room/count ได้: 3" },
};
