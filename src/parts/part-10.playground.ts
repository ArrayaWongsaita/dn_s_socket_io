// Written by sync_listings.py from the course's playground. Do not edit: change the playground and run it again.
import type { Block, Listing } from '../components/types';

export const playgroundListings: Record<string, Listing> = {
  "runMain": { lang: "ts", status: 'verified', reason: "playground main:lessons/10-gateway/check.test.ts", code: "// check ของบท 10 (ไม่ต้องแก้ไฟล์นี้)\nimport { connectTo, exercises, startLesson } from '../../kit/check.ts';\nimport Lesson10Module from './server.ts';\n\nconst exercise = exercises(import.meta.url, ['server.ts']);\n\nexercise(1, 'ต่อเข้า namespace ของ gateway', async () => {\n  const server = await startLesson(Lesson10Module);\n  try {\n    const socket = await connectTo(server.url, '/lesson10').catch((error: Error) => {\n      throw new Error(`\\n→ ${error.message}: ติด @WebSocketGateway บน class แล้วหรือยัง และชื่อ namespace เป็น lesson10 ไหม`);\n    });\n    socket.close();\n  } finally {\n    await server.close();\n  }\n});" },
  "runSolutions": { lang: "ts", status: 'verified', reason: "playground solutions:lessons/10-gateway/check.test.ts", code: "// check ของบท 10 (ไม่ต้องแก้ไฟล์นี้)\nimport { connectTo, exercises, startLesson } from '../../kit/check.ts';\nimport Lesson10Module from './server.ts';\n\nconst exercise = exercises(import.meta.url, ['server.ts']);\n\nexercise(1, 'ต่อเข้า namespace ของ gateway', async () => {\n  const server = await startLesson(Lesson10Module);\n  try {\n    const socket = await connectTo(server.url, '/lesson10').catch((error: Error) => {\n      throw new Error(`\\n→ ${error.message}: ติด @WebSocketGateway บน class แล้วหรือยัง และชื่อ namespace เป็น lesson10 ไหม`);\n    });\n    socket.close();\n  } finally {\n    await server.close();\n  }\n});" },
};

export const playgroundOutputs: Record<string, Block> = {
  "runMain": { lang: 'text', info: 'text', text: " ↓ lessons/10-gateway/check.test.ts (1 test | 1 skipped)\n   ↓ ข้อ 1: ต่อเข้า namespace ของ gateway (ยังไม่ทำ)\n      Tests  1 skipped (1)" },
  "runSolutions": { lang: 'text', info: 'text', text: " ✓ lessons/10-gateway/check.test.ts (1 test) 114ms\n   ✓ ข้อ 1: ต่อเข้า namespace ของ gateway 114ms\n      Tests  1 passed (1)" },
};
