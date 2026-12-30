# AuditorX by I Progress X · Launch kit

[ดาวน์โหลดชุดเปิดตัว ZIP](https://github.com/thananan-ipx/AuditorX/raw/refs/heads/main/docs/media/AuditorX-Launch.zip) · [ภาพไทย](media/auditorx-th.png) · [English artwork](media/auditorx-en.png) · [Banner](media/auditorx-banner.png) · [คลิปไทย WebM](media/AuditorX-Nextjs.webm)

ภาพแชร์ 1200 × 630 px ใช้คู่กับโพสต์ด้านล่าง เปิด [เดโมไทย](nextjs-demo-th.html) หรือ [English demo](nextjs-demo-en.html) ในเบราว์เซอร์หลังแตก ZIP ได้ทันที

## Facebook · กลุ่มนักพัฒนา

เลือก Games แต่เห็นหนังสือ ทั้งที่ API ตอบ 200 ทั้งสองครั้ง เกิดอะไรขึ้น?

ลองเปลี่ยนหมวดระหว่างที่ Books ยังโหลดอยู่ ถ้า Games ตอบก่อน หน้าจอจะแสดงเกมได้ถูกต้อง จนกระทั่งคำตอบของ Books กลับมาทับ

ทีม I Progress X ทำ AuditorX ให้คุณลองรีวิวเคสนี้กับ Codex หรือ Claude Code ได้เลย จาก diff เดียว ลองดูว่า AI ชี้บรรทัดต้นเหตุได้ไหม แล้วเทสต์ที่เสนอมาจับบั๊กได้จริงหรือเปล่า

เวอร์ชัน v0.2.0 มีทั้ง Review และ Build สำหรับ Next.js App Router ใช้บัญชี AI ที่มีอยู่ได้เลย ไม่ต้องสมัคร AuditorX หรือเปิด MCP เพิ่ม

เริ่มที่คู่มือไทย https://github.com/thananan-ipx/AuditorX/blob/main/README.th.md

ลองแล้วอยากฟังทั้งจุดที่จับได้และจุดที่เตือนเกินจริงครับ ใช้ตัวอย่างจำลองที่ไม่มีข้อมูลลูกค้าหรือโค้ดภายในนะครับ

#AuditorX #IProgressX #Nextjs #CodeReview

## LinkedIn · English

Two requests succeed. The shopper still sees the wrong products.

Our Next.js demo switches from Books to Games. Games loads first, then a late Books response replaces the list. A useful review should show where that happens and how to reproduce it in a test.

At I Progress X, we built AuditorX for that kind of review. Try the Review skill on a staged diff in Codex or Claude Code, then ask Build for a plan to fix it. The public rules ship with the plugin. You can use your existing AI account without setting up an AuditorX server.

Try the sample and tell us which finding you would act on, or which one you would dismiss. Please share synthetic examples only.

https://github.com/thananan-ipx/AuditorX

#Nextjs #SoftwareEngineering #CodeReview #IProgressX

## เว็บไซต์บริษัท · ข่าวเปิดตัว

### I Progress X เปิดตัว AuditorX สำหรับ Next.js บน Codex และ Claude Code

AuditorX v0.2.0 ช่วยทีมที่ใช้ Next.js App Router วางแผนพัฒนาฟีเจอร์และรีวิวโค้ดก่อนเปิด Pull Request ลองเปรียบเทียบผลก่อนและหลังแก้บั๊กจากคำขอที่ตอบช้า แล้วใช้ตัวอย่างเดียวกันทดสอบการรีวิวด้วย AI ของคุณ

[เริ่มใช้งานบน GitHub](https://github.com/thananan-ipx/AuditorX/blob/main/README.th.md) · [รู้จัก AuditorX](https://iprogressx.co.th/th/auditorx)

## สคริปต์เดโม 45 วินาที

- **0–10 วินาที** เปิดเดโมออฟไลน์ กดสลับหมวด ถามว่า “ทำไมเลือก Games แล้วเห็นหนังสือ?” แจ้งว่านี่เป็นภาพจำลอง
- **10–25 วินาที** เปิดโฟลเดอร์ที่ clone จาก https://github.com/thananan-ipx/AuditorX แล้ววางคำสั่งด้านล่างในเซสชันใหม่ของ CLI ที่ติดตั้ง Skill แล้ว แสดงคำตอบจริงและระบุหากตัดช่วงรอออก
- **25–40 วินาที** ชี้บรรทัด 13 ของไฟล์ใหม่ เทียบกับเงื่อนไขใน README ลองให้ Games ตอบก่อนแล้วตรวจผลอีกครั้งหลัง Books ตอบ
- **40–45 วินาที** ชวนผู้ชมรีวิวหนึ่ง diff และ[ส่งความคิดเห็น](https://github.com/thananan-ipx/AuditorX/issues/new/choose) พร้อมชื่อ CLI และตัวอย่างจำลอง

```text
$auditorx-nextjs:auditorx-nextjs-review รีวิว plugins/auditorx-nextjs/examples/catalog-picker.diff ระบุบรรทัด ผลกระทบ วิธีแก้ และเทสต์ ห้ามแก้ไฟล์
```

```text
/auditorx-nextjs:auditorx-nextjs-review Review plugins/auditorx-nextjs/examples/catalog-picker.diff. Give the line, impact, fix and test. Leave files unchanged.
```

## ก่อนเผยแพร่

- ข้อความกำกับภาพไทยสำหรับโปรแกรมอ่านหน้าจอ “มาสคอต I Progress X ถือแล็ปท็อป แนะนำ AuditorX สำหรับรีวิว Next.js ด้วย Codex และ Claude Code”
- English alt text “The I Progress X mascot holds a laptop beside the AuditorX name and a prompt to review a Next.js diff with Codex or Claude Code.”
- [ผลทดสอบ v0.2.0](https://github.com/thananan-ipx/AuditorX/blob/v0.2.0/benchmarks/orders/release-0.2.0.md) มาจากโจทย์จำลอง 22 ข้อต่อ CLI เมื่อเรียก Skill โดยตรง หลีกเลี่ยงการรับประกันความแม่นยำหรือค่าใช้จ่ายในโปรเจกต์จริง
